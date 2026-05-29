<template>
  <div class="custom-page">
    <h2>🎨 花束定制</h2>
    <p class="subtitle">选择素材，打造专属花束</p>
    <div class="custom-layout">
      <div class="material-panel">
        <div class="type-tabs">
          <button :class="{ active: currentType === 'fresh_flower' }" @click="switchType('fresh_flower')">💐 鲜花</button>
          <button :class="{ active: currentType === 'foliage' }" @click="switchType('foliage')">🌿 配叶</button>
          <button :class="{ active: currentType === 'ribbon' }" @click="switchType('ribbon')">🎀 丝带</button>
          <button :class="{ active: currentType === 'wrapper' }" @click="switchType('wrapper')">🎁 包装</button>
          <button :class="{ active: currentType === 'accessory' }" @click="switchType('accessory')">✨ 配件</button>
        </div>
        <!-- 鲜花子分类 -->
        <div class="sub-type-tabs" v-if="currentType === 'fresh_flower'">
          <button
            v-for="sub in flowerSubCategories"
            :key="sub"
            :class="{ active: currentFlowerSub === sub }"
            @click="currentFlowerSub = sub"
          >{{ sub }}</button>
        </div>
        <!-- 丝带子分类 -->
        <div class="sub-type-tabs" v-if="currentType === 'ribbon'">
          <button
            v-for="sub in ribbonSubCategories"
            :key="sub"
            :class="{ active: currentRibbonSub === sub }"
            @click="currentRibbonSub = sub"
          >{{ sub }}</button>
        </div>
        <!-- 包装纸子分类 -->
        <div class="sub-type-tabs" v-if="currentType === 'wrapper'">
          <button
            v-for="sub in wrapperSubCategories"
            :key="sub"
            :class="{ active: currentWrapperSub === sub }"
            @click="currentWrapperSub = sub"
          >{{ sub }}</button>
        </div>
        <div class="material-grid">
          <div
            class="material-item"
            v-for="item in filteredMaterials"
            :key="item.id"
            :class="{ selected: isSelected(item.id) }"
            @click="showDetail(item)"
          >
            <div class="material-img">
              <img v-if="item.image" :src="item.image" :alt="item.name" />
              <span v-else>{{ item.name[0] }}</span>
            </div>
            <p class="material-name">{{ item.name }}</p>
            <p class="material-price">¥{{ item.price }}</p>
          </div>
        </div>
      </div>
      <div class="preview-panel">
        <h3>实时预览</h3>
        <div class="preview-box">
          <div class="preview-items" v-if="selectedMaterials.length > 0">
            <div class="preview-item" v-for="item in selectedMaterials" :key="item.id">
              <span>{{ item.name }}</span>
              <span class="price">¥{{ item.price }}</span>
              <button class="remove-btn" @click="removeSelect(item.id)">×</button>
            </div>
          </div>
          <div v-else class="preview-empty">请从左侧选择素材</div>
        </div>
        <div class="price-summary">
          <p>素材费用：<strong>¥{{ totalPrice }}</strong></p>
          <p>手工费：<strong>¥{{ serviceFee }}</strong></p>
          <p class="total">合计：<strong>¥{{ totalPrice + serviceFee }}</strong></p>
        </div>
        <div class="scheme-name">
          <input v-model="schemeName" placeholder="为你的定制方案命名" />
        </div>
        <div class="action-btns">
          <button class="btn-primary" @click="saveScheme">保存方案</button>
          <button class="btn-secondary" @click="addToCartFromCustom">加入购物车</button>
        </div>
        <div class="saved-schemes" v-if="savedSchemes.length > 0">
          <h4>已保存方案</h4>
          <div class="scheme-item" v-for="s in savedSchemes" :key="s.id">
            <span>{{ s.name }}</span>
            <span class="scheme-price">¥{{ s.totalPrice }}</span>
            <button @click="loadScheme(s)">加载</button>
            <button @click="deleteScheme(s.id)">删除</button>
          </div>
        </div>
      </div>
    </div>
    <!-- 材料详情弹窗 -->
    <div class="detail-overlay" v-if="detailItem" @click.self="closeDetail">
      <div class="detail-card">
        <button class="detail-close" @click="closeDetail">✕</button>
        <div class="detail-img">
          <img v-if="detailItem.image" :src="detailItem.image" :alt="detailItem.name" />
          <span v-else class="detail-placeholder">{{ detailItem.name[0] }}</span>
        </div>
        <h3 class="detail-name">{{ detailItem.name }}</h3>
        <p class="detail-category">{{ typeLabel(detailItem.type) }}{{ detailItem.subCategory ? ' · ' + detailItem.subCategory : '' }}</p>
        <p class="detail-price">¥{{ detailItem.price }} / 枝</p>
        <p class="detail-desc">{{ detailItem.description || '优质花材，精心挑选，为您打造专属花束' }}</p>
        <button class="detail-select-btn" :class="{ selected: isSelected(detailItem.id) }" @click="toggleAndClose(detailItem)">
          {{ isSelected(detailItem.id) ? '✓ 已选择（点击取消）' : '+ 选择此材料' }}
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'
import { customApi, cartApi } from '@/api'
export default {
  data() {
    return {
      materials: [],
      currentType: 'fresh_flower',
      currentFlowerSub: '玫瑰',
      currentRibbonSub: '丝绸丝带',
      currentWrapperSub: '雪梨纸',
      selectedMaterials: [],
      schemeName: '',
      savedSchemes: [],
      serviceFee: 20,
      detailItem: null
    }
  },
  computed: {
    ...mapGetters(['userId', 'isLoggedIn']),
    flowerSubCategories() {
      const subs = new Set()
      this.materials.filter(m => m.type === 'fresh_flower' && m.subCategory).forEach(m => subs.add(m.subCategory))
      return ['玫瑰','康乃馨','百合','郁金香','向日葵','满天星','洋桔梗','雏菊','绣球','勿忘我'].filter(s => subs.has(s))
    },
    ribbonSubCategories() {
      const subs = new Set()
      this.materials.filter(m => m.type === 'ribbon' && m.subCategory).forEach(m => subs.add(m.subCategory))
      return ['丝绸丝带','透明丝带'].filter(s => subs.has(s))
    },
    wrapperSubCategories() {
      const subs = new Set()
      this.materials.filter(m => m.type === 'wrapper' && m.subCategory).forEach(m => subs.add(m.subCategory))
      return ['雪梨纸','花瓣纸','报纸'].filter(s => subs.has(s))
    },
    filteredMaterials() {
      let list = this.materials.filter(m => m.type === this.currentType)
      if (this.currentType === 'fresh_flower' && this.currentFlowerSub) {
        list = list.filter(m => m.subCategory === this.currentFlowerSub)
      }
      if (this.currentType === 'ribbon' && this.currentRibbonSub) {
        list = list.filter(m => m.subCategory === this.currentRibbonSub)
      }
      if (this.currentType === 'wrapper' && this.currentWrapperSub) {
        list = list.filter(m => m.subCategory === this.currentWrapperSub)
      }
      return list
    },
    totalPrice() {
      return this.selectedMaterials.reduce((sum, m) => sum + Number(m.price), 0)
    }
  },
  mounted() {
    this.loadMaterials()
    if (this.isLoggedIn) this.loadSchemes()
  },
  methods: {
    ...mapActions(['fetchCartCount']),
    async loadMaterials() {
      const data = await customApi.materialList()
      if (data.code === 200) this.materials = data.data
    },
    async loadSchemes() {
      const data = await customApi.schemeList()
      if (data.code === 200) this.savedSchemes = data.data
    },
    isSelected(id) {
      return this.selectedMaterials.some(m => m.id === id)
    },
    switchType(type) {
      this.currentType = type
      if (type === 'fresh_flower') {
        this.currentFlowerSub = this.flowerSubCategories[0] || '玫瑰'
      }
      if (type === 'ribbon') {
        this.currentRibbonSub = this.ribbonSubCategories[0] || '丝绸丝带'
      }
      if (type === 'wrapper') {
        this.currentWrapperSub = this.wrapperSubCategories[0] || '雪梨纸'
      }
    },
    showDetail(item) {
      this.detailItem = item
    },
    closeDetail() {
      this.detailItem = null
    },
    toggleAndClose(item) {
      const idx = this.selectedMaterials.findIndex(m => m.id === item.id)
      if (idx >= 0) {
        this.selectedMaterials.splice(idx, 1)
      } else {
        this.selectedMaterials.push({ ...item })
      }
      this.detailItem = null
    },
    toggleSelect(item) {
      const idx = this.selectedMaterials.findIndex(m => m.id === item.id)
      if (idx >= 0) {
        this.selectedMaterials.splice(idx, 1)
      } else {
        this.selectedMaterials.push({ ...item })
      }
    },
    removeSelect(id) {
      this.selectedMaterials = this.selectedMaterials.filter(m => m.id !== id)
    },
    typeLabel(type) {
      const map = { fresh_flower: '💐 鲜花', foliage: '🌿 配叶', ribbon: '🎀 丝带', wrapper: '🎁 包装', accessory: '✨ 配件' }
      return map[type] || type
    },
    async saveScheme() {
      if (!this.isLoggedIn) { alert('请先登录'); return }
      if (this.selectedMaterials.length === 0) { alert('请选择素材'); return }
      const scheme = {
        name: this.schemeName || '未命名方案',
        schemeData: JSON.stringify(this.selectedMaterials.map(m => m.id)),
        totalPrice: this.totalPrice + this.serviceFee
      }
      const data = await customApi.saveScheme(scheme)
      if (data.code === 200) {
        alert('方案已保存')
        this.loadSchemes()
      }
    },
    loadScheme(scheme) {
      const ids = JSON.parse(scheme.schemeData)
      this.selectedMaterials = this.materials.filter(m => ids.includes(m.id))
      this.schemeName = scheme.name
    },
    async deleteScheme(id) {
      const data = await customApi.deleteScheme(id)
      if (data.code === 200) this.loadSchemes()
    },
    async addToCartFromCustom() {
      if (!this.isLoggedIn) { alert('请先登录'); return }
      if (this.selectedMaterials.length === 0) { alert('请至少选择一种素材'); return }
      const schemeName = this.schemeName || '定制花束方案'
      const data = await cartApi.add(-1, 1, {
        itemType: 'custom',
        customData: {
          schemeName,
          materials: this.selectedMaterials.map(m => ({ id: m.id, name: m.name, price: m.price, type: m.type, subCategory: m.subCategory || '', image: m.image || '' })),
          serviceFee: this.serviceFee,
          materialTotal: this.totalPrice,
          grandTotal: this.totalPrice + this.serviceFee,
          createTime: new Date().toISOString()
        }
      })
      if (data.code === 200) {
        this.fetchCartCount()
        alert('定制花束已加入购物车！')
      } else {
        alert(data.msg || '加入购物车失败')
      }
    }
  }
}
</script>

