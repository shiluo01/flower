<template>
  <div class="cart-page">
    <h2>我的购物车</h2>
    <div v-if="cartList.length === 0" class="empty">
      <p>购物车是空的~</p>
      <router-link to="/product" class="btn-go">去逛逛</router-link>
    </div>
    <div v-else>
      <div class="cart-table">
        <div class="cart-header">
          <span class="col-check"><input type="checkbox" v-model="selectAll" @change="toggleSelectAll" /></span>
          <span class="col-name">商品</span>
          <span class="col-price">单价</span>
          <span class="col-count">数量</span>
          <span class="col-subtotal">小计</span>
          <span class="col-action">操作</span>
        </div>
        <div class="cart-item" v-for="item in cartList" :key="item.id" :class="{ 'is-custom': item.itemType === 'custom' }">
          <span class="col-check"><input type="checkbox" :checked="item.selected === 1" @change="item.selected = $event.target.checked ? 1 : 0" /></span>
          <span class="col-name">
            <img v-if="item.productImage" :src="item.productImage" class="item-img" :alt="item.productName" />
            <span v-else class="item-img custom-icon">🎨</span>
            <div class="cart-item-info">
              <span class="cart-item-title">{{ item.productName }}</span>
              <span v-if="item.itemType === 'custom'" class="cart-item-meta">
                {{ getCustomMaterialsSummary(item) }}
              </span>
            </div>
          </span>
          <span class="col-price">¥{{ item.price }}</span>
          <span class="col-count">
            <button @click="changeCount(item, -1)" :disabled="item.itemType === 'custom'">-</button>
            <span>{{ item.count }}</span>
            <button @click="changeCount(item, 1)" :disabled="item.itemType === 'custom'">+</button>
          </span>
          <span class="col-subtotal">¥{{ (item.price * item.count).toFixed(2) }}</span>
          <span class="col-action"><button class="btn-del" @click="removeItem(item.id)">删除</button></span>
        </div>
      </div>
      <div class="cart-footer">
        <div class="selected-info">已选 {{ selectedCount }} 件</div>
        <div class="total-info">合计：<strong>¥{{ totalPrice }}</strong></div>
        <button class="btn-checkout" @click="openCheckout" :disabled="selectedCount === 0">去结算</button>
      </div>
    </div>

    <!-- 确认下单弹窗 -->
    <div class="modal-overlay" v-if="showCheckout" @click="showCheckout = false">
      <div class="checkout-dialog" @click.stop>
        <h3>确认订单</h3>

        <!-- 收货地址 -->
        <div class="checkout-section">
          <div class="section-title">📍 收货地址</div>
          <div v-if="addressList.length === 0" class="no-address">
            <p>还没有收货地址，请先添加</p>
            <button class="btn-add-addr" @click="goAddAddress">+ 新增地址</button>
          </div>
          <div v-else class="address-select-list">
            <div
              v-for="addr in addressList"
              :key="addr.id"
              class="address-option"
              :class="{ active: selectedAddrId === addr.id }"
              @click="selectedAddrId = addr.id"
            >
              <div class="addr-radio">
                <span class="radio-dot" v-if="selectedAddrId === addr.id"></span>
                <span class="radio-circle" v-else></span>
              </div>
              <div class="addr-text">
                <div class="addr-contact">
                  <span class="addr-name">{{ addr.receiverName || addr.receiver }}</span>
                  <span class="addr-phone">{{ addr.receiverPhone || addr.phone }}</span>
                  <span class="default-tag" v-if="addr.isDefault === 1">默认</span>
                </div>
                <div class="addr-full">{{ addr.province }}{{ addr.city }}{{ addr.district }}{{ addr.detail || addr.address }}</div>
              </div>
            </div>
            <button class="btn-new-addr" @click="goAddAddress">+ 新增地址</button>
          </div>
        </div>

        <!-- 商品清单 -->
        <div class="checkout-section">
          <div class="section-title">💐 商品清单（{{ selectedCount }}件）</div>
          <div class="checkout-item" v-for="item in selectedItems" :key="item.id">
            <img v-if="item.productImage" :src="item.productImage" class="co-item-img" />
            <span v-else class="co-item-img co-item-placeholder">{{ item.itemType === 'custom' ? '🎨' : (item.productName || '?')[0] }}</span>
            <span class="co-item-name">{{ item.productName }}</span>
            <span class="co-item-count">×{{ item.count }}</span>
            <span class="co-item-price">¥{{ (item.price * item.count).toFixed(2) }}</span>
          </div>
          <div v-if="hasCustomItems" class="checkout-custom-note">
            💡 定制花束将按照您选择的素材精心制作
          </div>
        </div>

        <!-- 费用汇总 -->
        <div class="checkout-section">
          <div class="checkout-total-row">
            <span>商品总额</span>
            <span>¥{{ totalPrice }}</span>
          </div>
          <div class="checkout-total-row">
            <span>运费</span>
            <span class="free-shipping">免运费</span>
          </div>
          <div class="checkout-total-row final">
            <span>应付金额</span>
            <span class="final-price">¥{{ totalPrice }}</span>
          </div>
        </div>

        <!-- 备注 -->
        <div class="checkout-section">
          <div class="section-title">📝 订单备注</div>
          <textarea v-model="remark" placeholder="选填：可以填写您的特殊需求" rows="2"></textarea>
        </div>

        <div class="checkout-actions">
          <button class="btn-cancel" @click="showCheckout = false">取消</button>
          <button class="btn-submit" @click="submitOrder" :disabled="!selectedAddrId">
            确认下单 ¥{{ totalPrice }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { cartApi, orderApi, addressApi } from '@/api'
export default {
  data() {
    return {
      cartList: [],
      addressList: [],
      showCheckout: false,
      selectedAddrId: null,
      remark: ''
    }
  },
  computed: {
    selectAll: {
      get() { return this.cartList.length > 0 && this.cartList.every(i => i.selected === 1) },
      set() {}
    },
    selectedItems() { return this.cartList.filter(i => i.selected === 1) },
    selectedCount() { return this.selectedItems.reduce((s, i) => s + i.count, 0) },
    totalPrice() {
      return this.selectedItems.reduce((s, i) => s + i.price * i.count, 0).toFixed(2)
    },
    hasCustomItems() {
      return this.selectedItems.some(i => i.itemType === 'custom')
    }
  },
  mounted() {
    this.loadCart()
    this.loadAddresses()
  },
  methods: {
    ...mapActions(['fetchCartCount']),
    async loadCart() {
      const data = await cartApi.list()
      if (data.code === 200) {
        this.cartList = data.data.map(item => {
          if (item.selected === undefined) item.selected = 0
          return item
        })
      }
    },
    async loadAddresses() {
      const data = await addressApi.list()
      if (data.code === 200) this.addressList = data.data
    },
    toggleSelectAll() {
      const allSelected = this.cartList.every(i => i.selected === 1)
      this.cartList.forEach(i => i.selected = allSelected ? 0 : 1)
    },
    async changeCount(item, delta) {
      const newCount = item.count + delta
      if (newCount < 1) return
      item.count = newCount
      await cartApi.updateCount(item.id, newCount)
      this.fetchCartCount()
    },
    async removeItem(id) {
      if (!confirm('确认删除？')) return
      const data = await cartApi.delete(id)
      if (data.code === 200) {
        this.loadCart()
        this.fetchCartCount()
      }
    },
    goAddAddress() {
      this.showCheckout = false
      this.$router.push('/address')
    },
    getCustomMaterialsSummary(item) {
      if (!item.customData || !item.customData.materials) return ''
      const names = item.customData.materials.slice(0, 4).map(m => m.name)
      const more = item.customData.materials.length > 4 ? ` 等${item.customData.materials.length}种花材` : ''
      return names.join('、') + more
    },
    async openCheckout() {
      if (this.selectedCount === 0) return
      await this.loadAddresses()
      // 自动选中默认地址或第一个地址
      const defaultAddr = this.addressList.find(a => a.isDefault === 1)
      this.selectedAddrId = defaultAddr ? defaultAddr.id : (this.addressList.length > 0 ? this.addressList[0].id : null)
      this.remark = ''
      this.showCheckout = true
    },
    async submitOrder() {
      if (!this.selectedAddrId) {
        alert('请先选择收货地址')
        return
      }
      const cartIds = this.selectedItems.map(i => i.id)
      const data = await orderApi.create(cartIds, this.remark || null, this.selectedAddrId)
      if (data.code === 200) {
        this.showCheckout = false
        this.fetchCartCount()
        // 下单成功后直接跳转到订单详情页进行支付
        this.$router.push(`/order/${data.data.id}`)
      } else {
        alert(data.msg)
      }
    }
  }
}
</script>

<style scoped>
.cart-page { padding: 20px; max-width: 900px; margin: 0 auto; }
h2 { color: #ff6b81; margin-bottom: 20px; }
.cart-table { background: white; border-radius: 8px; overflow: hidden; }
.cart-header {
  display: flex; align-items: center; padding: 12px 16px;
  background: #f9f9f9; font-size: 14px; color: #666;
}
.cart-item {
  display: flex; align-items: center; padding: 16px;
  border-bottom: 1px solid #f5f5f5;
}
.col-check { width: 40px; flex-shrink: 0; }
.col-name { flex: 2; display: flex; align-items: center; gap: 8px; }
.col-price { flex: 1; text-align: center; }
.col-count { flex: 1; text-align: center; display: flex; align-items: center; justify-content: center; gap: 8px; }
.col-count button {
  width: 24px; height: 24px; border: 1px solid #ddd; border-radius: 4px;
  background: white; cursor: pointer;
}
.col-subtotal { flex: 1; text-align: center; color: #ff6b81; font-weight: bold; }
.col-action { flex: 0.5; text-align: center; }
.item-img {
  width: 40px; height: 40px; border-radius: 4px; background: #ffe0e5;
  display: flex; align-items: center; justify-content: center; font-size: 18px;
  object-fit: cover;
}
.item-img.custom-icon { background: #e8f5e9; font-size: 20px; }
.cart-item-info { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.cart-item-title { font-size: 14px; color: #333; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.cart-item-meta { font-size: 11px; color: #999; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.is-custom .col-name { background: #f9fdf9; border-radius: 6px; padding: 4px 8px; }
.col-count button:disabled { opacity: 0.4; cursor: not-allowed; background: #f5f5f5; }
.checkout-custom-note {
  background: #f0fff4; border-radius: 6px; padding: 8px 12px;
  margin-top: 8px; font-size: 12px; color: #3cb371;
}
.btn-del {
  background: none; border: none; color: #ff4757; cursor: pointer; font-size: 13px;
}
.cart-footer {
  display: flex; align-items: center; justify-content: flex-end;
  padding: 16px; background: white; border-radius: 8px; margin-top: 12px; gap: 20px;
}
.total-info strong { color: #ff6b81; font-size: 20px; }
.btn-checkout {
  padding: 10px 30px; background: #ff6b81; color: white; border: none;
  border-radius: 4px; cursor: pointer; font-size: 16px;
}
.btn-checkout:disabled { background: #ccc; cursor: not-allowed; }
.empty { text-align: center; padding: 60px; }
.btn-go {
  display: inline-block; margin-top: 16px; padding: 10px 24px;
  background: #ff6b81; color: white; text-decoration: none; border-radius: 4px;
}

/* ======== 下单弹窗 ======== */
.modal-overlay {
  position: fixed; top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5); z-index: 1000;
  display: flex; align-items: flex-start; justify-content: center;
  overflow-y: auto; padding: 40px 16px;
}
.checkout-dialog {
  background: white; border-radius: 16px; width: 100%; max-width: 520px;
  padding: 24px; animation: slideUp 0.3s ease;
}
@keyframes slideUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.checkout-dialog h3 {
  text-align: center; color: #ff6b81; font-size: 20px; margin-bottom: 20px;
}
.checkout-section { margin-bottom: 18px; }
.section-title {
  font-size: 15px; font-weight: 600; color: #333; margin-bottom: 10px;
}

/* 地址选择 */
.no-address { text-align: center; padding: 20px 0; }
.no-address p { color: #999; font-size: 14px; margin-bottom: 10px; }
.btn-add-addr {
  padding: 8px 20px; background: #ff6b81; color: white; border: none;
  border-radius: 20px; cursor: pointer; font-size: 14px;
}
.address-select-list { max-height: 200px; overflow-y: auto; }
.address-option {
  display: flex; align-items: flex-start; gap: 10px;
  padding: 12px; border: 2px solid #eee; border-radius: 10px;
  margin-bottom: 8px; cursor: pointer; transition: all 0.2s;
}
.address-option.active { border-color: #ff6b81; background: #fff5f6; }
.addr-radio { padding-top: 2px; flex-shrink: 0; }
.radio-circle {
  display: block; width: 18px; height: 18px; border: 2px solid #ddd;
  border-radius: 50%;
}
.radio-dot {
  display: block; width: 18px; height: 18px; border-radius: 50%;
  background: #ff6b81; border: 2px solid #ff6b81;
  position: relative;
}
.radio-dot::after {
  content: ''; position: absolute; top: 4px; left: 4px;
  width: 6px; height: 6px; background: white; border-radius: 50%;
}
.addr-text { flex: 1; min-width: 0; }
.addr-contact { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; flex-wrap: wrap; }
.addr-name { font-size: 15px; font-weight: 600; color: #333; }
.addr-phone { font-size: 14px; color: #666; }
.default-tag {
  background: #ff6b81; color: white; font-size: 11px; padding: 1px 6px;
  border-radius: 3px;
}
.addr-full { font-size: 13px; color: #888; line-height: 1.4; }
.btn-new-addr {
  width: 100%; padding: 10px; background: none; border: 1px dashed #ddd;
  border-radius: 10px; color: #ff6b81; cursor: pointer; font-size: 14px;
}

/* 商品清单 */
.checkout-item {
  display: flex; align-items: center; gap: 10px; padding: 8px 0;
  border-bottom: 1px solid #f9f9f9;
}
.checkout-item:last-child { border-bottom: none; }
.co-item-img {
  width: 44px; height: 44px; border-radius: 6px; object-fit: cover;
  flex-shrink: 0; background: #f5f5f5;
}
.co-item-placeholder {
  display: flex; align-items: center; justify-content: center;
  font-size: 18px; color: #ff6b81; font-weight: bold;
}
.co-item-name { flex: 1; font-size: 14px; color: #333; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.co-item-count { font-size: 13px; color: #999; }
.co-item-price { font-size: 14px; color: #ff6b81; font-weight: bold; }

/* 费用汇总 */
.checkout-total-row {
  display: flex; justify-content: space-between; padding: 6px 0;
  font-size: 14px; color: #666;
}
.checkout-total-row.final {
  border-top: 1px solid #f0f0f0; margin-top: 4px; padding-top: 10px;
  font-size: 16px; color: #333; font-weight: 600;
}
.free-shipping { color: #2ed573; }
.final-price { color: #ff6b81; font-size: 22px; font-weight: bold; }

/* 备注 */
.checkout-section textarea {
  width: 100%; padding: 10px; border: 1px solid #eee;
  border-radius: 8px; font-size: 14px; resize: none; box-sizing: border-box;
}
.checkout-section textarea:focus { border-color: #ff6b81; outline: none; }

/* 操作按钮 */
.checkout-actions {
  display: flex; gap: 12px; margin-top: 6px;
}
.btn-cancel {
  flex: 1; padding: 12px; border: 1px solid #ddd; border-radius: 8px;
  background: white; color: #666; font-size: 15px; cursor: pointer;
}
.btn-submit {
  flex: 2; padding: 12px; background: linear-gradient(135deg, #ff6b81, #ff8e9e);
  color: white; border: none; border-radius: 8px; font-size: 16px;
  font-weight: 600; cursor: pointer;
}
.btn-submit:disabled { background: #ccc; cursor: not-allowed; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .cart-page { padding: 12px 8px; padding-bottom: 80px; }
  h2 { font-size: 18px; margin-bottom: 14px; }

  /* 隐藏表头 */
  .cart-header { display: none; }

  /* 购物车项改为卡片布局 */
  .cart-item {
    flex-wrap: wrap;
    padding: 14px 12px;
    position: relative;
    gap: 8px;
  }
  .col-check {
    position: absolute;
    top: 12px;
    left: 10px;
    width: auto;
    z-index: 2;
  }
  .col-name {
    flex: 0 0 100%;
    padding-left: 30px;
    font-size: 14px;
    order: 1;
  }
  .col-price {
    flex: unset;
    font-size: 13px;
    color: #666;
    order: 3;
    margin-left: auto;
  }
  .col-price::before { content: '单价 '; color: #999; font-size: 11px; }
  .col-count {
    flex: unset;
    order: 2;
    margin-left: 30px;
    gap: 8px;
  }
  .col-count button {
    width: 32px;
    height: 32px;
    font-size: 16px;
    border-radius: 6px;
  }
  .col-count span {
    min-width: 20px;
    text-align: center;
    font-size: 14px;
  }
  .col-subtotal {
    flex: unset;
    font-size: 15px;
    order: 4;
  }
  .col-subtotal::before { content: '小计 '; color: #999; font-size: 11px; font-weight: normal; }
  .col-action {
    position: absolute;
    top: 12px;
    right: 10px;
  }
  .btn-del {
    font-size: 12px;
    padding: 4px 8px;
    background: #fff0f0;
    border-radius: 4px;
  }
  .item-img {
    width: 48px;
    height: 48px;
    border-radius: 6px;
  }

  /* 底部操作栏 */
  .cart-footer {
    flex-wrap: wrap;
    gap: 10px;
    padding: 12px;
    justify-content: space-between;
    position: sticky;
    bottom: 56px;
    z-index: 50;
    box-shadow: 0 -2px 8px rgba(0,0,0,0.06);
  }
  .selected-info { font-size: 13px; color: #666; order: 1; }
  .total-info { order: 2; }
  .total-info strong { font-size: 17px; }
  .btn-checkout {
    order: 3;
    width: 100%;
    padding: 12px;
    font-size: 15px;
    border-radius: 8px;
  }

  /* 弹窗 */
  .modal-overlay { padding: 10px; padding-top: 60px; }
  .checkout-dialog { padding: 20px 14px; border-radius: 14px; }
  .checkout-dialog h3 { font-size: 17px; margin-bottom: 14px; }
  .section-title { font-size: 14px; }
  .checkout-actions { flex-direction: column-reverse; gap: 8px; }
  .btn-cancel, .btn-submit { flex: unset; width: 100%; padding: 14px; font-size: 15px; }
}
</style>
