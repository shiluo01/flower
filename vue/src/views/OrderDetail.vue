<template>
  <div class="order-detail-page">
    <!-- 顶部标题栏 -->
    <div class="top-bar">
      <span class="back-btn" @click="$router.back()">← 返回</span>
      <h2>订单详情</h2>
      <span class="placeholder"></span>
    </div>

    <div v-if="orderInfo" class="main-content">
      <!-- 状态进度条 -->
      <div class="status-card" v-if="orderInfo.status !== 5">
        <div class="status-progress">
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" :style="{ width: progressPercent + '%' }"></div>
          </div>
          <div class="steps">
            <div class="step" :class="{ active: orderInfo.status >= 0, done: orderInfo.status > 0 }">
              <div class="step-dot"><span>✓</span></div>
              <span class="step-label">待付款</span>
              <span class="step-time" v-if="orderInfo.createTime">{{ shortTime(orderInfo.createTime) }}</span>
            </div>
            <div class="step" :class="{ active: orderInfo.status >= 1, done: orderInfo.status > 1 }">
              <div class="step-dot"><span>✓</span></div>
              <span class="step-label">待发货</span>
              <span class="step-time" v-if="orderInfo.payTime">{{ shortTime(orderInfo.payTime) }}</span>
            </div>
            <div class="step" :class="{ active: orderInfo.status >= 3, done: orderInfo.status > 3 }">
              <div class="step-dot"><span>✓</span></div>
              <span class="step-label">配送中</span>
              <span class="step-time" v-if="orderInfo.status >= 3">正在配送</span>
            </div>
            <div class="step" :class="{ active: orderInfo.status >= 4 }">
              <div class="step-dot"><span>✓</span></div>
              <span class="step-label">已完成</span>
              <span class="step-time" v-if="orderInfo.status === 4 && orderInfo.updateTime">{{ shortTime(orderInfo.updateTime) }}</span>
            </div>
          </div>
        </div>
        <div class="status-text" :class="'st-' + orderInfo.status">
          {{ statusText(orderInfo.status) }}
        </div>
      </div>

      <!-- 已取消状态 -->
      <div class="status-card cancelled" v-if="orderInfo.status === 5">
        <div class="cancelled-icon">✕</div>
        <div class="cancelled-text">订单已取消</div>
        <div class="cancelled-reason" v-if="orderInfo.cancelReason">取消原因：{{ orderInfo.cancelReason }}</div>
      </div>

      <!-- 收货信息 -->
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">📍</span>
          <span class="card-title">收货信息</span>
        </div>
        <div class="card-body">
          <div class="receiver-row">
            <span class="receiver-name">{{ orderInfo.receiverName }}</span>
            <span class="receiver-phone">{{ orderInfo.receiverPhone }}</span>
          </div>
          <p class="receiver-addr">{{ orderInfo.receiverAddress }}</p>
        </div>
      </div>

      <!-- 商品列表 -->
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">💐</span>
          <span class="card-title">商品列表</span>
          <span class="card-count">共{{ orderItems.length }}件</span>
        </div>
        <div class="card-body">
          <div class="product-item" v-for="item in orderItems" :key="item.productId">
            <img :src="item.productImage || '/images/default.jpg'" class="product-img" @error="handleImgError" />
            <div class="product-info">
              <span class="product-name">{{ item.productName }}</span>
              <span class="product-spec">¥{{ item.price }} × {{ item.count }}</span>
            </div>
            <span class="product-subtotal">¥{{ (item.price * item.count).toFixed(2) }}</span>
          </div>
        </div>
      </div>

      <!-- 费用明细 -->
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">💰</span>
          <span class="card-title">费用明细</span>
        </div>
        <div class="card-body">
          <div class="fee-row">
            <span>商品总额</span>
            <span>¥{{ orderInfo.totalAmount }}</span>
          </div>
          <div class="fee-row">
            <span>运费</span>
            <span>免运费</span>
          </div>
          <div class="fee-row" v-if="orderInfo.discountAmount && Number(orderInfo.discountAmount) > 0">
            <span>优惠金额</span>
            <span class="discount">-¥{{ orderInfo.discountAmount }}</span>
          </div>
          <div class="fee-row total">
            <span>实付金额</span>
            <span class="final-price">¥{{ orderInfo.payAmount }}</span>
          </div>
        </div>
      </div>

      <!-- 订单信息 -->
      <div class="info-card">
        <div class="card-header">
          <span class="card-icon">📋</span>
          <span class="card-title">订单信息</span>
        </div>
        <div class="card-body order-info-list">
          <div class="info-row"><span>订单编号</span><span class="order-no">{{ orderInfo.orderNo }}</span></div>
          <div class="info-row"><span>下单时间</span><span>{{ formatDate(orderInfo.createTime) }}</span></div>
          <div class="info-row" v-if="orderInfo.payTime"><span>支付时间</span><span>{{ formatDate(orderInfo.payTime) }}</span></div>
          <div class="info-row" v-if="orderInfo.payMethod"><span>支付方式</span><span>{{ payMethodText(orderInfo.payMethod) }}</span></div>
          <div class="info-row" v-if="orderInfo.remark"><span>订单备注</span><span class="remark-text">{{ orderInfo.remark }}</span></div>
        </div>
      </div>

      <!-- 配送信息 -->
      <div class="info-card" v-if="deliveryInfo">
        <div class="card-header">
          <span class="card-icon">🚚</span>
          <span class="card-title">配送信息</span>
        </div>
        <div class="card-body order-info-list">
          <div class="info-row"><span>配送方式</span><span>{{ deliveryInfo.method === 1 ? '快递配送' : '门店自提' }}</span></div>
          <div class="info-row" v-if="deliveryInfo.deliveryMan"><span>配送员</span><span>{{ deliveryInfo.deliveryMan }}</span></div>
          <div class="info-row" v-if="deliveryInfo.phone"><span>联系电话</span><span>{{ deliveryInfo.phone }}</span></div>
          <div class="info-row" v-if="deliveryInfo.estimatedTime"><span>预计送达</span><span class="est-time">{{ deliveryInfo.estimatedTime }}</span></div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="action-bar" v-if="orderInfo.status !== 5">
        <button v-if="orderInfo.status === 0" class="btn-cancel" @click="handleCancel">取消订单</button>
        <button v-if="orderInfo.status === 0" class="btn-pay" @click="handlePay">立即支付 ¥{{ orderInfo.payAmount }}</button>
        <button v-if="orderInfo.status === 3" class="btn-confirm" @click="handleConfirm">确认收货</button>
        <button v-if="orderInfo.status === 4" class="btn-review" @click="$router.push('/review?orderId=' + orderInfo.id)">去评价</button>
        <button v-if="orderInfo.status === 4" class="btn-rebuy" @click="$router.push('/product')">再次购买</button>
      </div>
      <div class="action-bar" v-if="orderInfo.status === 5">
        <button class="btn-rebuy" @click="$router.push('/product')" style="width:100%">重新选购</button>
      </div>
    </div>

    <div v-else class="loading">
      <div class="loading-spinner"></div>
      <p>加载中...</p>
    </div>
  </div>
