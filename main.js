import App from './App'
import { createPinia } from 'pinia'
// 引入持久化插件
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// #ifndef VUE3
// Vue2 环境代码（无需修改）
import Vue from 'vue'
import './uni.promisify.adaptor'
import './utils/mock'

Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
  ...App
})
app.$mount()
// #endif

// #ifdef VUE3
import { createSSRApp } from 'vue'
import './utils/mock'

export function createApp() {
  const app = createSSRApp(App)
  
  // 创建 Pinia 实例
  const pinia = createPinia()
  // 注册持久化插件
  pinia.use(piniaPluginPersistedstate)
  // 挂载 Pinia 到应用
  app.use(pinia)
  
  return {
    app
  }
}
// #endif