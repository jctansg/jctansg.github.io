/*
  Badges are just image files. Drop PNG/JPG/WebP/SVG/AVIF/GIF files into
  public/badges/ and they show up on /badges, ordered by filename.
*/
export type BadgeImage = {
  file: string
  src: string
  url: string
  label: string
}

const modules = import.meta.glob(
  '/public/badges/*.{avif,gif,jpeg,jpg,png,svg,webp,AVIF,GIF,JPEG,JPG,PNG,SVG,WEBP}',
  { eager: true, query: '?url', import: 'default' },
) as Record<string, string>

function labelFrom(file: string): string {
  const dot = file.lastIndexOf('.')
  const name = dot > 0 ? file.slice(0, dot) : file
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export function getBadgeImages(): BadgeImage[] {
  return Object.entries(modules)
    .map(([path, src]) => {
      const file = path.split('/').pop() ?? path
      return {
        file,
        src,
        url: `/badges/${encodeURIComponent(file)}`,
        label: labelFrom(file),
      }
    })
    .sort((a, b) => a.file.localeCompare(b.file, 'en', { numeric: true }))
}
