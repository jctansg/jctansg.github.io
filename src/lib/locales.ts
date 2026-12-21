/*
  Supported languages and URL helpers for the localized pages.

  English lives at the root (`/`, `/badges`); the other 11 languages get their
  own indexable URLs (`/zh`, `/zh/badges`, `/vi`, ...). Only pages whose copy is
  fully translated get localized URLs — home and the badges/sticker book.
  `vn` is the internal code; it maps to the ISO `vi` prefix / hreflang.
*/
export type Lang = 'en' | 'zh' | 'hi' | 'es' | 'fr' | 'id' | 'pt' | 'ru' | 'ar' | 'ja' | 'ko' | 'vn'

export type Locale = {
  code: Lang
  label: string
  short: string
  htmlLang: string
  dir: 'ltr' | 'rtl'
  /** URL path prefix. Empty for English. */
  prefix: string
  hreflang: string
  ogLocale: string
}

export const LANGS: Locale[] = [
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en', dir: 'ltr', prefix: '', hreflang: 'en', ogLocale: 'en_US' },
  { code: 'zh', label: '中文', short: 'ZH', htmlLang: 'zh', dir: 'ltr', prefix: 'zh', hreflang: 'zh', ogLocale: 'zh_CN' },
  { code: 'hi', label: 'हिन्दी', short: 'HI', htmlLang: 'hi', dir: 'ltr', prefix: 'hi', hreflang: 'hi', ogLocale: 'hi_IN' },
  { code: 'es', label: 'Español', short: 'ES', htmlLang: 'es', dir: 'ltr', prefix: 'es', hreflang: 'es', ogLocale: 'es_ES' },
  { code: 'fr', label: 'Français', short: 'FR', htmlLang: 'fr', dir: 'ltr', prefix: 'fr', hreflang: 'fr', ogLocale: 'fr_FR' },
  { code: 'id', label: 'Bahasa Indonesia', short: 'ID', htmlLang: 'id', dir: 'ltr', prefix: 'id', hreflang: 'id', ogLocale: 'id_ID' },
  { code: 'pt', label: 'Português', short: 'PT', htmlLang: 'pt', dir: 'ltr', prefix: 'pt', hreflang: 'pt', ogLocale: 'pt_BR' },
  { code: 'ru', label: 'Русский', short: 'RU', htmlLang: 'ru', dir: 'ltr', prefix: 'ru', hreflang: 'ru', ogLocale: 'ru_RU' },
  { code: 'ar', label: 'العربية', short: 'AR', htmlLang: 'ar', dir: 'rtl', prefix: 'ar', hreflang: 'ar', ogLocale: 'ar_SA' },
  { code: 'ja', label: '日本語', short: 'JA', htmlLang: 'ja', dir: 'ltr', prefix: 'ja', hreflang: 'ja', ogLocale: 'ja_JP' },
  { code: 'ko', label: '한국어', short: 'KO', htmlLang: 'ko', dir: 'ltr', prefix: 'ko', hreflang: 'ko', ogLocale: 'ko_KR' },
  { code: 'vn', label: 'Tiếng Việt', short: 'VN', htmlLang: 'vi', dir: 'ltr', prefix: 'vi', hreflang: 'vi', ogLocale: 'vi_VN' },
]

/** Non-English locales (the ones that need prefixed routes). */
export const PREFIXED_LOCALES = LANGS.filter((l) => l.prefix !== '')

/** English-relative paths that exist in every language. */
export const LOCALIZED_PATHS = new Set(['/', '/badges'])

export function localeOf(lang: Lang): Locale {
  return LANGS.find((l) => l.code === lang) ?? LANGS[0]
}

/** Resolve a URL segment like `fr` or `vi` to a locale. */
export function localeFromPrefix(segment: string | undefined): Locale | null {
  if (!segment) return null
  return PREFIXED_LOCALES.find((l) => l.prefix === segment) ?? null
}

/** Strip trailing slashes (except root) and make sure a path starts with `/`. */
export function normalizePath(path: string): string {
  let clean = path.split(/[?#]/)[0] || '/'
  if (!clean.startsWith('/')) clean = `/${clean}`
  clean = clean.replace(/\/+$/, '')
  return clean || '/'
}

/**
 * Localized href for a page path. Only paths in LOCALIZED_PATHS get a prefix;
 * Paths outside this set are not localized.
 */
export function localizedPath(path: string, lang: Lang): string {
  const clean = normalizePath(path)
  const locale = localeOf(lang)
  if (!locale.prefix || !LOCALIZED_PATHS.has(clean)) return clean
  return clean === '/' ? `/${locale.prefix}` : `/${locale.prefix}${clean}`
}

export function isLocalizedPath(path: string): boolean {
  return LOCALIZED_PATHS.has(normalizePath(path))
}

/** Split `/fr/badges` into `{ lang: 'fr', basePath: '/badges' }`. */
export function parseLocalizedPathname(pathname: string): { lang: Lang; basePath: string } {
  const clean = normalizePath(pathname)
  const segment = clean.split('/')[1]
  const locale = localeFromPrefix(segment)
  if (!locale) return { lang: 'en', basePath: clean }
  const rest = clean.slice(segment.length + 1)
  return { lang: locale.code, basePath: normalizePath(rest || '/') }
}
