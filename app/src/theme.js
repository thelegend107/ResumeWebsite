import { ref } from 'vue'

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

export function toggleTheme() {
  applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  try {
    localStorage.setItem('theme', theme.value)
  } catch {
    // Storage blocked: the choice lasts for this visit only
  }
}

// Follow the system until the visitor picks a theme
systemLight.addEventListener('change', (e) => {
  if (!savedTheme()) applyTheme(e.matches ? 'light' : 'dark')
})
