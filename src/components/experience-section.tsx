import { TechBadge } from "@/components/tech-badge"
import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

export function ExperienceSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)
  const ops = copy.opsSection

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

        <article
          id="operacao"
          aria-labelledby="operacao-title"
          className="service-card mt-12 flex flex-col gap-4 rounded-xl bg-background/55 p-5 ring-1 ring-foreground/10 md:mt-14 md:p-6"
        >
          <div className="flex flex-col gap-2">
            <p className="section-label">{ops.label}</p>
            <h3 id="operacao-title" className="text-xl md:text-2xl">
              {ops.title}
            </h3>
            <p className="text-muted-foreground">{ops.summary}</p>
          </div>
          <ul className="flex flex-col gap-2 text-muted-foreground">
            {ops.bullets.map((bullet) => (
              <li key={bullet.slice(0, 48)} className="flex gap-3">
                <span aria-hidden className="text-primary">
                  ·
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-2 pt-1" aria-label="Stack">
            {ops.stack.map((tech) => (
              <li key={tech} className="min-w-0">
                <TechBadge label={tech} className="bg-card/70 px-2 py-1 text-xs" />
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
