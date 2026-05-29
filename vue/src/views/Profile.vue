<template>
  <div class="my-page">
    <div class="my-header">
      <div class="avatar" @click="triggerAvatarUpload" title="点击更换头像">
        <img v-if="user?.avatar" :src="user.avatar" class="avatar-img" />
        <span v-else class="avatar-text">{{ (user?.nickname || user?.username || '?')[0] }}</span>
        <div class="avatar-overlay">
          <span class="camera-icon">📷</span>
        </div>
      </div>
      <div class="user-text">
        <h3>{{ user?.nickname || user?.username || '未登录' }}</h3>
        <p>Lv.{{ user?.level || 1 }} · 积分 {{ user?.points || 0 }}</p>
      </div>
      <router-link to="/login" v-if="!isLoggedIn" class="login-btn">登录</router-link>
      <!-- 隐藏的文件上传 input -->
      <input type="file" ref="avatarInput" accept="image/*" style="display:none" @change="onAvatarFileChange" />
    </div>

    <div class="stat-row">
      <div class="stat-item" @click="$router.push('/orders')">
        <span class="stat-num">{{ orderCounts.pending || 0 }}</span>
        <span class="stat-label">待付款</span>
      </div>
      <div class="stat-item" @click="$router.push('/orders')">
        <span class="stat-num">{{ orderCounts.shipped || 0 }}</span>
        <span class="stat-label">待收货</span>
      </div>
      <div class="stat-item" @click="$router.push('/orders')">
        <span class="stat-num">{{ orderCounts.done || 0 }}</span>
        <span class="stat-label">已完成</span>
      </div>
      <div class="stat-item" @click="$router.push('/orders')">
        <span class="stat-num">{{ orderCounts.refund || 0 }}</span>
        <span class="stat-label">退款</span>
      </div>
    </div>

    <div class="menu-list">
      <div class="menu-item" @click="$router.push('/orders')">
        <span class="menu-icon">📦</span>
        <span class="menu-text">我的订单</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/cart')">
        <span class="menu-icon">🛒</span>
        <span class="menu-text">购物车</span>
        <span class="menu-badge" v-if="cartCount > 0">{{ cartCount }}</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/message')">
        <span class="menu-icon">🔔</span>
        <span class="menu-text">消息通知</span>
        <span class="menu-badge" v-if="unreadCount > 0">{{ unreadCount }}</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="$router.push('/address')">
        <span class="menu-icon">📍</span>
        <span class="menu-text">收货地址</span>
        <span class="menu-arrow">›</span>
      </div>
    </div>

    <div class="menu-list" v-if="isLoggedIn">
      <div class="menu-item" @click="openInfoPanel">
        <span class="menu-icon">⚙️</span>
        <span class="menu-text">个人信息</span>
        <span class="menu-arrow">›</span>
      </div>
      <div class="menu-item" @click="handleLogout">
        <span class="menu-icon">🚪</span>
        <span class="menu-text" style="color:#ff6b81">退出登录</span>
        <span class="menu-arrow">›</span>
      </div>
    </div>

    <div class="overlay" v-if="showInfo" @click="showInfo = false">
      <div class="info-panel" @click.stop>
        <h3>个人信息</h3>

        <!-- 头像编辑区 -->
        <div class="avatar-edit-area">
          <div class="edit-avatar" @click="triggerAvatarUpload">
            <img v-if="form.avatar" :src="form.avatar" class="edit-avatar-img" />
            <span v-else class="edit-avatar-text">{{ (form.nickname || form.username || '?')[0] }}</span>
            <div class="edit-avatar-overlay">
              <span>更换头像</span>
            </div>
          </div>
          <p class="avatar-hint">点击更换头像</p>
        </div>

        <div class="form-group">
          <label>昵称</label>
          <input v-model="form.nickname" type="text" placeholder="请输入昵称" />
        </div>
        <div class="form-group">
          <label>手机号</label>
          <input v-model="form.phone" type="text" placeholder="请输入手机号" />
        </div>
        <div class="form-group">
          <label>邮箱</label>
          <input v-model="form.email" type="text" placeholder="请输入邮箱" />
        </div>
        <div class="form-group">
          <label>性别</label>
          <select v-model="form.gender">
            <option :value="0">未知</option>
            <option :value="1">男</option>
            <option :value="2">女</option>
          </select>
        </div>
        <button class="btn-save" @click="updateProfile">保存修改</button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapMutations } from 'vuex'
