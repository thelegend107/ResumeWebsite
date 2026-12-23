import { nextTick, ref } from 'vue'

const root = document.documentElement
const systemLight = window.matchMedia('(prefers-color-scheme: light)')
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
const REVEAL_MS = 450

function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

export const theme = ref(root.dataset.theme)

function applyTheme(name) {
  theme.value = name
  root.toggleAttribute('data-switching-theme', true)
  root.dataset.theme = name
  void document.body.offsetHeight
  root.toggleAttribute('data-switching-theme', false)
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue('--panel')
    .trim()
}

async function revealFrom(button, update) {
  const { left, top, width, height } = button.getBoundingClientRect()
  const x = left + width / 2
  const y = top + height / 2
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

  const transition = document.startViewTransition(async () => {
    update()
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

export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage blocked: the choice lasts for this visit only
  }

  const isPointer = event.detail > 0
  if (!isPointer || reducedMotion.matches || !document.startViewTransition) return applyTheme(next)

  revealFrom(event.currentTarget, () => applyTheme(next))
}

// Follow the system until the visitor picks a theme
systemLight.addEventListener('change', (e) => {
  if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark')
})
