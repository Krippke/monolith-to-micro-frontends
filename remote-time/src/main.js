import { createApp } from 'vue'
import { Quasar } from 'quasar'
import TimeTrackingPage from './TimeTrackingPage.vue'

let app = null

export function mount(el) {
  app = createApp(TimeTrackingPage)
  app.use(Quasar)
  app.mount(el)
}

export function unmount() {
  if (app) {
    app.unmount()
    app = null
  }
}