import { userApi, orderApi, messageApi } from '@/api'

export default {
  data() {
    return {
      showInfo: false,
      form: {},
      orderCounts: {}
    }
  },
  computed: {
    ...mapState(['user', 'cartCount', 'unreadMessageCount']),
    ...mapGetters(['isLoggedIn']),
    unreadCount() {
      return this.unreadMessageCount
    }
  },
  watch: {
    user: {
      immediate: true,
      handler(val) {
        if (val) {
          this.form = { ...val }
        }
      }
    }
  },
  mounted() {
    if (this.isLoggedIn) {
      this.loadOrderCounts()
    }
  },
  methods: {
    ...mapMutations(['setUser', 'logout']),
    async loadOrderCounts() {
      try {
        const data = await orderApi.list()
        if (data.code === 200 && data.data) {
          const list = data.data
          this.orderCounts = {
            pending: list.filter(o => o.status === 0).length,
            shipped: list.filter(o => o.status === 3).length,
            done: list.filter(o => o.status === 4).length,
            refund: list.filter(o => o.status === 5).length
          }
        }
      } catch (e) { /* ignore */ }
    },
    triggerAvatarUpload() {
      this.$refs.avatarInput.click()
    },
    onAvatarFileChange(e) {
      const file = e.target.files[0]
      if (!file) return
      // 限制文件大小 2MB
      if (file.size > 2 * 1024 * 1024) {
        alert('图片大小不能超过 2MB，请重新选择')
        e.target.value = ''
        return
      }
      const reader = new FileReader()
      reader.onload = (ev) => {
        const base64 = ev.target.result
        this.form.avatar = base64
        // 如果信息面板是关闭的（从头部直接改头像），自动保存
        if (!this.showInfo) {
          this.saveAvatarOnly(base64)
        }
      }
      reader.readAsDataURL(file)
      e.target.value = ''
    },
    async saveAvatarOnly(avatar) {
      try {
        const data = await userApi.updateProfile({ avatar })
        if (data.code === 200) {
          const infoData = await userApi.info()
          if (infoData.code === 200) {
            this.setUser(infoData.data)
          }
        }
      } catch (e) { /* ignore */ }
    },
    openInfoPanel() {
      this.form = { ...this.user }
      this.showInfo = true
    },
    async updateProfile() {
      const data = await userApi.updateProfile(this.form)
      if (data.code === 200) {
        const infoData = await userApi.info()
        if (infoData.code === 200) {
          this.setUser(infoData.data)
        }
        this.showInfo = false
        alert('保存成功')
      } else {
        alert(data.msg || '保存失败')
      }
    },
    handleLogout() {
      if (confirm('确定要退出登录吗？')) {
        this.logout()
        this.$router.push('/login')
      }
    }
  }
}
</script>

