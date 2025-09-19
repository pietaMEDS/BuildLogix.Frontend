const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', name: 'main', component: () => import('pages/IndexPage.vue') }],
  },

  // {
  //   path: '/test',
  //   component: () => import('layouts/MainLayout.vue'),
  //   children: [
  //     { path: '', name: 'test1', component: () => import('pages/TestPage.vue') }
  //   ]
  // },
  // {
  //   path: '/Multi-test',
  //   component: () => import('layouts/MainLayout.vue'),
  //   children: [
  //     { path: '', name: 'test2', component: () => import('pages/MoreTest.vue') }
  //   ]
  // },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
