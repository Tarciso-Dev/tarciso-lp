import { lazy, Suspense } from "react"

import { Hero } from "@/components/hero"
import { LangToggle } from "@/components/lang-toggle"
import { Logo } from "@/components/logo"
import { MetricsStrip } from "@/components/metrics-strip"
import { MobileNav } from "@/components/mobile-nav"
import { SeoHead } from "@/components/seo-head"
import { SiteBackdrop } from "@/components/site-backdrop"
import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

const ProjectsSection = lazy(() =>
  import("@/components/projects-section").then((m) => ({
    default: m.ProjectsSection,
  }))
)
const ExperienceSection = lazy(() =>
  import("@/components/experience-section").then((m) => ({
    default: m.ExperienceSection,
  }))
)
const StackSection = lazy(() =>
  import("@/components/stack-section").then((m) => ({ default: m.StackSection }))
)
const AboutSection = lazy(() =>
  import("@/components/about-section").then((m) => ({ default: m.AboutSection }))
)
const OffersSection = lazy(() =>
  import("@/components/offers-section").then((m) => ({
    default: m.OffersSection,
  }))
)
const CtaSection = lazy(() =>
  import("@/components/cta-section").then((m) => ({ default: m.CtaSection }))
)
const Footer = lazy(() =>
  import("@/components/footer").then((m) => ({ default: m.Footer }))
)

const navLinkClass =
  "inline-flex min-h-11 items-center rounded-sm px-2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"

function App() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <div className="relative min-h-svh">
      <SiteBackdrop />
      <SeoHead />
      <header className="relative bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5 lg:px-6">
          <a
            href="#inicio"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Logo variant="light" />
          </a>
          <nav
            aria-label={locale === "pt" ? "Seções da página" : "Page sections"}
            className="hidden lg:block"
          >
            <ul className="flex items-center gap-1">
              {copy.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      navLinkClass,
                      link.primary && "text-primary hover:underline"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden lg:block">
            <LangToggle />
          </div>
          <MobileNav />
        </div>
      </header>
      <main className="relative">
        <Hero />
        <MetricsStrip />
        <Suspense fallback={null}>
          <ProjectsSection />
          <ExperienceSection />
          <StackSection />
          <AboutSection />
          <OffersSection />
          <CtaSection />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}

export default App
