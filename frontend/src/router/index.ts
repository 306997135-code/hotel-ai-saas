import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Product from '../pages/Product.vue'
import Pricing from '../pages/Pricing.vue'
import Help from '../pages/Help.vue'
import About from '../pages/About.vue'
import Login from '../pages/Login.vue'
import Dashboard from '../pages/Dashboard.vue'
import RoomManager from '../pages/RoomManager.vue'
import Chat from '../pages/Chat.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/product', component: Product },
  { path: '/pricing', component: Pricing },
  { path: '/help', component: Help },
  { path: '/about', component: About },
  { path: '/login', component: Login },
  { 
    path: '/dashboard', 
    component: Dashboard,
    meta: { requiresAuth: true }
  },
  { 
    path: '/room-manager', 
    component: RoomManager,
    meta: { requiresAuth: true }
  },
  { 
    path: '/chat', 
    component: Chat,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 路由守卫
router.beforeEach((to, _from, next) => {
  const token = localStorage.getItem('token');
  if (to.meta.requiresAuth && !token) {
    return next({ name: 'login' });
  }
  next();
})

export default router