/*
  Badges are just image files. Drop PNG/JPG/WebP/SVG/AVIF/GIF files into
  public/badges/ and they show up on /badges, ordered by filename.
*/
const modules = import.meta.glob(
  '/public/badges/*.{avif,gif,jpeg,jpg,png,svg,webp,AVIF,GIF,JPEG,JPG,PNG,SVG,WEBP}',
  { eager: true, query: '?url', import: 'default' },
)

function labelFrom(file) {
  const dot = file.lastIndexOf('.')
  const name = dot > 0 ? file.slice(0, dot) : file
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase())
}

export function getBadgeImages() {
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
