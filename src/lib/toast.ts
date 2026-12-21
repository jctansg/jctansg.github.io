/*
  Frameworkless toast bus. Any script pushes a message; one client renderer
  subscribes and updates the live region in the base layout.
*/
type Toast = { id: number; message: string }
const listeners = new Set<(toasts: Toast[]) => void>()
let toasts: Toast[] = []

function emit() {
  listeners.forEach((fn) => fn(toasts))
}

export function push(message: string) {
  const id = Date.now() + Math.random()
  toasts = [...toasts.slice(-2), { id, message }]
  emit()
  setTimeout(() => dismiss(id), 4200)
}

export function dismiss(id: number) {
  const next = toasts.filter((t) => t.id !== id)
  if (next.length === toasts.length) return
  toasts = next
  emit()
}

export function subscribe(fn: (toasts: Toast[]) => void): () => void {
  listeners.add(fn)
  fn(toasts)
  return () => listeners.delete(fn)
}

export type { Toast }
