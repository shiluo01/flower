<template>
  <div class="order-page">
    <div class="page-header">
      <h2>我的订单</h2>
      <button class="btn-refresh" @click="loadOrders" :disabled="loading">
        <span :class="{ spinning: loading }">🔄</span> 刷新
      </button>
    </div>

    <!-- 状态标签 -->
    <div class="status-tabs">
      <button :class="{ active: currentStatus === null }" @click="currentStatus = null">
        全部<span class="badge" v-if="counts.all > 0">{{ counts.all }}</span>
      </button>
      <button :class="{ active: currentStatus === 0 }" @click="currentStatus = 0">
        待付款<span class="badge" v-if="counts.pending > 0">{{ counts.pending }}</span>
      </button>
      <button :class="{ active: currentStatus === 1 }" @click="currentStatus = 1">
        待发货<span class="badge" v-if="counts.shipping > 0">{{ counts.shipping }}</span>
      </button>
      <button :class="{ active: currentStatus === 3 }" @click="currentStatus = 3">
        待收货<span class="badge" v-if="counts.receiving > 0">{{ counts.receiving }}</span>
      </button>
      <button :class="{ active: currentStatus === 4 }" @click="currentStatus = 4">
        已完成<span class="badge" v-if="counts.done > 0">{{ counts.done }}</span>
      </button>
      <button :class="{ active: currentStatus === 5 }" @click="currentStatus = 5">
        已取消
      </button>
    </div>

    <!-- 加载中 -->
    <div v-if="loading" class="loading-state">
      <span class="spinner"></span>
      <p>加载订单中...</p>
    </div>

    <!-- 订单列表 -->
    <div v-else class="order-list">
      <div class="order-card" v-for="order in filteredOrders" :key="order.id">
        <!-- 订单头部 -->
        <div class="order-header">
          <div class="order-header-left">
            <span class="order-shop">🌺 花花星球</span>
          </div>
          <span class="order-status" :class="'status-' + order.status">{{ statusText(order.status) }}</span>
        </div>

        <!-- 订单商品 -->
        <div class="order-items" @click="goDetail(order.id)">
          <div class="order-item" v-for="(item, idx) in (order.items || []).slice(0, 3)" :key="idx">
            <div class="oi-img">
              <img v-if="item.productImage" :src="item.productImage" :alt="item.productName" />
              <span v-else class="oi-placeholder">{{ item.itemType === 'custom' ? '🎨' : (item.productName || '?')[0] }}</span>
            </div>
            <span class="oi-name">{{ item.productName }}</span>
            <span class="oi-count">×{{ item.count }}</span>
            <span class="oi-price">¥{{ Number(item.price || item.totalPrice).toFixed(2) }}</span>
          </div>
          <div v-if="order.items && order.items.length > 3" class="order-more">
            共 {{ order.items.length }} 件商品
          </div>
          <div v-if="!order.items || order.items.length === 0" class="order-item-empty">
            暂未加载商品信息
          </div>
        </div>

        <!-- 订单底部 -->
        <div class="order-footer">
          <div class="order-footer-info">
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span class="order-time">{{ formatDate(order.createTime) }}</span>
          </div>
          <div class="order-total">
            共 {{ getItemCount(order) }} 件 · 合计：<strong class="price">¥{{ order.payAmount || order.totalAmount }}</strong>
          </div>
        </div>

        <!-- 操作按钮 -->
        <div class="order-actions">
          <button v-if="order.status === 0" @click="cancelOrder(order.id)">取消订单</button>
          <button v-if="order.status === 0" class="btn-pay" @click="payOrder(order.id)">立即支付</button>
          <button v-if="order.status === 3" class="btn-confirm" @click="confirmReceive(order.id)">确认收货</button>
          <button v-if="order.status === 3" @click="goDetail(order.id)">查看物流</button>
          <button v-if="order.status === 4 && !order.reviewed" @click="$router.push('/review?orderId=' + order.id)">去评价</button>
          <button v-if="order.status === 4" @click="$router.push('/product')">再次购买</button>
          <button v-if="order.status === 5" @click="$router.push('/product')">重新选购</button>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="filteredOrders.length === 0 && !loading" class="empty">
        <div class="empty-icon">{{ currentStatus === null ? '📦' : '🔍' }}</div>
        <p v-if="currentStatus === null">还没有订单哦~</p>
        <p v-else>暂无{{ statusText(currentStatus) }}订单</p>
        <router-link to="/product" class="btn-go">去逛逛</router-link>
      </div>
    </div>
  </div>
