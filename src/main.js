import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import { injectSpeedInsights } from '@vercel/speed-insights'
import { inject } from '@vercel/analytics'

injectSpeedInsights()
inject()

createApp(App).mount('#app')
