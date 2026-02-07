const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'news', component: () => import('pages/NewsListPage.vue') },
      {
        path: 'news/:id',
        component: () => import('pages/NewsDetailPage.vue'),
      },
      {
        path: 'time',
        component: () => import('pages/TimeTrackingPage.vue'),
      },
      {
        path: 'directory',
        component: () => import('pages/EmployeeDirectoryPage.vue'),
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
