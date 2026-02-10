// router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import User from '@/views/User.vue'
import { useCounterStore } from '@/stores/counter'

const routes = [
  { path: '/', name: 'home', component: Home },
  {
    path: '/user',
    name: 'user',
    component: User,
    beforeEnter: (to, from, next) => {
      const store = useCounterStore()
      if (!store.isLoggedIn) {
        next({ name: 'home' })
      } else {
        next()
      }
    }
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router