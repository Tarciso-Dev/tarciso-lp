import { useEffect, useRef } from "react"
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  FogExp2,
  Group,
  LineBasicMaterial,
  LineSegments,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  Scene,
  WebGLRenderer,
} from "three"

type SceneColors = {
  primary: Color
  highlight: Color
  background: Color
}

const FALLBACK = {
  primary: "#f0b429",
  highlight: "#4ec5c9",
  background: "#1c1814",
} as const

/** Resolve oklch/CSS custom props para RGB via o motor do browser. */
function cssToColor(value: string, fallbackHex: string): Color {
  const color = new Color(fallbackHex)
  if (!value) return color

  try {
    const probe = document.createElement("span")
    probe.style.color = value
    probe.style.display = "none"
    document.documentElement.appendChild(probe)
    const resolved = getComputedStyle(probe).color
    probe.remove()

    const match = resolved.match(
      /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/i
    )
    if (match) {
      color.setRGB(
        Number(match[1]) / 255,
        Number(match[2]) / 255,
        Number(match[3]) / 255
      )
      return color
    }

    color.set(value)
    return color
  } catch {
    return color
  }
}

function readSceneColors(): SceneColors {
  const styles = getComputedStyle(document.documentElement)
  return {
    primary: cssToColor(
      styles.getPropertyValue("--primary").trim(),
      FALLBACK.primary
    ),
    highlight: cssToColor(
      styles.getPropertyValue("--highlight").trim(),
      FALLBACK.highlight
    ),
    background: cssToColor(
      styles.getPropertyValue("--background").trim(),
      FALLBACK.background
    ),
  }
}

function seededRandom(seed: number) {
  let value = seed
  return () => {
    value = (value * 16807) % 2147483647
    return (value - 1) / 2147483646
  }
}

function buildNetwork(
  nodeCount: number,
  linkDistance: number,
  primary: Color,
  highlight: Color
) {
  const rand = seededRandom(42)
  const positions = new Float32Array(nodeCount * 3)
  const nodeColors = new Float32Array(nodeCount * 3)

  for (let i = 0; i < nodeCount; i++) {
    const i3 = i * 3
    // Distribuição em elipsoide (sistemas / cloud)
    const u = rand()
    const v = rand()
    const theta = 2 * Math.PI * u
    const phi = Math.acos(2 * v - 1)
    const r = 0.55 + rand() * 1.35
    positions[i3] = r * Math.sin(phi) * Math.cos(theta) * 1.35
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.85
    positions[i3 + 2] = r * Math.cos(phi) * 1.1

    const mix = rand()
    const c = primary.clone().lerp(highlight, mix * 0.85)
    nodeColors[i3] = c.r
    nodeColors[i3 + 1] = c.g
    nodeColors[i3 + 2] = c.b
  }

  const segments: number[] = []
  const segmentColors: number[] = []
  const maxLinksPerNode = 3

  for (let i = 0; i < nodeCount; i++) {
    const distances: { j: number; d: number }[] = []
    for (let j = i + 1; j < nodeCount; j++) {
      const dx = positions[i * 3] - positions[j * 3]
      const dy = positions[i * 3 + 1] - positions[j * 3 + 1]
      const dz = positions[i * 3 + 2] - positions[j * 3 + 2]
      const d = Math.sqrt(dx * dx + dy * dy + dz * dz)
      if (d < linkDistance) distances.push({ j, d })
    }
    distances.sort((a, b) => a.d - b.d)
    const links = distances.slice(0, maxLinksPerNode)
    for (const { j } of links) {
      segments.push(
        positions[i * 3],
        positions[i * 3 + 1],
        positions[i * 3 + 2],
        positions[j * 3],
        positions[j * 3 + 1],
        positions[j * 3 + 2]
      )
      for (let k = 0; k < 2; k++) {
        const idx = k === 0 ? i : j
        segmentColors.push(
          nodeColors[idx * 3],
          nodeColors[idx * 3 + 1],
          nodeColors[idx * 3 + 2]
        )
      }
    }
  }

  return { positions, nodeColors, segments, segmentColors }
}

function isWebGLAvailable() {
  try {
    const canvas = document.createElement("canvas")
    return Boolean(
      canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl")
    )
  } catch {
    return false
  }
}

export type HeroNetworkSceneProps = {
  onUnavailable?: () => void
}

/**
 * Malha 3D leve de nós/conexões (sistemas distribuídos).
 * Cleanup completo no unmount; pausa via IntersectionObserver + visibilitychange.
 */
