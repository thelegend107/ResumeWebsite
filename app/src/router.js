import { nextTick } from 'vue'
import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'
import HomePage from './views/Home/HomePage.vue'
import { loadResume } from './resume'

const HOME_TITLE = 'Moe Ayoub - Full-Stack Engineer Resume'
const ErrorPage = () => import('./views/ErrorPage.vue')

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

export const router = createRouter({
  history: createWebHistory(),
  async scrollBehavior(to, from, savedPosition) {
    if (from === START_LOCATION) await new Promise(requestAnimationFrame)
    if (savedPosition) return { ...savedPosition, behavior: 'instant' }

    const section = to.hash && document.getElementById(to.hash.slice(1))
    if (!section) return { top: 0, behavior: 'instant' }

    const isSamePage = from.name === to.name
    return {
      el: section,
      top: parseFloat(getComputedStyle(section).scrollMarginTop) || 0,
      behavior: isSamePage && !prefersReducedMotion.matches ? 'smooth' : 'instant'
    }
  },
  routes: [
    { path: '/', name: 'Home', component: HomePage, beforeEnter: () => loadResume() },
    {
      path: '/login',
      name: 'Login',
      component: () => import('./views/Home/LoginPage.vue'),
      meta: { title: 'Log in' }
    },
    {
      path: '/admin',
      component: () => import('./views/Admin/AdminApp.vue'),
      meta: { title: 'Admin' },
      children: [
        {
          path: '',
          name: 'AdminHome',
          component: () => import('./views/Admin/AdminHomePage.vue')
        }
      ]
    },
    {
      path: '/unauthorized',
      name: 'Unauthorized',
      component: ErrorPage,
      meta: { title: 'Unauthorized', status: 401 }
    },
    {
      path: '/forbidden',
      name: 'Forbidden',
      component: ErrorPage,
      meta: { title: 'Forbidden', status: 403 }
    },
    {
      path: '/:path(.*)*',
      name: 'NotFound',
      component: ErrorPage,
      meta: { title: 'Page not found', status: 404 }
    }
  ]
})

router.afterEach(async (to, from) => {
  document.title = to.meta.title ? `${to.meta.title} - Moe Ayoub` : HOME_TITLE

  const isFirstLoad = from.matched.length === 0
  if (isFirstLoad || to.path === from.path) return

  await nextTick()
  document.querySelector('main')?.focus({ preventScroll: true })
})
