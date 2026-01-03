// import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconVue from '@element-plus/icons-vue'
import router from './router'
import { createPinia } from 'pinia'


const app=createApp(App)
const pinia = createPinia()
for (const [key,component] of Object.entries(ElementPlusIconVue))
{
    app.component(key,component)
}

app.use(router)
app.use(ElementPlus)
app.use(pinia)
app.mount('#app')
