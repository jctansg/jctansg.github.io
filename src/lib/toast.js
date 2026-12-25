/*
  Frameworkless toast bus. Any script pushes a message; one client renderer
  subscribes and updates the live region in the base layout.
*/
const listeners = new Set()
let toasts = []

function emit() {
  listeners.forEach((fn) => fn(toasts))
}

export function push(message) {
  const id = Date.now() + Math.random()
  toasts = [...toasts.slice(-2), { id, message }]
  emit()
  setTimeout(() => dismiss(id), 4200)
}

export function dismiss(id) {
  const next = toasts.filter((t) => t.id !== id)
  if (next.length === toasts.length) return
  toasts = next
  emit()
}

export function subscribe(fn) {
  listeners.add(fn)
  fn(toasts)
  return () => listeners.delete(fn)
}
