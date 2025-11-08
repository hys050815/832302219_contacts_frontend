import { defineStore } from 'pinia'
import { ref } from 'vue'
import Cookies from 'js-cookie'
import { login, register, getUserInfo } from '@/api/auth'

export const useUserStore = defineStore('user', () => {
  const token = ref(Cookies.get('token') || '')
  const userInfo = ref(null)

  // 登录
  const userLogin = async (loginForm) => {
    const res = await login(loginForm)
    token.value = res.data.token
    userInfo.value = res.data
    Cookies.set('token', res.data.token, { expires: 7 })
    return res
  }

  // 注册
  const userRegister = async (registerForm) => {
    return await register(registerForm)
  }

  // 获取用户信息
  const getUserDetail = async () => {
    const res = await getUserInfo()
    userInfo.value = res.data
    return res
  }

  // 退出登录
  const logout = () => {
    token.value = ''
    userInfo.value = null
    Cookies.remove('token')
  }

  return {
    token,
    userInfo,
    userLogin,
    userRegister,
    getUserDetail,
    logout
  }
})

