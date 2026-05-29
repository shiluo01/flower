import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import Product from '../views/Product.vue'
import ProductDetail from '../views/ProductDetail.vue'
import Topic from '../views/Topic.vue'
import Cart from '../views/Cart.vue'
import CustomFlower from '../views/CustomFlower.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
import Profile from '../views/Profile.vue'
import AddressManage from '../views/AddressManage.vue'
import OrderList from '../views/OrderList.vue'
import OrderDetail from '../views/OrderDetail.vue'
import ReviewPage from '../views/ReviewPage.vue'
import MessagePage from '../views/MessagePage.vue'

const routes = [
    { path: '/', component: Home },
    { path: '/product', component: Product },
    { path: '/product/:id', component: ProductDetail },
    { path: '/topic', component: Topic },
    { path: '/topic/:id', component: Topic },
    { path: '/cart', component: Cart, meta: { requiresAuth: true } },
    { path: '/custom', component: CustomFlower, meta: { requiresAuth: true } },
    { path: '/login', component: Login },
    { path: '/register', component: Register },
    { path: '/profile', component: Profile, meta: { requiresAuth: true } },
    { path: '/address', component: AddressManage, meta: { requiresAuth: true } },
    { path: '/orders', component: OrderList, meta: { requiresAuth: true } },
    { path: '/order/:id', component: OrderDetail, meta: { requiresAuth: true } },
    { path: '/review', component: ReviewPage, meta: { requiresAuth: true } },
    { path: '/message', component: MessagePage, meta: { requiresAuth: true } }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

// 全局前置导航守卫：未登录时强制跳转登录页
router.beforeEach((to, from, next) => {
    const token = localStorage.getItem('token')
    if (to.matched.some(record => record.meta.requiresAuth)) {
        // 需要登录的路由，检查是否有 token
        if (!token) {
            next('/login')
        } else {
            next()
        }
    } else {
        // 不需要登录的路由（login、register），如果已登录则跳转首页
        if (token && (to.path === '/login' || to.path === '/register')) {
            next('/')
        } else {
            next()
        }
    }
})

export default router