</template>

<script>
import { orderApi, deliveryApi } from '@/api'
export default {
  data() {
    return { orderInfo: null, orderItems: [], deliveryInfo: null }
  },
  computed: {
    progressPercent() {
      if (!this.orderInfo) return 0
      const s = this.orderInfo.status
      if (s === 0) return 0
      if (s === 1 || s === 2) return 33
      if (s === 3) return 66
      if (s === 4) return 100
      return 0
    }
  },
  mounted() {
    this.loadDetail()
  },
  methods: {
    async loadDetail() {
      const id = this.$route.params.id
      const data = await orderApi.detail(id)
      if (data.code === 200) {
        this.orderInfo = data.data.order
        this.orderItems = data.data.items
      }
      const delData = await deliveryApi.getByOrder(id)
      if (delData.code === 200) this.deliveryInfo = delData.data
    },
    statusText(s) {
      const map = { 0: '待付款', 1: '待发货', 2: '备货中', 3: '配送中', 4: '已完成', 5: '已取消' }
      return map[s] || '未知'
    },
    payMethodText(m) {
      const map = { 1: '微信支付', 2: '支付宝', 3: '银行卡' }
      return map[m] || '在线支付'
    },
    formatDate(d) { return d ? new Date(d).toLocaleString() : '' },
    shortTime(d) {
      if (!d) return ''
      const date = new Date(d)
      return date.getMonth() + 1 + '-' + date.getDate() + ' ' + date.getHours().toString().padStart(2, '0') + ':' + date.getMinutes().toString().padStart(2, '0')
    },
    handleImgError(e) {
      e.target.src = '/images/default.jpg'
    },
    async handlePay() {
      const data = await orderApi.pay(this.orderInfo.id)
      if (data.code === 200) {
        alert('支付成功！')
        this.loadDetail()
      } else {
        alert(data.msg || '支付失败')
      }
    },
    async handleCancel() {
      if (!confirm('确定要取消该订单吗？')) return
      const data = await orderApi.cancel(this.orderInfo.id, '用户主动取消')
      if (data.code === 200) {
        alert('订单已取消')
        this.loadDetail()
      }
    },
    async handleConfirm() {
      if (!confirm('确认已收到商品吗？')) return
      const data = await orderApi.confirm(this.orderInfo.id)
      if (data.code === 200) {
        alert('确认收货成功！')
        this.loadDetail()
      }
    }
  }
}
</script>

