import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"
import { cn } from "@/lib/utils"

type LangToggleProps = {
  className?: string
}

export function LangToggle({ className }: LangToggleProps) {
  const { locale, setLocale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-lg border border-border p-1",
        className
      )}
      role="group"
      aria-label={copy.footer.langLabel}
    >
      <button
        type="button"
        className={cn(
          "inline-flex min-h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          locale === "pt"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
        aria-pressed={locale === "pt"}
        onClick={() => setLocale("pt")}
      >
        {copy.footer.langPt}
      </button>
      <button
        type="button"
        className={cn(
          "inline-flex min-h-9 min-w-9 items-center justify-center rounded-md px-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          locale === "en"
            ? "bg-primary text-primary-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
        aria-pressed={locale === "en"}
        onClick={() => setLocale("en")}
      >
        {copy.footer.langEn}
      </button>
    </div>
  )
}
