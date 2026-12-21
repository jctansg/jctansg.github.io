/*
  Every image on the site goes through this map. The files in
  public/images/ are generated placeholders: replace them with your own
  photography and illustration (same file names), or point a key at a new URL.

  The hero uses Singapore landmark cut-outs (transparent WebP): the Merlion,
  Marina Bay Sands and Gardens by the Bay supertrees. The portrait and the
  studio tiger remain in use on the landing page and the 404 page.
*/
export const IMAGES = {
  portrait: '/images/portrait.jpeg',
  merlion: '/images/merlion.webp',
  marinaBaySands: '/images/marina-bay-sands.webp',
  supertrees: '/images/supertrees.webp',
  tiger: '/images/tiger.webp',
} as const

export type ImageKey = keyof typeof IMAGES
