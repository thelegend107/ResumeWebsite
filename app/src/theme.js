import { ref } from 'vue'
import { repaintFrom } from './reveal'

const root = document.documentElement
const systemLight = window.matchMedia('(prefers-color-scheme: light)')

function savedTheme() {
  try {
    return localStorage.getItem('theme')
  } catch {
    return null
  }
}

export const theme = ref(root.dataset.theme)

function applyTheme(name, event) {
  repaintFrom(event, () => {
    theme.value = name
    root.dataset.theme = name
  })
}

export function toggleTheme(event) {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  try {
    localStorage.setItem('theme', next)
  } catch {
    // Storage blocked: the choice lasts for this visit only
  }
  applyTheme(next, event)
}

// Follow the system until the visitor picks a theme
systemLight.addEventListener('change', (e) => {
  if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark')
})
