import { lazy, Suspense, useCallback, useState } from "react"

const HeroNetworkScene = lazy(() =>
  import("@/components/hero-network-scene").then((m) => ({
    default: m.HeroNetworkScene,
  }))
)

function prefersReducedMotion() {
  if (typeof window === "undefined") return true
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function HeroFallback() {
  return (
    <div
      aria-hidden
      className="hero-backdrop-fallback pointer-events-none absolute inset-0"
    />
  )
}

/**
 * Camada visual do hero: CSS fallback sempre presente; Three.js sob demanda
 * (lazy), respeitando reduced-motion e indisponibilidade de WebGL.
 */
export function HeroBackdrop() {
  const [webglUnavailable, setWebglUnavailable] = useState(false)
  const reducedMotion = prefersReducedMotion()
  const useFallback = reducedMotion || webglUnavailable

  const handleUnavailable = useCallback(() => {
    setWebglUnavailable(true)
  }, [])

  if (useFallback) {
    return <HeroFallback />
  }

  return (
    <>
      <HeroFallback />
      <Suspense fallback={null}>
        <HeroNetworkScene onUnavailable={handleUnavailable} />
      </Suspense>
    </>
  )
}
