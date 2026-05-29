<template>
  <div class="review-page">
    <h2>评价管理</h2>
    <div class="review-form" v-if="isLoggedIn">
      <h3>发表评价</h3>
      <div class="form-group">
        <label>订单ID</label>
        <input v-model="form.orderId" type="number" placeholder="请输入订单ID" />
      </div>
      <div class="form-group">
        <label>商品ID</label>
        <input v-model="form.productId" type="number" placeholder="请输入商品ID" />
      </div>
      <div class="form-group">
        <label>评分</label>
        <div class="star-rating">
          <span v-for="n in 5" :key="n" class="star" :class="{ active: n <= form.rating }" @click="form.rating = n">★</span>
        </div>
      </div>
      <div class="form-group">
        <label>评价内容</label>
        <textarea v-model="form.content" rows="3" placeholder="分享你的购买体验"></textarea>
      </div>
      <button class="btn-primary" @click="submitReview">提交评价</button>
    </div>
    <div class="review-list">
      <h3>评价列表</h3>
      <div class="review-item" v-for="item in reviewList" :key="item.id">
        <div class="review-header">
          <span class="reviewer">用户{{ item.userId }}</span>
          <span class="stars">{{ '★'.repeat(item.rating) }}{{ '☆'.repeat(5 - item.rating) }}</span>
          <span class="date">{{ formatDate(item.createTime) }}</span>
        </div>
        <p class="review-content">{{ item.content }}</p>
      </div>
      <div v-if="reviewList.length === 0" class="empty">暂无评价</div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { reviewApi } from '@/api'
export default {
  data() {
    return {
      form: { orderId: '', productId: '', content: '', rating: 5 },
      reviewList: []
    }
  },
  computed: { ...mapGetters(['isLoggedIn']) },
  mounted() {
    const orderId = this.$route.query.orderId
    if (orderId) this.form.orderId = orderId
    this.loadReviews()
  },
  methods: {
    async loadReviews() {
      const data = await reviewApi.list()
      if (data.code === 200) this.reviewList = data.data
    },
    async submitReview() {
      if (!this.form.content) { alert('请填写评价内容'); return }
      const data = await reviewApi.save({
        orderId: Number(this.form.orderId),
        productId: Number(this.form.productId),
        content: this.form.content,
        rating: this.form.rating
      })
      if (data.code === 200) {
        alert('评价成功')
        this.form = { orderId: '', productId: '', content: '', rating: 5 }
        this.loadReviews()
      }
    },
    formatDate(d) { return d ? new Date(d).toLocaleDateString() : '' }
  }
}
</script>

<style scoped>
.review-page { padding: 20px; max-width: 700px; margin: 0 auto; padding-bottom: 80px; }
h2 { color: #ff6b81; margin-bottom: 20px; }
h3 { margin-bottom: 12px; font-size: 16px; }
.review-form { background: white; padding: 20px; border-radius: 8px; margin-bottom: 24px; }
.form-group { margin-bottom: 12px; }
.form-group label { display: block; margin-bottom: 4px; font-size: 14px; color: #666; }
.form-group input, .form-group textarea {
  width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box;
}
.star-rating .star { font-size: 24px; color: #ddd; cursor: pointer; }
.star-rating .star.active { color: #ffa502; }
.btn-primary {
  padding: 10px 24px; background: #ff6b81; color: white; border: none;
  border-radius: 4px; cursor: pointer;
}
.review-item { background: white; padding: 16px; border-radius: 8px; margin-bottom: 10px; }
.review-header { display: flex; gap: 12px; align-items: center; margin-bottom: 8px; flex-wrap: wrap; }
.reviewer { font-weight: bold; }
.stars { color: #ffa502; }
.date { color: #999; font-size: 12px; }
.review-content { font-size: 14px; color: #333; }
.empty { text-align: center; color: #999; padding: 40px; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .review-page { padding: 12px 8px; }
  h2 { font-size: 18px; }
  .review-form { padding: 16px; }
  .form-group label { font-size: 13px; }
  .btn-primary { width: 100%; padding: 12px; font-size: 15px; }
  .review-header { gap: 8px; }
  .date { width: 100%; }
}
</style>