<style scoped>
.custom-page { padding: 20px; padding-bottom: 80px; }
h2 { color: #ff6b81; }
.subtitle { color: #999; margin-bottom: 20px; }
.custom-layout { display: flex; gap: 24px; }
.material-panel { flex: 1; min-width: 0; }
.type-tabs { display: flex; gap: 6px; margin-bottom: 16px; flex-wrap: wrap; }
.type-tabs button {
  padding: 6px 12px; border: 1px solid #ddd; border-radius: 4px;
  background: white; cursor: pointer; font-size: 13px; white-space: nowrap;
}
.type-tabs button.active { background: #ff6b81; color: white; border-color: #ff6b81; }
.material-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
.material-item {
  background: white; border: 2px solid #eee; border-radius: 8px;
  padding: 12px; text-align: center; cursor: pointer;
}
.material-item.selected { border-color: #ff6b81; background: #fff0f2; }
.material-img {
  width: 70px; height: 70px; border-radius: 8px; background: #f5f5f5;
  margin: 0 auto 8px; display: flex; align-items: center; justify-content: center;
  font-size: 24px; overflow: hidden;
}
.material-img img {
  width: 100%; height: 100%; object-fit: cover;
}
.material-img span {
  color: #ff6b81; font-weight: bold;
}
.material-name { font-size: 14px; margin-bottom: 4px; }
.material-price { color: #ff6b81; font-weight: bold; font-size: 14px; }
.preview-panel { width: 320px; background: white; border-radius: 8px; padding: 20px; flex-shrink: 0; }
h3 { color: #ff6b81; margin-bottom: 12px; }
.preview-box { min-height: 120px; border: 1px dashed #ddd; border-radius: 4px; padding: 12px; margin-bottom: 16px; }
.preview-item {
  display: flex; align-items: center; justify-content: space-between;
  padding: 6px 0; border-bottom: 1px solid #f5f5f5;
}
.preview-item .price { color: #ff6b81; }
.remove-btn { background: none; border: none; color: #999; cursor: pointer; font-size: 16px; padding: 2px 6px; }
.preview-empty { text-align: center; color: #ccc; padding: 40px 0; }
.price-summary { margin-bottom: 16px; }
.price-summary p { margin-bottom: 4px; font-size: 14px; }
.price-summary .total { font-size: 18px; color: #ff6b81; }
.scheme-name { margin-bottom: 12px; }
.scheme-name input { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
.action-btns { display: flex; gap: 10px; margin-bottom: 20px; }
.btn-primary {
  flex: 1; padding: 10px; background: #ff6b81; color: white; border: none;
  border-radius: 4px; cursor: pointer;
}
.btn-secondary {
  flex: 1; padding: 10px; background: white; color: #ff6b81;
  border: 1px solid #ff6b81; border-radius: 4px; cursor: pointer;
}
h4 { color: #666; margin-bottom: 8px; font-size: 14px; }
.scheme-item {
  display: flex; align-items: center; gap: 8px; padding: 8px 0;
  border-bottom: 1px solid #f5f5f5; font-size: 13px;
}
.scheme-price { color: #ff6b81; }
.scheme-item button {
  background: none; border: 1px solid #ddd; padding: 2px 8px;
  border-radius: 3px; cursor: pointer; font-size: 12px;
}
/* 子分类标签 */
.sub-type-tabs { display: flex; gap: 4px; margin-bottom: 12px; flex-wrap: wrap; }
.sub-type-tabs button {
  padding: 4px 10px; border: 1px solid #ddd; border-radius: 12px;
  background: white; cursor: pointer; font-size: 12px;
}
.sub-type-tabs button.active { background: #ff9aa9; color: white; border-color: #ff9aa9; }
/* 详情弹窗 */
.detail-overlay {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5); z-index: 1000;
  display: flex; align-items: center; justify-content: center;
  padding: 16px;
}
.detail-card {
  background: white; border-radius: 12px; padding: 30px;
  width: 360px; text-align: center; position: relative;
  animation: zoomIn 0.25s ease;
  max-width: 100%;
  max-height: 90vh;
  overflow-y: auto;
}
@keyframes zoomIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.detail-close {
  position: absolute; top: 12px; right: 14px;
  background: none; border: none; font-size: 20px;
  color: #999; cursor: pointer;
}
.detail-img {
  width: 200px; height: 200px; border-radius: 12px; background: #f5f5f5;
  margin: 0 auto 16px; display: flex; align-items: center; justify-content: center;
  overflow: hidden;
}
.detail-img img { width: 100%; height: 100%; object-fit: cover; }
.detail-placeholder { font-size: 64px; color: #ff6b81; font-weight: bold; }
.detail-name { font-size: 22px; color: #333; margin-bottom: 6px; }
.detail-category { color: #999; font-size: 13px; margin-bottom: 8px; }
.detail-price { color: #ff6b81; font-size: 24px; font-weight: bold; margin-bottom: 10px; }
.detail-desc { color: #666; font-size: 13px; line-height: 1.6; margin-bottom: 20px; padding: 0 10px; }
.detail-select-btn {
  padding: 10px 30px; border: 2px solid #ff6b81; border-radius: 24px;
  background: #ff6b81; color: white; font-size: 15px; cursor: pointer;
  transition: all 0.2s; min-width: 180px;
}
.detail-select-btn:hover { background: #ff4757; border-color: #ff4757; }
.detail-select-btn.selected { background: #52c41a; border-color: #52c41a; }
.detail-select-btn.selected:hover { background: #e8f5e9; color: #52c41a; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .custom-page { padding: 12px 8px; }
  h2 { font-size: 18px; }
  .subtitle { font-size: 13px; margin-bottom: 14px; }

  /* 改为上下堆叠 */
  .custom-layout { flex-direction: column; gap: 16px; }

  /* 分类标签横向滚动 */
  .type-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
  }
  .type-tabs button { flex-shrink: 0; font-size: 12px; padding: 6px 10px; }

  .sub-type-tabs {
    flex-wrap: nowrap;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
    padding-bottom: 4px;
  }
  .sub-type-tabs button { flex-shrink: 0; }

  /* 素材网格 2 列 */
  .material-grid { grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .material-item { padding: 10px 8px; }
  .material-img { width: 60px; height: 60px; }
  .material-name { font-size: 12px; }
  .material-price { font-size: 12px; }

  /* 预览面板全宽 */
  .preview-panel { width: 100%; padding: 16px; border-radius: 12px; }
  .action-btns { flex-direction: column; gap: 8px; }
  .scheme-item { flex-wrap: wrap; }

  /* 弹窗适配 */
  .detail-card { width: 100%; padding: 20px 16px; }
  .detail-img { width: 140px; height: 140px; }
  .detail-name { font-size: 18px; }
  .detail-price { font-size: 20px; }
  .detail-select-btn { padding: 10px 20px; font-size: 14px; }
}
</style>
