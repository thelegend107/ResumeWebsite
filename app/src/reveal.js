import { nextTick } from 'vue'

const root = document.documentElement
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const REVEAL_MS = 450

function repaint(update) {
  root.toggleAttribute('data-repainting', true)
  update()
  void document.body.offsetHeight
  root.toggleAttribute('data-repainting', false)
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue('--panel')
    .trim()
}

export async function repaintFrom(event, update) {
  const isPointer = event?.detail > 0
  if (!isPointer || reducedMotion.matches || !document.startViewTransition) return repaint(update)

  const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  const transition = document.startViewTransition(async () => {
    repaint(update)
    await nextTick()
  })
  try {
    await transition.ready
  } catch {
    return
  }

  root.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
    {
      duration: REVEAL_MS,
      easing: getComputedStyle(root).getPropertyValue('--ease-in-out'),
      pseudoElement: '::view-transition-new(root)'
    }
  )
}
