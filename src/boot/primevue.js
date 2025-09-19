import { boot } from 'quasar/wrappers'
import * as PrimeVueComponents from 'primevue'
import PrimeVue from 'primevue/config'
import ToastService from 'primevue/toastservice'

// Импорт тем и стилей
import Aura from '@primeuix/themes/aura'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'

export default boot(({ app }) => {
  app.use(PrimeVue, {
    theme: {
      preset: Aura
    }
  })
  app.use(ToastService)

  // Регистрируем ВСЕ компоненты с префиксом P
  Object.entries(PrimeVueComponents).forEach(([name, component]) => {
    if (typeof component === 'object' || typeof component === 'function') {
      app.component(`P${name}`, component)
    }
  })
})
