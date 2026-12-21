/* Frameworkless interaction layer: language restore, reveal on scroll, back to top. */
import { initLang } from '../lib/i18n'

/* Language: read initial from the page's data-lang, then restore saved chrome. */
const initialLang = (document.documentElement.dataset.lang || 'en') as any
initLang(initialLang)

/* Reveal on scroll. */
const revealEls = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
if (revealEls.length) {
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement
            const delay = Number(el.dataset.revealDelay || 0)
            el.style.setProperty('--reveal-delay', `${delay}s`)
            el.classList.add('is-visible')
            io.unobserve(el)
          }
        }
      },
      { rootMargin: '-60px 0px 0px 0px', once: true } as IntersectionObserverInit,
    )
    revealEls.forEach((el) => io.observe(el))
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'))
  }
}

/* Back-to-top. */
document.querySelectorAll<HTMLElement>('[data-back-to-top]').forEach((btn) => {
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }))
})

/* Deep links land on their section. */
if (window.location.hash) {
  const id = decodeURIComponent(window.location.hash.slice(1))
  document.getElementById(id)?.scrollIntoView({ behavior: 'instant' as ScrollBehavior, block: 'start' })
} else {
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
}
