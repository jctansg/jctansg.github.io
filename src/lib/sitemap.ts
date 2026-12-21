import { SITE } from '../content'
import { LANGS, localizedPath } from './locales'
import { absoluteUrl } from './seo'

type SitemapAlternate = { hreflang: string; href: string }

type SitemapEntry = {
  loc: string
  lastmod: string
  changefreq?: string
  priority?: string
  alternates?: SitemapAlternate[]
}

const buildDate = () => new Date().toISOString().slice(0, 10)

function xmlEscape(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function localizedAlternates(basePath: string): SitemapAlternate[] {
  return [
    ...LANGS.map((locale) => ({
      hreflang: locale.hreflang,
      href: absoluteUrl(localizedPath(basePath, locale.code)),
    })),
    { hreflang: 'x-default', href: absoluteUrl(localizedPath(basePath, 'en')) },
  ]
}

function localizedEntries(
  basePath: string,
  options: { lastmod: string; changefreq: string; enPriority: string; otherPriority: string },
): SitemapEntry[] {
  const alternates = localizedAlternates(basePath)
  return LANGS.map((locale) => ({
    loc: absoluteUrl(localizedPath(basePath, locale.code)),
    lastmod: options.lastmod,
    changefreq: options.changefreq,
    priority: locale.code === 'en' ? options.enPriority : options.otherPriority,
    alternates,
  }))
}

export function buildPagesSitemap(): string {
  const today = buildDate()
  const entries: SitemapEntry[] = [
    ...localizedEntries('/', { lastmod: today, changefreq: 'monthly', enPriority: '1.0', otherPriority: '0.8' }),
    ...localizedEntries('/badges', { lastmod: today, changefreq: 'monthly', enPriority: '0.8', otherPriority: '0.6' }),
  ]

  const xml = entries
    .map((entry) => {
      const lines = [
        '  <url>',
        `    <loc>${xmlEscape(entry.loc)}</loc>`,
        `    <lastmod>${entry.lastmod}</lastmod>`,
        entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>` : '',
        entry.priority ? `    <priority>${entry.priority}</priority>` : '',
        ...(entry.alternates ?? []).map(
          (alternate) =>
            `    <xhtml:link rel="alternate" hreflang="${xmlEscape(alternate.hreflang)}" href="${xmlEscape(alternate.href)}"/>`,
        ),
        '  </url>',
      ]
      return lines.filter(Boolean).join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${xml}\n</urlset>\n`
}

export function buildSitemapIndex(): string {
  const today = buildDate()
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <sitemap>',
    `    <loc>${xmlEscape(absoluteUrl('/sitemap-pages.xml'))}</loc>`,
    `    <lastmod>${today}</lastmod>`,
    '  </sitemap>',
    '</sitemapindex>',
    '',
  ].join('\n')
}

export function buildRobotsTxt(): string {
  return ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE.url}/sitemap.xml`, ''].join('\n')
}
