import type { Locale } from "./locale-types"
import { site } from "./site"

export const canonicalUrl = "https://tarciso.dev/"

export function getSeoImage(locale: Locale) {
  const copy = site.getCopy(locale)
  return {
    url: `${site.siteUrl}/og-image.png`,
    width: 1200,
    height: 630,
    alt: `${site.name} — ${copy.tagline}`,
  } as const
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
}

export function getSeo(locale: Locale = "pt") {
  const copy = site.getCopy(locale)
  const seoImage = getSeoImage(locale)
  const sameAs = site.social.map((item) => item.href)

  return {
    title: copy.title,
    description: copy.description,
    url: canonicalUrl,
    locale: locale === "pt" ? "pt_BR" : "en_US",
    image: seoImage,
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": `${site.siteUrl}/#person`,
          name: site.name,
          url: site.siteUrl,
          email: site.contact.email,
          telephone: site.contact.phone,
          image: seoImage.url,
          jobTitle: copy.seoJobTitle,
          description: copy.description,
          sameAs,
          knowsAbout: [
            "Node.js",
            "NestJS",
            "TypeScript",
            "PostgreSQL",
            "Docker",
            "CI/CD",
          ],
        },
        {
          "@type": "WebSite",
          "@id": `${site.siteUrl}/#website`,
          url: site.siteUrl,
          name: site.name,
          description: copy.description,
          inLanguage: locale === "pt" ? "pt-BR" : "en",
          publisher: { "@id": `${site.siteUrl}/#person` },
        },
        {
          "@type": "ProfessionalService",
          "@id": `${site.siteUrl}/#service`,
          name: site.name,
          url: site.siteUrl,
          description: copy.description,
          telephone: site.contact.phone,
          email: site.contact.email,
          image: seoImage.url,
          logo: seoImage.url,
          sameAs,
          areaServed: [
            {
              "@type": "City",
              name: "Uberaba",
              containedInPlace: {
                "@type": "State",
                name: "Minas Gerais",
              },
            },
            {
              "@type": "Country",
              name: "Brazil",
            },
          ],
          provider: { "@id": `${site.siteUrl}/#person` },
          serviceType: copy.seoServiceTypes,
        },
      ],
    },
  }
}

/** Static SEO injected at build time (default PT). */
export const seo = getSeo("pt")

export const seoImage = getSeoImage("pt")

export const seoHeadHtml = `<!-- seo:generated -->
    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <link rel="canonical" href="${canonicalUrl}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="${seo.locale}" />
    <meta property="og:locale:alternate" content="en_US" />
    <meta property="og:url" content="${canonicalUrl}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:image" content="${seoImage.url}" />
    <meta property="og:image:width" content="${seoImage.width}" />
    <meta property="og:image:height" content="${seoImage.height}" />
    <meta property="og:image:alt" content="${escapeHtml(seoImage.alt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(seo.title)}" />
    <meta name="twitter:description" content="${escapeHtml(seo.description)}" />
    <meta name="twitter:image" content="${seoImage.url}" />
    <meta name="twitter:image:alt" content="${escapeHtml(seoImage.alt)}" />
    <script type="application/ld+json" id="seo-jsonld">${JSON.stringify(seo.jsonLd).replaceAll("<", "\\u003c")}</script>`
