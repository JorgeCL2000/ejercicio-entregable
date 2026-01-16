import { createRouter, createWebHistory } from 'vue-router'
import { auth } from '../firebase'

import Personajes from '../views/Personajes.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Favoritos from '../views/Favoritos.vue'

const routes = [
  { path: '/', redirect: '/personajes' },
  { path: '/personajes', component: Personajes },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/favoritos', component: Favoritos, meta: { requiresAuth: true } },
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to, from, next) => {
  const user = auth.currentUser
  if (to.meta.requiresAuth && !user) next('/login')
  else next()
})

export default router
