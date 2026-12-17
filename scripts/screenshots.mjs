import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

import puppeteer from "puppeteer"

const { site } = await import("../src/lib/site.ts")

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, "..")
const casesDir = join(root, "public", "cases")

const shots = [
  { width: 1280, height: 800, suffix: "" },
  { width: 390, height: 844, suffix: "-mobile" },
]

function placeholderHtml(title) {
  return `<!doctype html>
<html>
  <body style="margin:0;background:#1c1916;color:#f4efe6;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;padding:32px;text-align:center">
    <div>
      <p style="letter-spacing:.2em;text-transform:uppercase;color:#e4c36a;font-size:12px">Prévia indisponível</p>
      <h1 style="font-size:32px;font-weight:500">${title}</h1>
    </div>
  </body>
</html>`
}

async function capture(page, item, shot, file, title) {
  await page.setViewport({ width: shot.width, height: shot.height, deviceScaleFactor: 1 })
  if (!item.url) {
    await page.setContent(placeholderHtml(title), { waitUntil: "domcontentloaded" })
  } else {
    try {
      await page.goto(item.url, { waitUntil: "networkidle0", timeout: 45_000 })
    } catch (error) {
      console.warn(`Falhou ${item.url} (${shot.width}px): ${error.message}. Tentando domcontentloaded.`)
      try {
        await page.goto(item.url, { waitUntil: "domcontentloaded", timeout: 30_000 })
        await new Promise((resolve) => setTimeout(resolve, 1500))
      } catch (secondError) {
        console.warn(`Placeholder para ${file}: ${secondError.message}`)
        await page.setContent(placeholderHtml(title), { waitUntil: "domcontentloaded" })
      }
    }
  }
  await page.screenshot({
    path: join(casesDir, file),
    type: "webp",
    quality: 80,
  })
  console.log(`Case: ${file}`)
}

function ogHtml() {
  const logo = readFileSync(
    join(root, "src", "assets", "tarciso_heli_logo_white.svg"),
    "utf8"
  )
  const copy = site.getCopy("pt")
  return `<!doctype html>
<html>
  <body style="margin:0;width:1200px;height:630px;background:#1c1814;color:#f4efe6;font-family:'Syne', Georgia, serif;display:flex;align-items:center;justify-content:space-between;padding:72px;box-sizing:border-box">
    <div style="max-width:760px">
      <p style="margin:0 0 16px;letter-spacing:.22em;text-transform:uppercase;color:#e4c36a;font-family:sans-serif;font-size:18px">Senior · Full-stack · Backend</p>
      <h1 style="margin:0 0 20px;font-size:64px;font-weight:700;line-height:1.05">${site.name}</h1>
      <p style="margin:0;font-family:sans-serif;font-size:28px;line-height:1.35;color:#ddd4c4">${copy.tagline}</p>
    </div>
    <div style="width:200px;flex:none">${logo.replace("<svg", '<svg style="width:200px;height:auto;display:block"')}</div>
  </body>
</html>`
}

function cvHtml() {
  const copy = site.getCopy("pt")
  const experience = copy.experience
    .map(
      (item) => `
      <section style="margin:0 0 22px">
        <h3 style="margin:0 0 4px;font-size:16px">${item.role} — ${item.company}</h3>
        <p style="margin:0 0 8px;color:#666;font-size:12px">${item.period} · ${item.location}</p>
        <ul style="margin:0;padding-left:18px">
          ${item.bullets.map((b) => `<li style="margin:0 0 4px">${b}</li>`).join("")}
        </ul>
      </section>`
    )
    .join("")

  return `<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <style>
    body { font-family: "DM Sans", Helvetica, Arial, sans-serif; color: #1c1916; margin: 0; padding: 40px 48px; font-size: 12.5px; line-height: 1.45; }
    h1 { font-size: 28px; margin: 0 0 6px; }
    h2 { font-size: 14px; letter-spacing: .12em; text-transform: uppercase; color: #8a6a1f; margin: 28px 0 12px; border-bottom: 1px solid #ddd; padding-bottom: 6px; }
    a { color: #1c1916; }
  </style>
</head>
<body>
  <h1>${site.name}</h1>
  <p style="margin:0 0 4px">${copy.seoJobTitle}</p>
  <p style="margin:0 0 4px">${copy.tagline}</p>
  <p style="margin:0 0 16px">
    <a href="${site.siteUrl}">${site.siteUrl}</a> ·
    <a href="mailto:${site.contact.email}">${site.contact.email}</a> ·
    <a href="${site.social[0].href}">LinkedIn</a> ·
    <a href="${site.social[1].href}">GitHub</a>
  </p>
  <h2>Sobre</h2>
  ${copy.about.paragraphs.map((p) => `<p>${p}</p>`).join("")}
  <h2>Experiência</h2>
  ${experience}
  <h2>Formação</h2>
  ${copy.educationSection.items.map((item) => `<p><strong>${item.title}</strong> — ${item.detail}</p>`).join("")}
  <h2>Stack</h2>
  <p>${copy.stackSection.groups.map((g) => g.items.join(", ")).join(" · ")}</p>
</body>
</html>`
}

mkdirSync(casesDir, { recursive: true })

const browser = await puppeteer.launch({
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox"],
})
const failed = []
const copyPt = site.getCopy("pt")

try {
  const page = await browser.newPage()
  for (const item of site.projects) {
    const title = copyPt.projectCopy[item.id]?.title ?? item.id
    for (const shot of shots) {
      const file = `${item.id}${shot.suffix}.webp`
      try {
        await capture(page, item, shot, file, title)
      } catch (error) {
        failed.push(`${item.id} ${shot.suffix || "desktop"}: ${error.message}`)
        console.warn(`Erro ao gravar ${file}: ${error.message}`)
      }
    }
  }

  const ogPage = await browser.newPage()
  await ogPage.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
  await ogPage.setContent(ogHtml(), { waitUntil: "domcontentloaded" })
  await ogPage.screenshot({
    path: join(root, "public", "og-image.png"),
    type: "png",
  })
  console.log("OG: public/og-image.png")
  await ogPage.close()

  const cvPage = await browser.newPage()
  await cvPage.setContent(cvHtml(), { waitUntil: "domcontentloaded" })
  await cvPage.pdf({
    path: join(root, "public", "cv-tarciso-junior.pdf"),
    format: "A4",
    printBackground: true,
    margin: { top: "12mm", bottom: "12mm", left: "12mm", right: "12mm" },
  })
  console.log("CV: public/cv-tarciso-junior.pdf")
  await cvPage.close()
  await page.close()
} finally {
  await browser.close()
}

if (failed.length) {
  console.warn("Páginas com falha:")
  for (const line of failed) console.warn(`- ${line}`)
  process.exitCode = 0
}

writeFileSync(
  join(root, "public", "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://tarciso.dev/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://tarciso.dev/politica-privacidade</loc>
    <lastmod>2026-05-23</lastmod>
    <changefreq>yearly</changefreq>
    <priority>0.5</priority>
  </url>
</urlset>
`,
  "utf8"
)
