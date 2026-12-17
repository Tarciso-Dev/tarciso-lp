import { projectKindLabel, site } from "@/lib/site"
import { useLocale } from "@/lib/locale"
import { cn } from "@/lib/utils"

const kindClass = {
  cliente: "border-transparent bg-primary text-primary-foreground",
  produto: "border-transparent bg-secondary text-secondary-foreground",
} as const

export function ProjectsSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)
  const visible = site.projects.filter((item) => item.published)
  const kindLabels = projectKindLabel[locale]

  return (
    <section id="projetos" aria-labelledby="projetos-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="section-heading readable-stack mb-10 md:mb-14">
          <p className="section-label">{copy.projectsSection.label}</p>
          <h2 id="projetos-title" className="section-heading-title">
            {copy.projectsSection.title}
          </h2>
          <p className="text-muted-foreground">{copy.projectsSection.intro}</p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {visible.map((item) => {
            const projectCopy = copy.projectCopy[item.id]
            return (
              <li key={item.id} className="min-w-0">
                <article className="service-card flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
                  <picture>
                    <source
                      media="(max-width: 639px)"
                      srcSet={item.imageMobile}
                      width={item.imageMobileWidth}
                      height={item.imageMobileHeight}
                    />
                    <img
                      src={item.image}
                      alt={`${projectCopy.title}. ${projectCopy.summary}`}
                      width={item.imageWidth}
                      height={item.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover object-top"
                    />
                  </picture>
                  <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                    <p
                      className={cn(
                        "inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-xs font-medium",
                        kindClass[item.kind]
                      )}
                    >
                      {kindLabels[item.kind]}
                    </p>
                    <h3 className="text-xl md:text-2xl">{projectCopy.title}</h3>
                    <p className="text-muted-foreground">{projectCopy.summary}</p>
                    <ul className="flex flex-wrap gap-2" aria-label="Stack">
                      {item.stack.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs text-muted-foreground"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>
                    {item.url ? (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-auto inline-flex min-h-11 items-center text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        {copy.ctaLabels.viewSite}
                        <span className="sr-only"> {copy.ctaLabels.external}</span>
                      </a>
                    ) : (
                      <p className="mt-auto text-sm text-muted-foreground">
                        {locale === "pt"
                          ? "Link público ainda não disponível."
                          : "Public link not available yet."}
                      </p>
                    )}
                  </div>
                </article>
              </li>
            )
          })}
        </ul>

        <p className="mt-8 text-muted-foreground">{copy.projectsSection.gamesNote}</p>
      </div>
    </section>
  )
}
