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

function SiteFallback() {
  return (
    <div
      aria-hidden
      className="site-backdrop-fallback pointer-events-none absolute inset-0"
    />
  )
}

/**
 * Fundo visual do site inteiro: CSS fallback sempre presente; Three.js sob
 * demanda (lazy), respeitando reduced-motion e indisponibilidade de WebGL.
 */
export function SiteBackdrop() {
  const [webglUnavailable, setWebglUnavailable] = useState(false)
  const reducedMotion = prefersReducedMotion()
  const useFallback = reducedMotion || webglUnavailable

  const handleUnavailable = useCallback(() => {
    setWebglUnavailable(true)
  }, [])

  if (useFallback) {
    return (
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <SiteFallback />
      </div>
    )
  }

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <SiteFallback />
      <Suspense fallback={null}>
        <HeroNetworkScene onUnavailable={handleUnavailable} />
      </Suspense>
    </div>
  )
}
