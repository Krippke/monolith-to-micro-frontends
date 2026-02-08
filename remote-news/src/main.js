import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { Quasar } from 'quasar'

import '@quasar/extras/roboto-font/roboto-font.css'
import '@quasar/extras/material-icons/material-icons.css'
import 'quasar/dist/quasar.css'
import '@acme/common/src/portal.css'

import App from './App.vue'

const router = createRouter({
  history: createWebHistory('/news'),
  routes: [
    { path: '/', component: () => import('./pages/NewsListPage.vue') },
    { path: '/:id', component: () => import('./pages/NewsDetailPage.vue') },
  ],
})

const app = createApp(App)
app.use(Quasar, {})
app.use(router)
app.mount('#app')
