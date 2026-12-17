import { Menu, X } from "lucide-react"
import { useEffect, useState } from "react"

import { LangToggle } from "@/components/lang-toggle"
import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <div className="flex items-center gap-2 lg:hidden">
      <LangToggle />
      <button
        type="button"
        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-border text-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? (locale === "pt" ? "Fechar menu" : "Close menu") : locale === "pt" ? "Abrir menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X aria-hidden /> : <Menu aria-hidden />}
      </button>

      {open ? (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "pt" ? "Menu principal" : "Main menu"}
          className="fixed inset-0 z-50"
        >
          <button
            type="button"
            className="absolute inset-0 bg-background/80"
            aria-label={locale === "pt" ? "Fechar menu" : "Close menu"}
            onClick={() => setOpen(false)}
          />
          <nav
            aria-label={locale === "pt" ? "Seções da página" : "Page sections"}
            className="absolute top-0 right-0 flex h-full w-[min(100%,18rem)] flex-col gap-1 border-l border-border bg-background p-4 pt-16 shadow-xl"
          >
            <ul className="flex flex-col gap-1">
              {copy.nav.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={cn(
                      "flex min-h-11 items-center rounded-lg px-3 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                      link.primary
                        ? "text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  )
}
