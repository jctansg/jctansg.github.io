import { buildPagesSitemap } from '../lib/sitemap'

export const prerender = true

export const GET = () =>
  new Response(buildPagesSitemap(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
