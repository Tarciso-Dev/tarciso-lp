import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

export function ExperienceSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <section
      id="experiencia"
      aria-labelledby="experiencia-title"
      className="border-y border-border bg-card/55 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="section-heading readable-stack mb-10 md:mb-14">
          <p className="section-label">{copy.experienceSection.label}</p>
          <h2 id="experiencia-title" className="section-heading-title">
            {copy.experienceSection.title}
          </h2>
          <p className="text-muted-foreground">{copy.experienceSection.intro}</p>
          <p className="text-muted-foreground">{copy.experienceSection.careerNote}</p>
        </div>

        <ol className="relative flex flex-col gap-8 border-l border-border pl-6 md:gap-10 md:pl-8">
          {copy.experience.map((item) => (
            <li key={item.id} className="relative">
              <span
                aria-hidden
                className="absolute -left-[1.9rem] top-1.5 size-3 rounded-full border-2 border-primary bg-background md:-left-[2.4rem]"
              />
              <article className="flex flex-col gap-3">
                <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
                  <h3 className="text-xl md:text-2xl">{item.role}</h3>
                  <p className="text-primary">{item.company}</p>
                </div>
                <p className="text-sm text-muted-foreground">
                  {item.period} · {item.location}
                </p>
                <ul className="flex flex-col gap-2 text-muted-foreground">
                  {item.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 48)} className="flex gap-3">
                      <span aria-hidden className="text-primary">
                        ·
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <ul className="flex flex-wrap gap-2 pt-1" aria-label="Skills">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-md border border-border px-2 py-1 text-xs text-foreground"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
