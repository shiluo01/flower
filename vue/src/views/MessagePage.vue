<template>
  <div class="message-page">
    <div class="page-header">
      <h2>消息通知</h2>
      <button class="btn-read-all" @click="readAll">全部已读</button>
    </div>
    <div class="message-list">
      <div
        class="message-item"
        v-for="item in messageList"
        :key="item.id"
        :class="{ unread: item.isRead === 0 }"
        @click="readMessage(item)"
      >
        <div class="msg-icon">{{ typeIcon(item.type) }}</div>
        <div class="msg-content">
          <h4>{{ item.title }}</h4>
          <p>{{ item.content }}</p>
          <span class="msg-time">{{ formatDate(item.createTime) }}</span>
        </div>
      </div>
      <div v-if="messageList.length === 0" class="empty">暂无消息</div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { messageApi } from '@/api'
export default {
  data() { return { messageList: [] } },
  mounted() { this.loadMessages() },
  methods: {
    ...mapActions(['fetchUnreadCount']),
    async loadMessages() {
      const data = await messageApi.list()
      if (data.code === 200) this.messageList = data.data
    },
    async readMessage(item) {
      if (item.isRead === 0) {
        await messageApi.read(item.id)
        item.isRead = 1
        this.fetchUnreadCount()
      }
    },
    async readAll() {
      const data = await messageApi.readAll()
      if (data.code === 200) {
        this.messageList.forEach(m => m.isRead = 1)
        this.fetchUnreadCount()
      }
    },
    typeIcon(type) {
      const icons = { system: '🔔', order: '📦', promotion: '🎉' }
      return icons[type] || '🔔'
    },
    formatDate(d) { return d ? new Date(d).toLocaleString() : '' }
  }
}
</script>

<style scoped>
.message-page { padding: 20px; max-width: 700px; margin: 0 auto; padding-bottom: 80px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px; }
h2 { color: #ff6b81; }
.btn-read-all {
  padding: 6px 14px; border: 1px solid #ddd; border-radius: 4px;
  background: white; cursor: pointer; font-size: 13px;
}
.message-item {
  display: flex; gap: 12px; background: white; padding: 16px;
  border-radius: 8px; margin-bottom: 8px; cursor: pointer;
}
.message-item.unread { border-left: 3px solid #ff6b81; }
.msg-icon { font-size: 28px; flex-shrink: 0; }
.msg-content { flex: 1; min-width: 0; }
.msg-content h4 { margin-bottom: 4px; font-size: 15px; }
.msg-content p { font-size: 14px; color: #666; margin-bottom: 4px; }
.msg-time { font-size: 12px; color: #999; }
.empty { text-align: center; color: #999; padding: 60px; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .message-page { padding: 12px 8px; }
  h2 { font-size: 18px; }
  .message-item { padding: 12px; gap: 10px; }
  .msg-icon { font-size: 24px; }
  .msg-content h4 { font-size: 14px; }
  .msg-content p { font-size: 13px; }
}
</style>
