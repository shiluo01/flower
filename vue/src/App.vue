<template>
  <div id="app">
    <div class="main-content" :class="{ 'has-bottom-nav': showNav }">
      <router-view />
    </div>
    <FooterBar :simple="isSimpleFooter" />
    <NavBar v-if="showNav" />

    <!-- 花花 AI 助手 -->
    <AiFloatButton v-if="showNav" @click="showAi = true" />
    <AiAssistant v-model="showAi" />
  </div>
</template>

<script>
import NavBar from './components/NavBar.vue'
import FooterBar from './components/FooterBar.vue'
import AiFloatButton from './components/AiFloatButton.vue'
import AiAssistant from './components/AiAssistant.vue'
export default {
  components: { NavBar, FooterBar, AiFloatButton, AiAssistant },
  data() {
    return {
      showAi: false
    }
  },
  computed: {
    showNav() {
      return this.$route.path !== '/login' && this.$route.path !== '/register'
    },
    isSimpleFooter() {
      return this.$route.path === '/login' || this.$route.path === '/register'
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
html {
  -webkit-tap-highlight-color: transparent;
}
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background: #fff0f3;
  color: #333;
  -webkit-font-smoothing: antialiased;
}
.main-content.has-bottom-nav {
  padding-bottom: 66px;
}
.main-content { min-height: calc(100vh - 140px); }

/* ====== 移动端全局适配 ====== */
@media (max-width: 768px) {
  .main-content { min-height: calc(100vh - 180px); }
}
</style>
