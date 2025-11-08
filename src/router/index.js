import { createRouter, createWebHistory } from 'vue-router'
import Cookies from 'js-cookie'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/Register.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/',
    component: () => import('@/views/Layout.vue'),
    redirect: '/contacts',
    children: [
      {
        path: 'contacts',
        name: 'Contacts',
        component: () => import('@/views/Contacts.vue'),
        meta: { title: '联系人列表', requireAuth: true }
      },
      {
        path: 'favorites',
        name: 'Favorites',
        component: () => import('@/views/Favorites.vue'),
        meta: { title: '收藏联系人', requireAuth: true }
      },
      {
        path: 'birthdays',
        name: 'Birthdays',
        component: () => import('@/views/Birthdays.vue'),
        meta: { title: '生日提醒', requireAuth: true }
      },
      {
        path: 'profile',
        name: 'Profile',
        component: () => import('@/views/Profile.vue'),
        meta: { title: '个人中心', requireAuth: true }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = Cookies.get('token')
  
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 联系人管理系统` : '联系人管理系统'
  
  // 需要登录的页面
  if (to.meta.requireAuth) {
    if (token) {
      next()
    } else {
      next('/login')
    }
  } else {
    // 已登录用户访问登录/注册页面，跳转到首页
    if (token && (to.path === '/login' || to.path === '/register')) {
      next('/contacts')
    } else {
      next()
    }
  }
})

export default router

