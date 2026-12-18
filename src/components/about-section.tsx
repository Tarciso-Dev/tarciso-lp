import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

export function AboutSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <section
      id="sobre"
      className="border-b border-border bg-background/60 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="readable readable-stack mx-auto">
          <p className="section-label">{copy.about.label}</p>
          <h2>{copy.about.title}</h2>
          {copy.about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
