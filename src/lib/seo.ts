/*
  One place that turns a route + language into everything <head> needs:
  localized titles and descriptions, canonical + hreflang, Open Graph, Twitter
  and JSON-LD for the landing page and the sticker book.
*/
import { NOT_FOUND, SITE } from '../content'
import { CERTIFICATES } from '../data/certificates'
import { PORTFOLIO_TEXT, PROJECTS, type Project } from '../data/portfolio'
import { SEO_TEXT } from '../data/seo'
import { getBadgeImages } from './badges'
import {
  LANGS,
  isLocalizedPath,
  localeOf,
  localizedPath,
  normalizePath,
  type Lang,
  type Locale,
} from './locales'

export type JsonLdNode = Record<string, unknown>

export type JsonLdGraph = {
  '@context': 'https://schema.org'
  '@graph': JsonLdNode[]
}

export type SeoAlternate = { hreflang: string; href: string }

export type SeoImageMeta = {
  url: string
  width: number
  height: number
  type: string
  alt: string
}

export type SeoOverride = {
  title?: string
  description?: string
  keywords?: string
  robots?: string
  image?: string
  imageAlt?: string
  jsonLd?: JsonLdGraph
}

export type Seo = {
  lang: Lang
  htmlLang: string
  dir: Locale['dir']
  title: string
  description: string
  keywords: string
  author: string
  robots: string
  canonical?: string
  alternates: SeoAlternate[]
  type: 'website'
  siteName: string
  ogLocale: string
  ogLocaleAlternates: string[]
  image: SeoImageMeta
  jsonLd?: JsonLdGraph
}

/* The project microsites and the card links live on the GitHub Pages origin. */
const PROJECT_ORIGIN = 'https://jctansg.github.io'
const DEFAULT_IMAGE = '/og-image.png'
const ROBOTS_INDEX = 'index, follow'
const ROBOTS_NOINDEX = 'noindex, follow'

export function absoluteUrl(path: string): string {
  const clean = normalizePath(path)
  return `${SITE.url}${clean === '/' ? '/' : clean}`
}

const siteHomeUrl = (lang: Lang) => absoluteUrl(localizedPath('/', lang))

/* ------------------------------------------------------------- JSON-LD data */

const copy = (lang: Lang, key: string): string => PORTFOLIO_TEXT[lang]?.[key] ?? PORTFOLIO_TEXT.en[key] ?? key

type ProjectSchema = {
  type: 'WebApplication' | 'VideoGame'
  category?: string
  genre?: string
}

const CATEGORY_SCHEMA: Record<Project['category'], ProjectSchema> = {
  ai: { type: 'WebApplication', category: 'UtilitiesApplication' },
  qr: { type: 'WebApplication', category: 'UtilitiesApplication' },
  singapore: { type: 'WebApplication', category: 'UtilitiesApplication' },
  pdf: { type: 'WebApplication', category: 'UtilitiesApplication' },
  image: { type: 'WebApplication', category: 'MultimediaApplication' },
  text: { type: 'WebApplication', category: 'UtilitiesApplication' },
  cybergames: { type: 'VideoGame', category: 'GameApplication' },
  others: { type: 'WebApplication', category: 'UtilitiesApplication' },
}

/* Exact schema.org types for each live project, matching the project pages. */
const PROJECT_SCHEMA: Record<string, ProjectSchema> = {
  'agony-ai': { type: 'WebApplication', category: 'LifestyleApplication' },
  'fixie-ai': { type: 'WebApplication', category: 'UtilitiesApplication' },
  'gamebook-ai': { type: 'WebApplication', category: 'MultimediaApplication' },
  'riasec-ai': { type: 'WebApplication', category: 'EducationalApplication' },
  'cram-ai': { type: 'WebApplication', category: 'EducationalApplication' },
  'lingo-ai': { type: 'WebApplication', category: 'EducationalApplication' },
  'homecook-ai': { type: 'WebApplication', category: 'LifestyleApplication' },
  'numerology-ai': { type: 'WebApplication', category: 'LifestyleApplication' },
  'sights-ai': { type: 'WebApplication', category: 'MultimediaApplication' },
  'menuhack-ai': { type: 'WebApplication', category: 'LifestyleApplication' },
  'sketchcheck-ai': { type: 'WebApplication', category: 'UtilitiesApplication' },
  'stylecheck-ai': { type: 'WebApplication', category: 'UtilitiesApplication' },
  'proofread-ai': { type: 'WebApplication', category: 'UtilitiesApplication' },
  'babynames-ai': { type: 'WebApplication', category: 'LifestyleApplication' },
  '4dtoto-ai': { type: 'WebApplication', category: 'UtilitiesApplication' },
  'sgqr-paynow': { type: 'WebApplication', category: 'UtilitiesApplication' },
  'chess-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'checkers-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'dum-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'xiangqi-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'reversi-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'weiqi-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'fourinarow-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'ninemensmorris-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'gomoku-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'junglechess-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'armychess-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Board Game' },
  'navalstrike-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Strategy Game' },
  'codebreaker-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Puzzle Game' },
  'dotsnboxes-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Puzzle Game' },
  'gops-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Card Game' },
  'gin-ai': { type: 'VideoGame', category: 'GameApplication', genre: 'Card Game' },
  'password-asteroids': { type: 'VideoGame', genre: 'Arcade' },
  'dos-defender': { type: 'VideoGame', genre: 'Simulation' },
  'network-defense': { type: 'VideoGame', category: 'GameApplication', genre: 'Tower Defense' },
}

function projectSchema(project: Project): ProjectSchema {
  return PROJECT_SCHEMA[project.id] ?? CATEGORY_SCHEMA[project.category]
}

