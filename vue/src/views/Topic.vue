<template>
  <div class="topic-page">
    <!-- 专题列表 -->
    <template v-if="!topicId">
      <h2>💌 专题活动</h2>
      <div class="topic-list">
        <div class="topic-card" v-for="item in topicList" :key="item.id" @click="goTopicDetail(item.id)">
          <div class="topic-banner" v-if="item.cover">
            <img :src="item.cover" :alt="item.title" />
          </div>
          <div class="topic-banner" v-else>{{ item.title[0] }}</div>
          <div class="topic-info">
            <h3>{{ item.title }}</h3>
            <p>{{ item.intro }}</p>
            <span class="topic-date" v-if="item.startDate">
              {{ formatDate(item.startDate) }} - {{ formatDate(item.endDate) }}
            </span>
          </div>
        </div>
      </div>
      <div v-if="topicList.length === 0" class="empty">暂无专题活动</div>
    </template>

    <!-- 专题详情 -->
    <template v-else>
      <div class="detail-header">
        <button class="back-btn" @click="goBack">← 返回</button>
        <h2>{{ currentTopic.title }}</h2>
        <p class="detail-intro">{{ currentTopic.intro }}</p>
      </div>
      <div class="product-grid">
        <div class="product-card" v-for="item in productList" :key="item.id" @click="goProduct(item.id)">
          <div class="product-img">
            <img :src="item.image" :alt="item.name" />
          </div>
          <h3>{{ item.name }}</h3>
          <p class="product-price">¥{{ item.price }}</p>
        </div>
      </div>
      <div v-if="productList.length === 0" class="empty">暂无商品</div>
    </template>
  </div>
</template>

<script>
import { topicApi } from '@/api'
export default {
  data() {
    return {
      topicList: [],
      currentTopic: {},
      productList: []
    }
  },
  computed: {
    topicId() {
      return this.$route.params.id
    }
  },
  watch: {
    topicId: {
      immediate: true,
      handler(val) {
        if (val) {
          this.loadTopicDetail(val)
        } else {
          this.loadTopics()
        }
      }
    }
  },
  methods: {
    async loadTopics() {
      const data = await topicApi.list()
      if (data.code === 200) this.topicList = data.data
    },
    async loadTopicDetail(id) {
      const [detailRes, productsRes] = await Promise.all([
        topicApi.detail(id),
        topicApi.products(id)
      ])
      if (detailRes.code === 200) this.currentTopic = detailRes.data
      if (productsRes.code === 200) this.productList = productsRes.data
    },
    goTopicDetail(id) {
      const nid = Number(id)
      // 520专题 & 毕业季 → 直接跳转商品页
      if (nid === 1 || nid === 2) {
        this.$router.push('/product')
      } else if (nid === 3) {
        // 开业大吉 → 跳转花篮商品页
        this.$router.push('/product?categoryId=4')
      } else {
        this.$router.push(`/topic/${id}`)
      }
    },
    goProduct(id) {
      this.$router.push(`/product/${id}`)
    },
    goBack() {
      this.$router.push('/topic')
    },
    formatDate(d) {
      if (!d) return ''
      return new Date(d).toLocaleDateString()
    }
  }
}
</script>

<style scoped>
.topic-page { padding: 20px; padding-bottom: 80px; }
h2 { color: #ff6b81; margin-bottom: 20px; }
.topic-list { display: flex; flex-direction: column; gap: 16px; }
.topic-card {
  background: white; border-radius: 8px; overflow: hidden; cursor: pointer;
  display: flex; transition: box-shadow 0.2s;
}
.topic-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.topic-banner {
  width: 200px; min-height: 140px; background: linear-gradient(135deg, #ff6b81, #ff4757);
  display: flex; align-items: center; justify-content: center;
  color: white; font-size: 48px; overflow: hidden;
}
.topic-banner img {
  width: 100%; height: 100%; object-fit: cover;
}
.topic-info { padding: 20px; flex: 1; }
.topic-info h3 { margin-bottom: 8px; color: #333; }
.topic-info p { color: #666; font-size: 14px; margin-bottom: 8px; }
.topic-date { color: #999; font-size: 12px; }
.empty { text-align: center; color: #999; padding: 60px; }

/* 详情页 */
.detail-header { margin-bottom: 20px; }
.back-btn {
  background: none; border: 1px solid #ddd; border-radius: 6px;
  padding: 6px 14px; cursor: pointer; color: #666; font-size: 14px;
  margin-bottom: 12px;
}
.back-btn:hover { background: #f5f5f5; }
.detail-intro { color: #888; font-size: 14px; margin-top: 6px; }

.product-grid {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px;
}
.product-card {
  background: white; border-radius: 10px; overflow: hidden; cursor: pointer;
  transition: transform 0.2s, box-shadow 0.2s;
  border: 1px solid #f0f0f0;
}
.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 18px rgba(0,0,0,0.1);
}
.product-img {
  width: 100%; height: 200px; background: #f5f5f5;
  display: flex; align-items: center; justify-content: center; overflow: hidden;
}
.product-img img {
  width: 100%; height: 100%; object-fit: cover;
}
.product-card h3 {
  padding: 10px 12px 0; font-size: 15px; color: #333; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
}
.product-price {
  padding: 4px 12px 12px; color: #ff6b81; font-size: 16px; font-weight: bold;
}

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .topic-page { padding: 12px 8px; }
  h2 { font-size: 18px; margin-bottom: 14px; }
  .topic-card { flex-direction: column; }
  .topic-banner { width: 100%; min-height: 120px; height: 160px; }
  .topic-info { padding: 14px; }
  .topic-info h3 { font-size: 16px; }
  .topic-info p { font-size: 13px; }

  .detail-header h2 { font-size: 16px; }
  .product-grid { gap: 10px; }
  .product-img { height: 150px; }
  .product-card h3 { font-size: 13px; padding: 8px 10px 0; }
  .product-price { font-size: 14px; padding: 4px 10px 10px; }
}
</style>
