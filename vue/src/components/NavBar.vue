<template>
  <nav class="bottom-nav">
    <router-link to="/" class="nav-item" exact-active-class="active">
      <span class="nav-icon">🏠</span>
      <span class="nav-label">首页</span>
    </router-link>
    <router-link to="/product" class="nav-item" active-class="active">
      <span class="nav-icon">💐</span>
      <span class="nav-label">商品</span>
    </router-link>
    <router-link to="/custom" class="nav-item" active-class="active">
      <span class="nav-icon">✂️</span>
      <span class="nav-label">定制</span>
    </router-link>
    <router-link to="/cart" class="nav-item" active-class="active">
      <span class="nav-icon-wrap">
        <span class="nav-icon">🛒</span>
        <span class="badge" v-if="cartCount > 0">{{ cartCount > 99 ? '99+' : cartCount }}</span>
      </span>
      <span class="nav-label">购物车</span>
    </router-link>
    <router-link to="/profile" class="nav-item" active-class="active">
      <span class="nav-icon">👤</span>
      <span class="nav-label">我的</span>
    </router-link>
  </nav>
</template>

<script>
import { mapState } from 'vuex'
export default {
  computed: {
    ...mapState(['cartCount'])
  }
}
</script>

<style scoped>
.bottom-nav {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 56px;
  background: #eaf7ea;
  display: flex;
  justify-content: space-around;
  align-items: center;
  box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.06);
  z-index: 1000;
}
.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  text-decoration: none;
  color: #999;
  font-size: 11px;
  padding: 4px 0;
  transition: color 0.2s;
}
.nav-item.active,
.nav-item.exact-active {
  color: #ff6b81;
}
.nav-icon {
  font-size: 22px;
  line-height: 1;
}
.nav-icon-wrap {
  position: relative;
  display: inline-block;
}
.badge {
  position: absolute;
  top: -6px;
  right: -10px;
  min-width: 18px;
  height: 18px;
  background: #ff6b81;
  color: white;
  font-size: 10px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 4px;
  line-height: 1;
}
.nav-label {
  line-height: 1;
}
</style>