function websiteNode(lang: Lang, description: string): JsonLdNode {
  const url = siteHomeUrl(lang)
  return {
    '@type': 'WebSite',
    '@id': `${url}#website`,
    url,
    inLanguage: localeOf(lang).hreflang,
    name: SITE.name,
    description,
    isAccessibleForFree: true,
    sameAs: [SITE.github],
  }
}

function projectListNode(lang: Lang): JsonLdNode {
  return {
    '@type': 'ItemList',
    '@id': `${siteHomeUrl(lang)}#projects`,
    name: `${SITE.name} — projects & experiments`,
    numberOfItems: PROJECTS.length,
    itemListElement: PROJECTS.map((project, index) => {
      const schema = projectSchema(project)
      const item: JsonLdNode = {
        '@type': schema.type,
        name: copy(lang, `card.${project.key}.title`),
        url: `${PROJECT_ORIGIN}/${project.href}`,
      }
      if (schema.category) item.applicationCategory = schema.category
      if (schema.genre) item.genre = schema.genre
      item.isAccessibleForFree = true
      item.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
      return { '@type': 'ListItem', position: index + 1, item }
    }),
  }
}

function badgesPageNode(lang: Lang, canonical: string, title: string, description: string): JsonLdNode {
  const items: JsonLdNode[] = [
    ...CERTIFICATES.map((certificate, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'EducationalOccupationalCredential',
        name: certificate.title,
        description: `${certificate.issuer} · ${certificate.date}`,
        credentialCategory: 'certificate',
        recognizedBy: { '@type': 'Organization', name: certificate.issuer },
      },
    })),
    ...getBadgeImages().map((badge, index) => ({
      '@type': 'ListItem',
      position: CERTIFICATES.length + index + 1,
      item: {
        '@type': 'CreativeWork',
        name: badge.label,
        contentUrl: absoluteUrl(badge.url),
      },
    })),
  ]
  return {
    '@type': 'CollectionPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: localeOf(lang).hreflang,
    isPartOf: { '@id': `${siteHomeUrl(lang)}#website` },
    mainEntity: {
      '@type': 'ItemList',
      name: title,
      numberOfItems: items.length,
      itemListElement: items,
    },
  }
}

/* -------------------------------------------------------------- Page copy */

type PageMeta = {
  title: string
  description: string
  keywords: string
  robots: string
  graph?: JsonLdNode[]
}

function notFoundMeta(): PageMeta {
  const enHome = SEO_TEXT.en.home
  return {
    title: `Page not found — ${SITE.name}`,
    description: NOT_FOUND.body,
    keywords: enHome.keywords,
    robots: ROBOTS_NOINDEX,
  }
}

function resolvePage(basePath: string, lang: Lang, canonical: string): PageMeta {
  if (basePath === '/') {
    const homeCopy = SEO_TEXT[lang].home
    return {
      title: homeCopy.title,
      description: homeCopy.description,
      keywords: homeCopy.keywords,
      robots: ROBOTS_INDEX,
      graph: [websiteNode(lang, homeCopy.description), projectListNode(lang)],
    }
  }

  if (basePath === '/badges') {
    const badgesCopy = SEO_TEXT[lang].badges
    return {
      title: badgesCopy.title,
      description: badgesCopy.description,
      keywords: badgesCopy.keywords,
      robots: ROBOTS_INDEX,
      graph: [
        websiteNode(lang, SEO_TEXT[lang].home.description),
        badgesPageNode(lang, canonical, badgesCopy.title, badgesCopy.description),
      ],
    }
  }

  return notFoundMeta()
}

/* ---------------------------------------------------------------- Assembly */

export function buildSeo({
  lang,
  basePath,
  override = {},
}: {
  lang: Lang
  basePath: string
  override?: SeoOverride
}): Seo {
  const clean = normalizePath(basePath)
  const locale = localeOf(lang)
  const localized = isLocalizedPath(clean)
  const canonicalPath = localized ? localizedPath(clean, lang) : clean
  const canonical = absoluteUrl(canonicalPath)
  const page = resolvePage(clean, lang, canonical)
  const robots = override.robots ?? page.robots
  const indexable = !robots.includes('noindex')
  const title = override.title ?? page.title
  const description = override.description ?? page.description
  const alternates: SeoAlternate[] = localized
    ? [
        ...LANGS.map((l) => ({ hreflang: l.hreflang, href: absoluteUrl(localizedPath(clean, l.code)) })),
        { hreflang: 'x-default', href: absoluteUrl(localizedPath(clean, 'en')) },
      ]
    : []
  const imagePath = override.image ?? DEFAULT_IMAGE

  return {
    lang,
    htmlLang: locale.htmlLang,
    dir: locale.dir,
    title,
    description,
    keywords: override.keywords ?? page.keywords,
    author: SITE.teacher,
    robots,
    canonical: indexable ? canonical : undefined,
    alternates: indexable ? alternates : [],
    type: 'website',
    siteName: SITE.name,
    ogLocale: locale.ogLocale,
    ogLocaleAlternates: localized && indexable ? LANGS.filter((l) => l.code !== lang).map((l) => l.ogLocale) : [],
    image: {
      url: absoluteUrl(imagePath),
      width: 1200,
      height: 630,
      type: 'image/png',
      alt: override.imageAlt ?? title,
    },
    jsonLd:
      indexable && (override.jsonLd ?? page.graph)
        ? {
            '@context': 'https://schema.org',
            '@graph': override.jsonLd?.graph ?? page.graph ?? [],
          }
        : undefined,
  }
}
