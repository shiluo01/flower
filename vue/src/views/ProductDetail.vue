<template>
  <div class="detail-page">
    <div v-if="product" class="detail-card">
      <div class="detail-top">
        <div class="detail-img">
          <img v-if="product.image" :src="product.image" :alt="product.name" />
          <span v-else>{{ product.name ? product.name[0] : '🌸' }}</span>
        </div>
        <div class="detail-info">
          <h2>{{ product.name }}</h2>
          <p class="detail-price">¥{{ product.price }}</p>
          <p class="detail-sales">已售 {{ product.sales || 0 }} 件</p>
          <p class="detail-stock" v-if="product.stock !== undefined">
            库存：{{ product.stock > 0 ? product.stock : '已售罄' }}
          </p>
          <button class="btn-add-cart" @click="addToCart" :disabled="product.stock === 0">
            🛒 加入购物车
          </button>
        </div>
      </div>
      <div class="detail-desc" v-if="product.description">
        <h3>商品描述</h3>
        <p>{{ product.description }}</p>
      </div>
      <div class="detail-desc" v-if="product.detail">
        <h3>花材详情</h3>
        <p>{{ product.detail }}</p>
      </div>
      <div class="review-section">
        <h3>用户评价 ({{ reviewList.length }})</h3>
        <div class="review-item" v-for="r in reviewList" :key="r.id">
          <div class="review-head">
            <span class="reviewer">用户{{ r.userId }}</span>
            <span class="stars">{{ '★'.repeat(r.rating) }}{{ '☆'.repeat(5 - r.rating) }}</span>
            <span class="date">{{ formatDate(r.createTime) }}</span>
          </div>
          <p class="review-text">{{ r.content }}</p>
        </div>
        <div v-if="reviewList.length === 0" class="no-review">暂无评价</div>
      </div>
    </div>
    <div v-else class="loading">加载中...</div>
    <button class="btn-back" @click="$router.back()">← 返回</button>
  </div>
</template>

<script>
import { productApi, cartApi, reviewApi } from '@/api'
import { mapActions } from 'vuex'

export default {
  data() {
    return { product: null, reviewList: [] }
  },
  mounted() {
    this.loadProduct()
    this.loadReviews()
  },
  methods: {
    ...mapActions(['fetchCartCount']),
    async loadProduct() {
      const id = this.$route.params.id
      const data = await productApi.detail(id)
      if (data.code === 200) this.product = data.data
    },
    async loadReviews() {
      const id = this.$route.params.id
      try {
        const data = await reviewApi.productReviews(id)
        if (data.code === 200) this.reviewList = data.data || []
      } catch (e) { /* ignore */ }
    },
    async addToCart() {
      const data = await cartApi.add(this.product.id, 1)
      if (data.code === 200) {
        this.fetchCartCount()
        alert('已加入购物车')
      } else if (data.code === 401) {
        alert('请先登录')
        this.$router.push('/login')
      } else {
        alert(data.msg)
      }
    },
    formatDate(d) { return d ? new Date(d).toLocaleDateString() : '' }
  }
}
</script>

<style scoped>
.detail-page { padding: 20px; max-width: 800px; margin: 0 auto; padding-bottom: 80px; }
.detail-card { background: white; border-radius: 12px; overflow: hidden; }
.detail-top { display: flex; gap: 24px; padding: 24px; }
.detail-img {
  width: 320px; height: 240px; background: linear-gradient(135deg, #ffe0e5, #ffd1d9);
  border-radius: 8px; display: flex; align-items: center; justify-content: center;
  font-size: 64px; flex-shrink: 0; overflow: hidden;
}
.detail-img img {
  width: 100%; height: 100%; object-fit: cover;
}
.detail-info { flex: 1; min-width: 0; }
.detail-info h2 { font-size: 22px; color: #333; margin-bottom: 12px; }
.detail-price { color: #ff6b81; font-size: 28px; font-weight: bold; margin-bottom: 8px; }
.detail-sales { color: #999; font-size: 13px; margin-bottom: 4px; }
.detail-stock { color: #666; font-size: 13px; margin-bottom: 16px; }
.btn-add-cart {
  padding: 12px 36px; background: #ff6b81; color: white; border: none;
  border-radius: 6px; font-size: 16px; cursor: pointer; margin-top: 8px;
}
.btn-add-cart:hover { background: #ff4757; }
.btn-add-cart:disabled { background: #ccc; cursor: not-allowed; }
.detail-desc { padding: 20px 24px; border-top: 1px solid #f5f5f5; }
.detail-desc h3 { font-size: 16px; color: #333; margin-bottom: 10px; }
.detail-desc p { font-size: 14px; color: #666; line-height: 1.8; }
.review-section { padding: 20px 24px; border-top: 1px solid #f5f5f5; }
.review-section h3 { font-size: 16px; color: #333; margin-bottom: 14px; }
.review-item { padding: 12px 0; border-bottom: 1px solid #f9f9f9; }
.review-head { display: flex; gap: 12px; align-items: center; margin-bottom: 6px; flex-wrap: wrap; }
.reviewer { font-weight: bold; font-size: 14px; }
.stars { color: #ffa502; font-size: 14px; }
.date { color: #999; font-size: 12px; margin-left: auto; }
.review-text { font-size: 14px; color: #333; }
.no-review { text-align: center; color: #999; padding: 20px; }
.btn-back {
  margin-top: 16px; padding: 10px 24px; background: white; border: 1px solid #ddd;
  border-radius: 6px; cursor: pointer; font-size: 14px;
}
.loading { text-align: center; padding: 80px; color: #999; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .detail-page { padding: 0 0 80px; }
  .detail-card { border-radius: 0; }
  .detail-top { flex-direction: column; gap: 16px; padding: 16px; }
  .detail-img { width: 100%; height: 260px; }
  .detail-info h2 { font-size: 19px; margin-bottom: 8px; }
  .detail-price { font-size: 24px; }
  .btn-add-cart {
    width: 100%;
    padding: 14px;
    font-size: 16px;
    margin-top: 12px;
  }
  .detail-desc { padding: 16px; }
  .review-section { padding: 16px; }
  .review-head { gap: 8px; }
  .date { margin-left: 0; width: 100%; }
  .btn-back { margin: 12px 12px 0; font-size: 13px; }
  .loading { padding: 60px; }
}
</style>
