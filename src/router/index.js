import { createRouter, createWebHistory } from 'vue-router'
import ProductListPage from '../pages/ProductListPage.vue'
// import ProductAddPage from '../pages/ProductAddPage.vue'

const routes = [
  {
    path: '/', // root page
    name: 'home',
    component: ProductListPage
  },
  {
    path: '/products', // alias kalau lo mau
    name: 'products',
    component: ProductListPage
  },
  {
    path: '/products/add',
    name: 'product-add',
    component: ProductListPage
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
