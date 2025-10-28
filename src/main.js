import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router' // <-- Must be present

const app = createApp(App)
app.use(router) // <-- Must be present
app.mount('#app')