export function HeroNetworkScene({ onUnavailable }: HeroNetworkSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    // Cópia tipada estável para closures (tsc 6 + RefObject | null)
    const mount: HTMLDivElement = el

    if (!isWebGLAvailable()) {
      onUnavailable?.()
      return
    }

    let renderer: WebGLRenderer
    try {
      renderer = new WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: "low-power",
        failIfMajorPerformanceCaveat: false,
      })
    } catch {
      onUnavailable?.()
      return
    }

    const scene = new Scene()
    const colors = readSceneColors()
    scene.fog = new FogExp2(colors.background, 0.085)

    const camera = new PerspectiveCamera(42, 1, 0.1, 40)
    camera.position.set(0, 0.15, 5.2)

    const isMobile = window.matchMedia("(max-width: 767px)").matches
    const nodeCount = isMobile ? 36 : 56
    const linkDistance = isMobile ? 1.15 : 1.35
    const { positions, nodeColors, segments, segmentColors } = buildNetwork(
      nodeCount,
      linkDistance,
      colors.primary,
      colors.highlight
    )

    const group = new Group()
    scene.add(group)

    const pointsGeometry = new BufferGeometry()
    pointsGeometry.setAttribute("position", new Float32BufferAttribute(positions, 3))
    pointsGeometry.setAttribute("color", new Float32BufferAttribute(nodeColors, 3))
    const pointsMaterial = new PointsMaterial({
      size: isMobile ? 0.045 : 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      sizeAttenuation: true,
    })
    const points = new Points(pointsGeometry, pointsMaterial)
    group.add(points)

    const linesGeometry = new BufferGeometry()
    linesGeometry.setAttribute(
      "position",
      new Float32BufferAttribute(new Float32Array(segments), 3)
    )
    linesGeometry.setAttribute(
      "color",
      new Float32BufferAttribute(new Float32Array(segmentColors), 3)
    )
    const linesMaterial = new LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    })
    const lines = new LineSegments(linesGeometry, linesMaterial)
    group.add(lines)

    renderer.setClearColor(0x000000, 0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    mount.appendChild(renderer.domElement)
    Object.assign(renderer.domElement.style, {
      position: "absolute",
      inset: "0",
      width: "100%",
      height: "100%",
      display: "block",
      pointerEvents: "none",
    })

    let width = 0
    let height = 0
    let rafId = 0
    let running = false
    let inView = true
    let pageVisible = document.visibilityState !== "hidden"
    const pointer = { x: 0, y: 0 }
    const smoothed = { x: 0, y: 0 }
    let disposed = false

    function resize() {
      if (disposed) return
      const nextWidth = mount.clientWidth || 1
      const nextHeight = mount.clientHeight || 1
      if (nextWidth === width && nextHeight === height) return
      width = nextWidth
      height = nextHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height, false)
    }

    function tick(time: number) {
      if (disposed) return
      rafId = 0
      if (!running) return

      const t = time * 0.001
      smoothed.x += (pointer.x - smoothed.x) * 0.045
      smoothed.y += (pointer.y - smoothed.y) * 0.045

      group.rotation.y = -0.35 + t * 0.08 + smoothed.x * 0.32
      group.rotation.x = 0.18 + Math.sin(t * 0.35) * 0.04 + smoothed.y * 0.18
      group.rotation.z = Math.sin(t * 0.2) * 0.02

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(tick)
    }

    function syncLoop() {
      const shouldRun = inView && pageVisible && !disposed
      if (shouldRun && !running) {
        running = true
        rafId = requestAnimationFrame(tick)
      } else if (!shouldRun && running) {
        running = false
        if (rafId) {
          cancelAnimationFrame(rafId)
          rafId = 0
        }
      }
    }

    function onPointerMove(event: PointerEvent) {
      const rect = mount.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -(((event.clientY - rect.top) / rect.height) * 2 - 1)
    }

    function onVisibility() {
      pageVisible = document.visibilityState !== "hidden"
      syncLoop()
    }

    resize()
    syncLoop()

    const resizeObserver = new ResizeObserver(() => resize())
    resizeObserver.observe(mount)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inView = entry?.isIntersecting ?? false
        syncLoop()
      },
      { threshold: 0.05, rootMargin: "40px" }
    )
    intersectionObserver.observe(mount)

    window.addEventListener("pointermove", onPointerMove, { passive: true })
    document.addEventListener("visibilitychange", onVisibility)

    return () => {
      disposed = true
      running = false
      if (rafId) cancelAnimationFrame(rafId)

      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener("pointermove", onPointerMove)
      document.removeEventListener("visibilitychange", onVisibility)

      pointsGeometry.dispose()
      pointsMaterial.dispose()
      linesGeometry.dispose()
      linesMaterial.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [onUnavailable])

  return (
    <div
      ref={containerRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 opacity-70 md:opacity-85"
    />
  )
}

export default HeroNetworkScene
