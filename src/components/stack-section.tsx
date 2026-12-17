import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

export function StackSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <section id="stack" aria-labelledby="stack-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="section-heading readable-stack mb-10 md:mb-14">
          <p className="section-label">{copy.stackSection.label}</p>
          <h2 id="stack-title" className="section-heading-title">
            {copy.stackSection.title}
          </h2>
          <p className="text-muted-foreground">{copy.stackSection.intro}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {copy.stackSection.groups.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-lg md:text-xl">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-border bg-card/50 px-2.5 py-1.5 text-sm text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <p className="section-label mb-3">{copy.educationSection.label}</p>
          <h3 className="mb-6 text-2xl md:text-3xl">{copy.educationSection.title}</h3>
          <ul className="grid gap-4 md:grid-cols-2">
            {copy.educationSection.items.map((item) => (
              <li key={item.title} className="flex flex-col gap-1">
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
