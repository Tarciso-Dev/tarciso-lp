import { TechBadge } from "@/components/tech-badge"
import { projectKindLabel, site } from "@/lib/site"
import { useLocale } from "@/lib/locale"
import { cn } from "@/lib/utils"

const kindClass = {
  cliente:
    "border-transparent bg-primary text-primary-foreground shadow-[0_0_16px_-6px_var(--glow-primary)]",
  produto:
    "border-highlight/35 bg-highlight/15 text-highlight",
} as const

export function ProjectsSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)
  const visible = site.projects.filter((item) => item.published)
  const kindLabels = projectKindLabel[locale]
  const featured = visible.filter((item) => item.featured)
  const rest = visible.filter((item) => !item.featured)

  function renderCard(
    item: (typeof visible)[number],
    options?: { featured?: boolean }
  ) {
    const projectCopy = copy.projectCopy[item.id]
    const isFeatured = Boolean(options?.featured)

    return (
      <article
        className={cn(
          "service-card flex h-full flex-col overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10",
          isFeatured && "md:grid md:grid-cols-[1.15fr_0.85fr] md:items-stretch"
        )}
      >
        <picture className={cn(isFeatured && "md:min-h-full")}>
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
            loading={isFeatured ? "eager" : "lazy"}
            decoding="async"
            className={cn(
              "aspect-[16/10] w-full object-cover object-top",
              isFeatured && "md:aspect-auto md:h-full md:min-h-[20rem]"
            )}
          />
        </picture>
        <div className="flex flex-1 flex-col gap-3 p-4 md:p-5 md:justify-center">
          <div className="flex flex-wrap items-center gap-2">
            {isFeatured ? (
              <p className="inline-flex w-fit items-center rounded-full border border-primary/45 bg-primary/15 px-2.5 py-1 text-xs font-medium text-primary shadow-[0_0_18px_-8px_var(--glow-primary)]">
                {copy.projectsSection.featuredLabel}
              </p>
            ) : null}
            <p
              className={cn(
                "inline-flex w-fit items-center rounded-full border px-2.5 py-1 text-xs font-medium",
                kindClass[item.kind]
              )}
            >
              {kindLabels[item.kind]}
            </p>
          </div>
          <h3 className={cn("text-xl md:text-2xl", isFeatured && "md:text-3xl")}>
            {projectCopy.title}
          </h3>
          <p className="text-muted-foreground">{projectCopy.summary}</p>
          {projectCopy.highlights?.length ? (
            <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              {projectCopy.highlights.map((point) => (
                <li key={point.slice(0, 48)} className="flex gap-2">
                  <span aria-hidden className="text-primary">
                    ·
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : null}
          <ul className="flex flex-wrap gap-2" aria-label="Stack">
            {item.stack.map((tech) => (
              <li key={tech} className="min-w-0">
                <TechBadge
                  label={tech}
                  className={cn(
                    "bg-background/70 px-2 py-1 text-xs",
                    isFeatured &&
                      (tech === "LiveKit" || tech === "Three.js") &&
                      "border-primary/40 text-primary"
                  )}
                />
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
          ) : null}
        </div>
      </article>
    )
  }

  return (
    <section
      id="projetos"
      aria-labelledby="projetos-title"
      className="bg-background/45 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="section-heading readable-stack mb-10 md:mb-14">
          <p className="section-label">{copy.projectsSection.label}</p>
          <h2 id="projetos-title" className="section-heading-title">
            {copy.projectsSection.title}
          </h2>
          <p className="text-muted-foreground">{copy.projectsSection.intro}</p>
        </div>

        {featured.length ? (
          <ul className="mb-5 flex flex-col gap-5">
            {featured.map((item) => (
              <li key={item.id} className="min-w-0">
                {renderCard(item, { featured: true })}
              </li>
            ))}
          </ul>
        ) : null}

        <ul className="grid gap-5 md:grid-cols-2">
          {rest.map((item) => (
            <li key={item.id} className="min-w-0">
              {renderCard(item)}
            </li>
          ))}
        </ul>

        <p className="mt-8 text-muted-foreground">{copy.projectsSection.gamesNote}</p>
      </div>
    </section>
  )
}
