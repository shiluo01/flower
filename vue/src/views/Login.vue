<template>
  <div class="login-page">
    <div class="login-card">
      <h2>🌸 用户登录</h2>
      <div class="form-group">
        <label>用户名</label>
        <input v-model="form.username" type="text" placeholder="请输入用户名" />
      </div>
      <div class="form-group">
        <label>密码</label>
        <input v-model="form.password" type="password" placeholder="请输入密码" @keyup.enter="handleLogin" />
      </div>
      <button class="btn-primary" @click="handleLogin">登 录</button>
      <p class="link-tip">还没有账号？<router-link to="/register">去注册</router-link></p>
    </div>
  </div>
</template>

<script>
import { mapMutations, mapActions } from 'vuex'
import { userApi } from '@/api'
export default {
  data() {
    return { form: { username: '', password: '' } }
  },
  methods: {
    ...mapMutations(['setUser']),
    ...mapActions(['fetchCartCount', 'fetchUnreadCount']),
    async handleLogin() {
      if (!this.form.username || !this.form.password) {
        alert('请填写用户名和密码')
        return
      }
      const data = await userApi.login(this.form.username, this.form.password)
      if (data.code === 200) {
        // data.data: { id, username, nickname, token }
        localStorage.setItem('token', data.data.token)
        this.setUser({
          id: data.data.id,
          username: data.data.username,
          nickname: data.data.nickname
        })
        this.fetchCartCount()
        this.fetchUnreadCount()
        this.$router.push('/')
      } else {
        alert(data.msg)
      }
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 16px;
}
.login-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.1);
  width: 380px;
  max-width: 100%;
}
h2 { text-align: center; color: #ff6b81; margin-bottom: 24px; }
.form-group { margin-bottom: 16px; }
.form-group label { display: block; margin-bottom: 6px; font-size: 14px; color: #666; }
.form-group input {
  width: 100%; padding: 10px 12px; border: 1px solid #ddd; border-radius: 4px; font-size: 14px;
  box-sizing: border-box;
  -webkit-appearance: none;
  outline: none;
  transition: border-color 0.2s;
}
.form-group input:focus { border-color: #ff6b81; }
.btn-primary {
  width: 100%; padding: 12px; background: #ff6b81; color: white; border: none;
  border-radius: 4px; font-size: 16px; cursor: pointer; margin-top: 8px;
  -webkit-appearance: none;
}
.btn-primary:hover { background: #ff4757; }
.link-tip { text-align: center; margin-top: 16px; font-size: 14px; color: #999; }
.link-tip a { color: #ff6b81; text-decoration: none; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .login-page {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    min-height: auto;
    padding: 24px;
    padding-bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  }
  .login-card {
    padding: 32px 24px;
    border-radius: 12px;
    width: 92%;
    max-width: 380px;
    margin: auto;
  }
  h2 { font-size: 20px; }
  .form-group input {
    padding: 14px 12px;
    font-size: 16px;
    background: #fafafa;
  }
  .btn-primary { padding: 14px; font-size: 16px; border-radius: 8px; }
}
</style>
