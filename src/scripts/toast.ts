import { subscribe, dismiss, type Toast } from '../lib/toast'

const host = document.querySelector<HTMLElement>('[data-toast-host]')
if (host) {
  subscribe((toasts: Toast[]) => {
    host.innerHTML = ''
    for (const t of toasts) {
      const wrap = document.createElement('div')
      wrap.className = 'toast-enter'
      wrap.innerHTML = `
        <div class="pointer-events-auto flex items-center gap-3 rounded-[16px] border-2 border-night bg-yellow py-1.5 pr-1.5 pl-4 font-display text-[16px] font-extrabold text-night shadow-[4px_4px_0_var(--color-pink)]">
          <svg aria-hidden="true" class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"></path><path d="M20 2v4"></path><path d="M22 4h-4"></path><circle cx="4" cy="20" r="2"></circle></svg>
          <span></span>
          <button type="button" data-toast-dismiss class="inline-flex size-10 items-center justify-center rounded-[12px] hover:bg-night/10" aria-label="Dismiss"><svg aria-hidden="true" class="size-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg></button>
        </div>`
      wrap.querySelector('span')!.textContent = t.message
      wrap.querySelector('[data-toast-dismiss]')!.addEventListener('click', () => dismiss(t.id))
      host.appendChild(wrap)
    }
  })
}
