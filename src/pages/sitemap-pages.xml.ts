import type { APIRoute } from 'astro'

import { buildPagesSitemap } from '../lib/sitemap'

export const prerender = true

export const GET: APIRoute = () =>
  new Response(buildPagesSitemap(), {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
