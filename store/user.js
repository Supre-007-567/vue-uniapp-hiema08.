import {
  defineStore
} from 'pinia'
import {
  ref
} from 'vue'
import {
  apiLogin
} from '@/api/user.js'
export const useUserStore = defineStore('user', () => {
  const token = ref(uni.getStorageSync('token') || '')
  const userInfo = ref({})
  //登录存token存userinfo
  const fetchLogin = async (data = {}) => {
    const res = await apiLogin(data)
    userInfo.value = res
    token.value = res.token
    console.log('登录成功\n', res)
  }
  return {
    token,
    userInfo,
    fetchLogin
  }
}, {
  persist: {
    key: 'user_store',
    pick:['userInfo','token'],
    storage: { // 自定义存储方式（小程序环境默认会用 uni.setStorageSync）
      setItem: (key, value) => uni.setStorageSync(key, value), // 存储
      getItem: (key) => uni.getStorageSync(key) // 读取
    }
  }
})