import { createStore } from 'vuex'
import { cartApi, categoryApi, messageApi } from '@/api'

export default createStore({
    state: {
        user: JSON.parse(localStorage.getItem('user') || 'null'),
        cartCount: 0,
        categories: [],
        unreadMessageCount: 0
    },
    getters: {
        isLoggedIn(state) {
            return state.user !== null
        },
        userId(state) {
            return state.user ? state.user.id : null
        }
    },
    mutations: {
        setUser(state, user) {
            state.user = user
            if (user) {
                localStorage.setItem('user', JSON.stringify(user))
            } else {
                localStorage.removeItem('user')
            }
        },
        logout(state) {
            state.user = null
            state.cartCount = 0
            state.unreadMessageCount = 0
            localStorage.removeItem('user')
            localStorage.removeItem('token')
        },
        setCartCount(state, count) {
            state.cartCount = count
        },
        setCategories(state, categories) {
            state.categories = categories
        },
        setUnreadCount(state, count) {
            state.unreadMessageCount = count
        }
    },
    actions: {
        async fetchCartCount({ commit, getters }) {
            if (!getters.userId) return
            try {
                const data = await cartApi.list()
                if (data.code === 200) {
                    const total = data.data.reduce((sum, item) => sum + item.count, 0)
                    commit('setCartCount', total)
                }
            } catch (e) { /* 未登录时不报错 */ }
        },
        async fetchCategories({ commit }) {
            try {
                const data = await categoryApi.list()
                if (data.code === 200) {
                    commit('setCategories', data.data)
                }
            } catch (e) { /* ignore */ }
        },
        async fetchUnreadCount({ commit, getters }) {
            if (!getters.userId) return
            try {
                const data = await messageApi.unreadCount()
                if (data.code === 200) {
                    commit('setUnreadCount', data.data)
                }
            } catch (e) { /* ignore */ }
        }
    }
})
