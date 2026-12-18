import { Separator } from "@/components/ui/separator"
import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

import { LangToggle } from "./lang-toggle"
import { Logo } from "./logo"
import { SocialLinks } from "./social-links"

export function Footer() {
  const year = new Date().getFullYear()
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <footer className="bg-background/75 pb-10 pt-6 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <Separator className="mb-8" />
        <div className="flex flex-col gap-6 text-muted-foreground sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-3">
            <Logo className="h-7 max-w-[9rem] opacity-90" loading="lazy" />
            <p>
              © {year} {site.name}. {copy.footer.location}.
            </p>
            <a
              href={site.privacyPolicyUrl}
              className="inline-flex min-h-11 items-center rounded-sm hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {copy.footer.privacy}
            </a>
            <LangToggle className="w-fit" />
          </div>
          <div className="flex flex-col gap-4">
            <SocialLinks />
            <ul className="flex flex-col gap-1">
              {site.social.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-sm hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {locale === "pt" ? item.labelPt : item.labelEn}
                    <span className="sr-only"> {copy.ctaLabels.external}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={site.siteUrl}
              className="inline-flex min-h-11 items-center rounded-sm text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              target="_blank"
              rel="noopener noreferrer"
            >
              tarciso.dev
              <span className="sr-only"> {copy.ctaLabels.external}</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
