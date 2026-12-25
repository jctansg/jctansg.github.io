import { buildRobotsTxt } from '../lib/sitemap'

export const prerender = true

export const GET = () =>
  new Response(buildRobotsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
