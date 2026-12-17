import { RecruiterCtas } from "@/components/recruiter-ctas"
import { SocialLinks } from "@/components/social-links"
import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

export function Hero() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border pb-16 pt-10 md:pb-24 md:pt-16"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,oklch(0.35_0.06_75_/_0.35),transparent_55%),radial-gradient(ellipse_at_bottom_left,oklch(0.22_0.03_50_/_0.5),transparent_50%)]"
      />
      <div className="relative mx-auto max-w-6xl px-4 lg:px-6">
        <p className="reveal reveal-1 section-label mb-5">{copy.hero.badge}</p>
        <p className="reveal reveal-2 brand-mark mb-4 text-primary">
          {copy.hero.brand}
        </p>
        <h1 className="reveal reveal-3 display-title display-title-hero mb-6 max-w-4xl md:mb-8">
          {copy.hero.headline}
        </h1>
        <p className="readable reveal reveal-4 mb-8 text-muted-foreground md:mb-10">
          {copy.hero.subheadline}
        </p>
        <div className="reveal reveal-5 flex flex-col gap-6">
          <RecruiterCtas />
          <p className="max-w-2xl text-muted-foreground">{copy.hero.openTo}</p>
          <SocialLinks className="-ml-1" />
        </div>
      </div>
    </section>
  )
}
