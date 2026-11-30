const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/pages/LoginView.vue'),
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', redirect: '/gadgets' },
      { path: 'gadgets', name: 'Dashboard', component: () => import('@/pages/DashboardView.vue') },
      { path: 'gadget/new', name: 'NewGadget', component: () => import('@/pages/GadgetFormView.vue') },
      { path: 'gadget/edit/:id', name: 'EditGadget', component: () => import('@/pages/GadgetFormView.vue') },
      { path: 'gadget/:id', name: 'GadgetDetail', component: () => import('@/pages/GadgetDetailView.vue') },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue'),
  },
]

export default routes