import { buildSitemapIndex } from '../lib/sitemap'

export const prerender = true

export const GET = () =>
  new Response(buildSitemapIndex(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
