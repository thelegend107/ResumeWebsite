import '@fontsource-variable/schibsted-grotesk'
import './assets/main.scss'

import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'

const app = createApp(App).use(router)

router.isReady().then(() => app.mount('#app'))