<style scoped>
.order-detail-page {
  padding-bottom: 100px;
  max-width: 700px;
  margin: 0 auto;
  background: #f5f6fa;
  min-height: 100vh;
}

/* 顶部栏 */
.top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 20px;
  background: white;
  position: sticky;
  top: 0;
  z-index: 10;
}
.top-bar h2 { font-size: 17px; color: #333; margin: 0; }
.back-btn { color: #ff6b81; font-size: 14px; cursor: pointer; }
.placeholder { width: 50px; }

/* 主内容 */
.main-content { padding: 12px 16px; display: flex; flex-direction: column; gap: 12px; }

/* 状态卡片 */
.status-card {
  background: white;
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
}
.status-progress { margin-bottom: 12px; }
.progress-bar-bg {
  height: 4px;
  background: #eee;
  border-radius: 2px;
  margin: 0 18px 16px;
}
.progress-bar-fill {
  height: 100%;
  background: linear-gradient(90deg, #ff6b81, #ff8e9e);
  border-radius: 2px;
  transition: width 0.5s ease;
}
.steps {
  display: flex;
  justify-content: space-between;
}
.step {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: #ccc;
  position: relative;
}
.step.active { color: #ff6b81; }
.step.done { color: #ff6b81; }
.step-dot {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #eee;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  color: #ccc;
}
.step.active .step-dot { background: #ff6b81; color: white; }
.step.done .step-dot { background: #ff6b81; color: white; }
.step-label { font-size: 12px; font-weight: 500; }
.step-time { font-size: 10px; color: #bbb; }
.status-text {
  font-size: 15px;
  font-weight: bold;
  margin-top: 4px;
}
.st-0 { color: #ff6b81; }
.st-1, .st-2 { color: #ffa502; }
.st-3 { color: #2ed573; }
.st-4 { color: #2ed573; }

/* 已取消卡片 */
.status-card.cancelled {
  background: #f9f9f9;
  padding: 30px 20px;
}
.cancelled-icon {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #ddd;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  margin: 0 auto 10px;
}
.cancelled-text { font-size: 16px; color: #999; font-weight: 500; margin-bottom: 6px; }
.cancelled-reason { font-size: 13px; color: #bbb; }

/* 通用信息卡片 */
.info-card {
  background: white;
  border-radius: 12px;
  overflow: hidden;
}
.card-header {
  display: flex;
  align-items: center;
  padding: 14px 16px;
  border-bottom: 1px solid #f5f5f5;
}
.card-icon { font-size: 18px; margin-right: 8px; }
.card-title { font-size: 15px; font-weight: 600; color: #333; }
.card-count { margin-left: auto; font-size: 13px; color: #999; }
.card-body { padding: 14px 16px; }

/* 收货信息 */
.receiver-row { display: flex; gap: 16px; margin-bottom: 6px; }
.receiver-name { font-size: 15px; font-weight: 500; color: #333; }
.receiver-phone { font-size: 14px; color: #666; }
.receiver-addr { font-size: 13px; color: #888; line-height: 1.5; }

/* 商品列表 */
.product-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #f9f9f9;
}
.product-item:last-child { border-bottom: none; }
.product-img {
  width: 64px;
  height: 64px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
  background: #f5f5f5;
}
.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.product-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.product-spec { font-size: 12px; color: #999; }
.product-subtotal {
  font-size: 14px;
  font-weight: bold;
  color: #ff6b81;
  flex-shrink: 0;
}

/* 费用明细 */
.fee-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 14px;
  color: #666;
}
.fee-row.total {
  border-top: 1px solid #f0f0f0;
  margin-top: 6px;
  padding-top: 12px;
  font-size: 15px;
  color: #333;
}
.discount { color: #2ed573; }
.final-price { color: #ff6b81; font-size: 20px; font-weight: bold; }

/* 订单信息列表 */
.order-info-list .info-row {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  font-size: 13px;
}
.info-row span:first-child { color: #999; }
.info-row span:last-child { color: #333; text-align: right; max-width: 60%; word-break: break-all; }
.order-no { font-size: 12px; font-family: monospace; color: #ff6b81 !important; }
.remark-text { color: #ff6b81 !important; }
.est-time { color: #2ed573 !important; font-weight: 500; }

/* 操作按钮 */
.action-bar {
  display: flex;
  gap: 12px;
  padding: 0 16px;
  margin-top: 8px;
  flex-wrap: wrap;
}
.action-bar button {
  flex: 1;
  padding: 13px 0;
  border-radius: 24px;
  border: none;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  min-width: 0;
}
.btn-pay {
  flex: 2 !important;
  background: linear-gradient(135deg, #ff6b81, #ff8e9e);
  color: white;
  font-size: 16px !important;
}
.btn-confirm {
  flex: 2 !important;
  background: #2ed573;
  color: white;
  font-size: 16px !important;
}
.btn-cancel {
  background: #f5f5f5;
  color: #999;
}
.btn-review {
  background: #ff6b81;
  color: white;
}
.btn-rebuy {
  background: #f5f5f5;
  color: #666;
}

/* 加载 */
.loading { text-align: center; padding: 100px 20px; color: #999; }
.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid #f0f0f0;
  border-top-color: #ff6b81;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto 12px;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .top-bar { padding: 12px 14px; }
  .top-bar h2 { font-size: 15px; }
  .placeholder { width: 30px; }
  .main-content { padding: 10px 10px; gap: 10px; }

  .status-card { padding: 16px 10px; }
  .steps { gap: 0; }
  .step-dot { width: 24px; height: 24px; font-size: 10px; }
  .step-label { font-size: 10px; }
  .step-time { font-size: 9px; }

  .card-header { padding: 12px 14px; }
  .card-body { padding: 12px 14px; }

  .action-bar button { padding: 12px 0; font-size: 14px; }

  .order-no { font-size: 10px; word-break: break-all; }
  .info-row span:last-child { max-width: 55%; }
}
</style>
