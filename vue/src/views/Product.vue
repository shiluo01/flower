<template>
  <div class="product-page">
    <h2>精选花束</h2>
    <div class="filter-bar">
      <div class="category-tabs">
        <button :class="{ active: !currentCategory }" @click="currentCategory = null">全部</button>
        <button
          v-for="cat in categories"
          :key="cat.id"
          :class="{ active: currentCategory === cat.id }"
          @click="currentCategory = cat.id"
        >{{ cat.name }}</button>
      </div>
      <div class="sort-btns">
        <button :class="{ active: sortBy === 'default' }" @click="sortBy = 'default'">默认</button>
        <button :class="{ active: sortBy === 'sales' }" @click="sortBy = 'sales'">销量</button>
        <button :class="{ active: sortBy === 'price' }" @click="sortBy = 'price'">价格</button>
      </div>
    </div>
    <div class="product-grid">
      <div class="product-card" v-for="item in sortedList" :key="item.id" @click="goDetail(item.id)">
        <div class="product-img">
          <img :src="getProductImg(item)" :alt="item.name" />
        </div>
        <h3>{{ item.name }}</h3>
        <p class="price">¥{{ item.price }}</p>
        <p class="sales">已售 {{ item.sales || 0 }}</p>
        <button class="btn-cart" @click.stop="addToCart(item)">加入购物车</button>
      </div>
    </div>
    <div v-if="productList.length === 0" class="empty">暂无商品</div>
  </div>
</template>

<script>
import { mapState, mapActions } from 'vuex'
import { productApi, cartApi } from '@/api'
export default {
  data() {
    return {
      productList: [],
      currentCategory: null,
      sortBy: 'default'
    }
  },
  computed: {
    ...mapState(['categories']),
    sortedList() {
      let list = [...this.productList]
      if (this.sortBy === 'sales') list.sort((a, b) => (b.sales || 0) - (a.sales || 0))
      if (this.sortBy === 'price') list.sort((a, b) => a.price - b.price)
      return list
    }
  },
  watch: {
    currentCategory() { this.loadProducts() }
  },
  mounted() {
    this.fetchCategories()
    // 支持从专题页跳转时预设分类筛选（如 ?categoryId=4）
    const queryId = this.$route.query.categoryId
    if (queryId) {
      this.currentCategory = Number(queryId)
    }
    this.loadProducts()
  },
  methods: {
    ...mapActions(['fetchCartCount', 'fetchCategories']),
    async loadProducts() {
      const data = await productApi.list(this.currentCategory)
      if (data.code === 200) this.productList = data.data
    },
    getProductImg(item) {
      if (item.image) return item.image
      return `/images/${item.id}.jpg`
    },
    goDetail(id) {
      this.$router.push(`/product/${id}`)
    },
    async addToCart(item) {
      const data = await cartApi.add(item.id, 1)
      if (data.code === 200) {
        this.fetchCartCount()
        alert('已加入购物车')
      } else if (data.code === 401) {
        alert('请先登录')
        this.$router.push('/login')
      } else {
        alert(data.msg)
      }
    }
  }
}
</script>

<style scoped>
.product-page { padding: 20px; padding-bottom: 80px; }
h2 { color: #ff6b81; margin-bottom: 16px; }
.filter-bar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px; }
.category-tabs, .sort-btns { display: flex; gap: 8px; flex-wrap: wrap; }
.category-tabs button, .sort-btns button {
  padding: 6px 14px; border: 1px solid #ddd; border-radius: 4px;
  background: white; cursor: pointer; font-size: 13px; white-space: nowrap;
}
.category-tabs button.active, .sort-btns button.active {
  background: #ff6b81; color: white; border-color: #ff6b81;
}
.product-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
.product-card {
  background: white; border-radius: 8px; padding: 16px; text-align: center;
  cursor: pointer; transition: box-shadow 0.2s;
}
.product-card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
.product-img {
  width: 100%; height: 180px; background: #f5f5f5; border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  margin-bottom: 10px; overflow: hidden;
}
.product-img img {
  width: 100%; height: 100%; object-fit: cover;
}
h3 { font-size: 15px; margin-bottom: 6px; }
.price { color: #ff6b81; font-weight: bold; font-size: 18px; }
.sales { color: #999; font-size: 12px; margin: 4px 0 10px; }
.btn-cart {
  padding: 6px 16px; background: #ff6b81; color: white; border: none;
  border-radius: 4px; cursor: pointer; font-size: 13px;
}
.btn-cart:hover { background: #ff4757; }
.empty { text-align: center; color: #999; padding: 60px; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .product-page { padding: 12px 8px; }
  h2 { font-size: 18px; margin-bottom: 12px; }
  .filter-bar { gap: 8px; }

  /* 分类标签横向滚动 */
  .category-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    width: 100%;
    padding-bottom: 4px;
  }
  .category-tabs button { flex-shrink: 0; font-size: 12px; padding: 5px 12px; }
  .sort-btns button { font-size: 12px; padding: 5px 12px; }

  /* 商品 2 列 */
  .product-grid { grid-template-columns: repeat(2, 1fr); gap: 10px; }
  .product-card { padding: 10px; }
  .product-img { height: 140px; }
  h3 { font-size: 13px; }
  .price { font-size: 15px; }
  .btn-cart { padding: 8px 14px; font-size: 12px; width: 100%; }
}
</style>
