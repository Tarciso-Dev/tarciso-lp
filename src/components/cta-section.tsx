import { RecruiterCtas } from "@/components/recruiter-ctas"
import { useLocale } from "@/lib/locale"
import { site } from "@/lib/site"

import { CtaButtons } from "./cta-buttons"

export function CtaSection() {
  const { locale } = useLocale()
  const copy = site.getCopy(locale)

  return (
    <section id="contato" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <div className="flex flex-col gap-8 border border-border bg-card/40 p-8 md:p-12">
          <div className="readable readable-stack">
            <h2>{copy.cta.title}</h2>
            <p className="text-muted-foreground">{copy.cta.description}</p>
          </div>
          <RecruiterCtas />
          <CtaButtons showPhoneEmail />
        </div>
      </div>
    </section>
  )
}