</template>

<script>
import { orderApi } from '@/api'
export default {
  data() {
    return {
      orderList: [],
      currentStatus: null,
      loading: false
    }
  },
  computed: {
    filteredOrders() {
      if (this.currentStatus === null) return this.orderList
      return this.orderList.filter(o => o.status === this.currentStatus)
    },
    counts() {
      const all = this.orderList.length
      const pending = this.orderList.filter(o => o.status === 0).length
      const shipping = this.orderList.filter(o => o.status === 1).length
      const receiving = this.orderList.filter(o => o.status === 3).length
      const done = this.orderList.filter(o => o.status === 4).length
      return { all, pending, shipping, receiving, done }
    }
  },
  mounted() {
    this.loadOrders()
  },
  methods: {
    async loadOrders() {
      this.loading = true
      try {
        const data = await orderApi.list()
        if (data.code === 200) this.orderList = data.data
      } finally {
        this.loading = false
      }
    },
    statusText(s) {
      const map = { 0: '待付款', 1: '待发货', 2: '备货中', 3: '配送中', 4: '已完成', 5: '已取消' }
      return map[s] || '未知'
    },
    getItemCount(order) {
      return (order.items || []).reduce((s, i) => s + (i.count || 1), 0)
    },
    formatDate(d) {
      if (!d) return ''
      const date = new Date(d)
      const y = date.getFullYear()
      const m = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const h = String(date.getHours()).padStart(2, '0')
      const min = String(date.getMinutes()).padStart(2, '0')
      return `${y}-${m}-${day} ${h}:${min}`
    },
    goDetail(id) { this.$router.push(`/order/${id}`) },
    async payOrder(id) {
      const data = await orderApi.pay(id)
      if (data.code === 200) {
        alert('支付成功')
        this.loadOrders()
      } else { alert(data.msg) }
    },
    async cancelOrder(id) {
      if (!confirm('确认取消该订单？')) return
      const data = await orderApi.cancel(id, '用户取消')
      if (data.code === 200) {
        alert('订单已取消')
        this.loadOrders()
      } else { alert(data.msg) }
    },
    async confirmReceive(id) {
      if (!confirm('确认已收到商品？')) return
      const data = await orderApi.confirm(id)
      if (data.code === 200) {
        alert('确认收货成功')
        this.loadOrders()
      } else { alert(data.msg) }
    }
  }
}
</script>

<style scoped>
.order-page { padding: 20px; max-width: 800px; margin: 0 auto; padding-bottom: 80px; }

