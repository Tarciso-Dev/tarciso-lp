import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

export function MetricsStrip() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <section
      aria-label={locale === "pt" ? "Métricas" : "Metrics"}
      className="border-b border-border bg-gradient-to-r from-primary/[0.08] via-background/70 to-highlight/[0.09]"
    >
      <div className="mx-auto max-w-6xl px-4 py-8 lg:px-6">
        <ul className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {copy.metrics.map((metric) => (
            <li key={metric.label} className="flex flex-col gap-1">
              <p className="font-display text-3xl font-medium tracking-tight text-primary md:text-4xl">
                {metric.value}
              </p>
              <p className="text-sm leading-snug text-muted-foreground md:text-base">
                {metric.label}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
