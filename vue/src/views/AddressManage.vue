<template>
  <div class="address-page">
    <div class="page-header">
      <h2>收货地址管理</h2>
      <button class="btn-primary" @click="showAdd = true">+ 新增地址</button>
    </div>
    <div class="address-list">
      <div class="address-card" v-for="item in addressList" :key="item.id">
        <div class="address-info">
          <span class="name">{{ item.receiverName }}</span>
          <span class="phone">{{ item.receiverPhone }}</span>
          <span class="default-tag" v-if="item.isDefault === 1">默认</span>
          <p class="detail">{{ item.province }}{{ item.city }}{{ item.district }}{{ item.detail }}</p>
        </div>
        <div class="address-actions">
          <button @click="editAddress(item)">编辑</button>
          <button @click="deleteAddress(item.id)">删除</button>
          <button v-if="item.isDefault !== 1" @click="setDefault(item)">设为默认</button>
        </div>
      </div>
      <div v-if="addressList.length === 0" class="empty">暂无收货地址</div>
    </div>
    <div class="modal" v-if="showAdd">
      <div class="modal-content">
        <h3>{{ editId ? '编辑地址' : '新增地址' }}</h3>
        <div class="form-group">
          <label>收货人</label>
          <input v-model="form.receiverName" placeholder="请输入收货人姓名" />
        </div>
        <div class="form-group">
          <label>手机号</label>
          <input v-model="form.receiverPhone" placeholder="请输入手机号" />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>省份</label>
            <select v-model="form.province" @change="onProvinceChange">
              <option value="">请选择省份</option>
              <option v-for="p in provinces" :key="p.code" :value="p.name">{{ p.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>城市</label>
            <select v-model="form.city" @change="onCityChange" :disabled="!form.province">
              <option value="">请选择城市</option>
              <option v-for="c in cities" :key="c.code" :value="c.name">{{ c.name }}</option>
            </select>
          </div>
          <div class="form-group">
            <label>区县</label>
            <select v-model="form.district" :disabled="!form.city">
              <option value="">请选择区县</option>
              <option v-for="d in districts" :key="d.code" :value="d.name">{{ d.name }}</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>详细地址</label>
          <input v-model="form.detail" placeholder="街道、门牌号等" />
        </div>
        <div class="form-group form-group-checkbox">
          <label><input type="checkbox" :checked="form.isDefault === 1" @change="form.isDefault = $event.target.checked ? 1 : 0" /> <span>设为默认地址</span></label>
        </div>
        <div class="modal-actions">
          <button class="btn-primary" @click="saveAddress">保存</button>
          <button @click="showAdd = false">取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { addressApi } from '@/api'
import { getProvinces, getCitiesByProvince, getDistrictsByCity } from '@/data/regions'
export default {
  data() {
    return {
      addressList: [],
      showAdd: false,
      editId: null,
      originalIsDefault: 0,
      form: { receiverName: '', receiverPhone: '', province: '', city: '', district: '', detail: '', isDefault: 0 },
      provinces: getProvinces(),
      cities: [],
      districts: []
    }
  },
  mounted() {
    this.loadList()
  },
  methods: {
    onProvinceChange() {
      this.form.city = ''
      this.form.district = ''
      this.cities = this.form.province ? getCitiesByProvince(this.form.province) : []
      this.districts = []
    },
    onCityChange() {
      this.form.district = ''
      this.districts = this.form.city ? getDistrictsByCity(this.form.province, this.form.city) : []
    },
    async loadList() {
      const data = await addressApi.list()
      if (data.code === 200) this.addressList = data.data
    },
    editAddress(item) {
      this.editId = item.id
      this.originalIsDefault = item.isDefault
      this.form = { ...item }
      // 编辑时回填级联数据
      if (this.form.province) {
        this.cities = getCitiesByProvince(this.form.province)
        if (this.form.city) {
          this.districts = getDistrictsByCity(this.form.province, this.form.city)
        }
      }
      this.showAdd = true
    },
    async saveAddress() {
      if (!this.form.receiverName || !this.form.receiverPhone || !this.form.detail) {
        alert('请填写完整信息')
        return
      }
      if (this.editId && this.originalIsDefault === 1 && this.form.isDefault !== 1) {
        if (!confirm('取消默认地址后，您将没有默认收货地址，确定继续吗？')) return
      }
      let data
      if (this.editId) {
        data = await addressApi.update(this.form)
      } else {
        data = await addressApi.save(this.form)
      }
      if (data.code === 200) {
        this.showAdd = false
        this.editId = null
        this.originalIsDefault = 0
        this.form = { receiverName: '', receiverPhone: '', province: '', city: '', district: '', detail: '', isDefault: 0 }
        this.cities = []
        this.districts = []
        this.loadList()
      } else {
        alert(data.msg)
      }
    },
    async deleteAddress(id) {
      if (!confirm('确认删除？')) return
      const data = await addressApi.delete(id)
      if (data.code === 200) this.loadList()
    },
    async setDefault(item) {
      item.isDefault = 1
      const data = await addressApi.update(item)
      if (data.code === 200) this.loadList()
    }
  }
}
</script>

<style scoped>
.address-page { padding: 20px; max-width: 700px; margin: 0 auto; padding-bottom: 80px; }
.page-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; flex-wrap: wrap; gap: 10px; }
h2 { color: #ff6b81; }
.btn-primary {
  padding: 8px 16px; background: #ff6b81; color: white; border: none;
  border-radius: 4px; cursor: pointer;
}
.address-card {
  background: white; border-radius: 8px; padding: 16px; margin-bottom: 12px;
  border: 1px solid #eee;
}
.address-info .name { font-weight: bold; margin-right: 12px; }
.address-info .phone { color: #666; }
.default-tag {
  background: #ff6b81; color: white; font-size: 12px; padding: 2px 6px;
  border-radius: 2px; margin-left: 8px;
}
.address-info .detail { margin-top: 8px; color: #666; font-size: 14px; }
.address-actions { margin-top: 10px; display: flex; gap: 10px; flex-wrap: wrap; }
.address-actions button {
  background: none; border: 1px solid #ddd; padding: 4px 12px;
  border-radius: 4px; cursor: pointer; font-size: 13px;
}
.modal {
  position: fixed; top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center;
  z-index: 1000; padding: 16px;
}
.modal-content {
  background: white; padding: 24px; border-radius: 8px; width: 480px; max-width: 100%; max-height: 80vh; overflow-y: auto;
}
h3 { color: #ff6b81; margin-bottom: 16px; }
.form-group { margin-bottom: 12px; }
.form-group label { display: block; margin-bottom: 4px; font-size: 14px; color: #666; }
.form-group input, .form-group select { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; background: white; }
.form-group-checkbox label {
  display: flex !important; align-items: center; gap: 8px; cursor: pointer;
  margin-bottom: 0 !important; font-size: 14px; color: #333;
}
.form-group-checkbox input[type="checkbox"] {
  width: 18px; height: 18px; margin: 0; cursor: pointer; accent-color: #ff6b81;
}
.form-group select:disabled { background: #f5f5f5; color: #999; cursor: not-allowed; }
.form-row { display: flex; gap: 10px; }
.form-row .form-group { flex: 1; }
.modal-actions { display: flex; gap: 10px; margin-top: 16px; }
.modal-actions button { padding: 8px 20px; border-radius: 4px; cursor: pointer; border: 1px solid #ddd; }
.empty { text-align: center; color: #999; padding: 40px; }

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .address-page { padding: 12px 8px; }
  .page-header { flex-direction: column; align-items: stretch; }
  .btn-primary { text-align: center; padding: 10px; font-size: 14px; }
  .form-row { flex-direction: column; gap: 0; }
  .modal-content { padding: 20px 16px; }
  .address-actions button { padding: 8px 14px; font-size: 13px; }
  .form-group-checkbox {
    padding: 10px 0; margin-bottom: 4px;
    border-top: 1px solid #f0f0f0; border-bottom: 1px solid #f0f0f0;
  }
  .form-group-checkbox label { font-size: 15px; padding: 2px 0; }
  .form-group-checkbox input[type="checkbox"] { width: 20px; height: 20px; }
}
</style>