/* 页面头部 */
.page-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
h2 { color: #ff6b81; margin: 0; }
.btn-refresh {
  display: flex; align-items: center; gap: 4px;
  padding: 6px 14px; border: 1px solid #ddd; border-radius: 6px;
  background: white; cursor: pointer; font-size: 13px; color: #666;
}
.btn-refresh:hover { border-color: #ff6b81; color: #ff6b81; }
.btn-refresh:disabled { opacity: 0.5; cursor: not-allowed; }
.spinning { display: inline-block; animation: spin 1s linear infinite; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

/* 加载状态 */
.loading-state { text-align: center; padding: 60px 20px; color: #999; }
.spinner {
  display: inline-block; width: 36px; height: 36px;
  border: 3px solid #f0f0f0; border-top-color: #ff6b81;
  border-radius: 50%; animation: spin 0.8s linear infinite; margin-bottom: 12px;
}

/* 状态标签 */
.status-tabs { display: flex; gap: 8px; margin-bottom: 20px; flex-wrap: wrap; }
.status-tabs button {
  position: relative;
  padding: 8px 16px; border: 1px solid #ddd; border-radius: 20px;
  background: white; cursor: pointer; white-space: nowrap; font-size: 13px;
  transition: all 0.2s;
}
.status-tabs button.active { background: #ff6b81; color: white; border-color: #ff6b81; }
.status-tabs button:hover:not(.active) { border-color: #ff9aa9; color: #ff6b81; }
.badge {
  display: inline-block; min-width: 18px; height: 18px; line-height: 18px;
  border-radius: 9px; background: rgba(255,107,129,0.2); color: #ff6b81;
  font-size: 11px; text-align: center; margin-left: 4px; padding: 0 5px;
}
.status-tabs button.active .badge { background: rgba(255,255,255,0.3); color: white; }

/* 订单卡片 */
.order-card {
  background: white; border-radius: 12px; margin-bottom: 14px;
  overflow: hidden; box-shadow: 0 1px 4px rgba(0,0,0,0.04);
  transition: box-shadow 0.2s;
}
.order-card:hover { box-shadow: 0 2px 12px rgba(0,0,0,0.08); }

/* 订单头部 */
.order-header {
  display: flex; justify-content: space-between; align-items: center;
  padding: 14px 16px; border-bottom: 1px solid #f8f8f8;
}
.order-header-left { display: flex; align-items: center; gap: 6px; }
.order-shop { font-size: 14px; font-weight: 600; color: #333; }
.order-status { font-size: 13px; font-weight: 600; padding: 3px 10px; border-radius: 12px; }
.status-0 { color: #ff6b81; background: #fff0f2; }
.status-1 { color: #ffa502; background: #fff8e8; }
.status-3 { color: #2ed573; background: #e8fdf1; }
.status-4 { color: #999; background: #f5f5f5; }
.status-5 { color: #bbb; background: #f5f5f5; }

/* 订单商品 */
.order-items { padding: 0 16px; cursor: pointer; }
.order-item {
  display: flex; align-items: center; gap: 10px; padding: 10px 0;
  border-bottom: 1px solid #fafafa;
}
.order-item:last-child { border-bottom: none; }
.oi-img {
  width: 52px; height: 52px; border-radius: 8px; background: #f5f5f5;
  flex-shrink: 0; overflow: hidden; display: flex; align-items: center; justify-content: center;
}
.oi-img img { width: 100%; height: 100%; object-fit: cover; }
.oi-placeholder { font-size: 22px; color: #ff6b81; font-weight: bold; }
.oi-name { flex: 1; font-size: 14px; color: #333; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.oi-count { font-size: 12px; color: #999; }
.oi-price { font-size: 14px; color: #333; font-weight: 500; min-width: 60px; text-align: right; }
.order-more {
  text-align: center; font-size: 12px; color: #999;
  padding: 8px 0; border-top: 1px solid #fafafa;
}
.order-item-empty { text-align: center; color: #ccc; font-size: 13px; padding: 20px 0; }

/* 订单底部 */
.order-footer {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px 16px; background: #fafafa;
}
.order-footer-info { display: flex; flex-direction: column; gap: 2px; }
.order-no { font-size: 12px; color: #999; }
.order-time { font-size: 12px; color: #bbb; }
.order-total { font-size: 14px; color: #333; }
.price { color: #ff6b81; font-size: 18px; }

/* 操作按钮 */
.order-actions {
  padding: 12px 16px; display: flex; gap: 10px; justify-content: flex-end;
  flex-wrap: wrap;
}
.order-actions button {
  padding: 8px 20px; border: 1px solid #ddd; border-radius: 20px;
  background: white; cursor: pointer; font-size: 13px; min-height: 38px;
  transition: all 0.2s;
}
.order-actions button:hover { border-color: #ff6b81; color: #ff6b81; }
.btn-pay { background: #ff6b81 !important; color: white !important; border-color: #ff6b81 !important; }
.btn-pay:hover { background: #ff4757 !important; border-color: #ff4757 !important; color: white !important; }
.btn-confirm { background: #2ed573 !important; color: white !important; border-color: #2ed573 !important; }
.btn-confirm:hover { background: #26b75d !important; border-color: #26b75d !important; color: white !important; }

/* 空状态 */
.empty { text-align: center; padding: 80px 20px; }
.empty-icon { font-size: 56px; margin-bottom: 16px; }
.empty p { color: #999; font-size: 15px; margin-bottom: 20px; }
.btn-go {
  display: inline-block; padding: 10px 32px; background: #ff6b81;
  color: white; text-decoration: none; border-radius: 24px; font-size: 14px;
}

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .order-page { padding: 12px 8px; }
  h2 { font-size: 18px; }

  .status-tabs {
    flex-wrap: nowrap; overflow-x: auto;
    -webkit-overflow-scrolling: touch; padding-bottom: 4px; gap: 6px;
  }
  .status-tabs button { flex-shrink: 0; font-size: 12px; padding: 6px 14px; }

  .order-header { padding: 12px; }
  .order-items { padding: 0 12px; }
  .order-item { padding: 8px 0; gap: 8px; }
  .oi-img { width: 44px; height: 44px; }
  .oi-name { font-size: 13px; }

  .order-footer { flex-direction: column; align-items: flex-start; gap: 8px; padding: 10px 12px; }
  .order-actions { padding: 10px 12px; gap: 8px; }
  .order-actions button { flex: 1; padding: 10px 12px; font-size: 12px; min-height: 40px; border-radius: 8px; }
}
</style>
