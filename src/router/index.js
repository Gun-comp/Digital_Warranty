import { route } from 'quasar/wrappers'
import { createRouter, createMemoryHistory, createWebHistory, createWebHashHistory } from 'vue-router'
import routes from './routes'
import { supabase } from '@/lib/supabase'

export default route(function () {
  const createHistory = import.meta.env.SSR
    ? createMemoryHistory
    : (import.meta.env.VUE_ROUTER_MODE === 'history' ? createWebHistory : createWebHashHistory)

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes,
    history: createHistory(import.meta.env.BASE_URL)
  })

  Router.beforeEach(async (to, from, next) => {
    const { data: { session } } = await supabase.auth.getSession()
    const requiresAuth = to.matched.some(record => record.meta.requiresAuth)

    if (requiresAuth && !session) {
      next('/login')
    } else if (to.path === '/login' && session) {
      next('/gadgets')
    } else {
      next()
    }
  })

  return Router
})