<style scoped>
.my-page {
  padding: 16px;
  padding-bottom: 76px;
}
.my-header {
  display: flex;
  align-items: center;
  gap: 14px;
  background: linear-gradient(135deg, #ff6b81, #ff8e9e);
  border-radius: 12px;
  padding: 24px 20px;
  color: white;
  margin-bottom: 16px;
  position: relative;
}
.avatar {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(255,255,255,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  border: 3px solid rgba(255,255,255,0.5);
  transition: border-color 0.2s;
}
.avatar:hover { border-color: rgba(255,255,255,0.9); }
.avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
.avatar-text {
  font-size: 22px;
  color: white;
}
.avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 50%;
  background: rgba(0,0,0,0.35);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}
.avatar:hover .avatar-overlay { opacity: 1; }
.camera-icon { font-size: 12px; }

.user-text { flex: 1; min-width: 0; }
.user-text h3 { margin-bottom: 4px; font-size: 18px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.user-text p { font-size: 13px; opacity: 0.85; }
.login-btn {
  background: white;
  color: #ff6b81;
  padding: 8px 18px;
  border-radius: 20px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  flex-shrink: 0;
}
.stat-row {
  display: flex;
  background: white;
  border-radius: 12px;
  padding: 16px 0;
  margin-bottom: 16px;
}
.stat-item {
  flex: 1;
  text-align: center;
  cursor: pointer;
}
.stat-item + .stat-item {
  border-left: 1px solid #f0f0f0;
}
.stat-num {
  display: block;
  font-size: 20px;
  font-weight: bold;
  color: #ff6b81;
  margin-bottom: 4px;
}
.stat-label {
  font-size: 12px;
  color: #999;
}
.menu-list {
  background: white;
  border-radius: 12px;
  margin-bottom: 16px;
  overflow: hidden;
}
.menu-item {
  display: flex;
  align-items: center;
  padding: 15px 18px;
  cursor: pointer;
  border-bottom: 1px solid #f5f5f5;
  transition: background 0.15s;
}
.menu-item:last-child { border-bottom: none; }
.menu-item:hover { background: #fff5f6; }
.menu-icon { font-size: 20px; margin-right: 14px; }
.menu-text { flex: 1; font-size: 15px; color: #333; }
.menu-badge {
  background: #ff6b81;
  color: white;
  font-size: 11px;
  min-width: 20px;
  height: 20px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 8px;
  padding: 0 6px;
}
.menu-arrow { font-size: 18px; color: #ccc; }

/* 弹窗 */
.overlay {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.4);
  z-index: 1001;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
}
.info-panel {
  background: white;
  border-radius: 12px;
  padding: 24px;
  width: 90%;
  max-width: 400px;
  max-height: 85vh;
  overflow-y: auto;
}
.info-panel h3 {
  color: #ff6b81;
  margin-bottom: 20px;
  text-align: center;
  font-size: 18px;
}

/* 头像编辑区 */
.avatar-edit-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 20px;
}
.edit-avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: #f0f0f0;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  border: 3px solid #ff6b81;
  transition: transform 0.2s;
}
.edit-avatar:hover { transform: scale(1.05); }
.edit-avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
}
.edit-avatar-text {
  font-size: 32px;
  font-weight: bold;
  color: #999;
}
.edit-avatar-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100%;
  background: rgba(0,0,0,0.45);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s;
  color: white;
  font-size: 13px;
}
.edit-avatar:hover .edit-avatar-overlay { opacity: 1; }
.avatar-hint {
  font-size: 12px;
  color: #bbb;
  margin-top: 8px;
}

.form-group { margin-bottom: 14px; }
.form-group label {
  display: block;
  margin-bottom: 6px;
  font-size: 14px;
  color: #666;
}
.form-group input, .form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  box-sizing: border-box;
}
.form-group input:focus, .form-group select:focus {
  border-color: #ff6b81;
  outline: none;
}
.btn-save {
  width: 100%;
  padding: 12px;
  background: linear-gradient(135deg, #ff6b81, #ff8e9e);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  margin-top: 6px;
  transition: opacity 0.2s;
}
.btn-save:hover { opacity: 0.9; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .my-page { padding: 10px 8px; padding-bottom: 76px; }
  .my-header { padding: 18px 14px; gap: 10px; }
  .avatar { width: 50px; height: 50px; }
  .avatar-text { font-size: 18px; }
  .user-text h3 { font-size: 16px; }
  .user-text p { font-size: 12px; }
  .login-btn { padding: 6px 14px; font-size: 12px; }

  .stat-row { padding: 12px 0; }
  .stat-num { font-size: 18px; }
  .stat-label { font-size: 11px; }

  .menu-list { border-radius: 10px; margin-bottom: 12px; }
  .menu-item { padding: 14px 14px; }
  .menu-icon { font-size: 18px; margin-right: 10px; }
  .menu-text { font-size: 14px; }

  .info-panel { padding: 20px 16px; width: 95%; }
}
</style>
