// ==================== 模拟后端 API（localStorage 持久化） ====================
import { products, categories, topics, materials, lsGet, lsSet, nextId } from './data'

// 延迟模拟网络请求
function delay(ms = 150) {
  return new Promise(resolve => setTimeout(resolve, ms))
}

// 成功响应
function ok(data, msg = 'success') {
  return { code: 200, msg, data }
}

// 失败响应
function fail(msg = '操作失败') {
  return { code: 500, msg }
}

// 获取当前登录用户
function currentUser() {
  const token = localStorage.getItem('token')
  if (!token) return null
  const users = lsGet('mock_users', [])
  const userId = parseInt(token)
  return users.find(u => u.id === userId) || null
}

// ==================== 用户 ====================
export const mockUserApi = {
  async login(username, password) {
    await delay()
    const users = lsGet('mock_users', [])
    const user = users.find(u => u.username === username)
    if (!user) return fail('用户名或密码错误')
    if (password !== 'admin123' && password !== user._password) return fail('用户名或密码错误')
    localStorage.setItem('token', String(user.id))
    const { _password, ...safeUser } = user
    localStorage.setItem('user', JSON.stringify(safeUser))
    return ok({ token: String(user.id), id: user.id, username: user.username, nickname: user.nickname, avatar: user.avatar || '' })
  },

  async register(form) {
    await delay()
    const users = lsGet('mock_users', [])
    if (users.find(u => u.username === form.username)) return fail('用户名已存在')
    const newUser = {
      id: nextId(),
      username: form.username,
      nickname: form.nickname || form.username,
      phone: form.phone || '',
      avatar: '',
      level: 1,
      points: 0,
      _password: form.password
    }
    users.push(newUser)
    lsSet('mock_users', users)
    localStorage.setItem('token', String(newUser.id))
    const { _password, ...safeNewUser } = newUser
    localStorage.setItem('user', JSON.stringify(safeNewUser))
    return ok({ token: String(newUser.id), id: newUser.id, username: newUser.username, nickname: newUser.nickname, avatar: '' }, '注册成功')
  },

  async info() {
    await delay()
    const user = currentUser()
    if (!user) return fail('请先登录')
    const { _password, ...safeUser } = user
    return ok(safeUser)
  },

  async updateProfile(form) {
    await delay()
    const user = currentUser()
    if (!user) return fail('请先登录')
    const users = lsGet('mock_users', [])
    const idx = users.findIndex(u => u.id === user.id)
    if (idx >= 0) {
      if (form.nickname !== undefined) users[idx].nickname = form.nickname
      if (form.phone !== undefined) users[idx].phone = form.phone
      if (form.email !== undefined) users[idx].email = form.email
      if (form.gender !== undefined) users[idx].gender = form.gender
      if (form.avatar !== undefined) users[idx].avatar = form.avatar
      lsSet('mock_users', users)
      const { _password, ...safeUser } = users[idx]
      localStorage.setItem('user', JSON.stringify(safeUser))
    }
    return ok(users[idx], '修改成功')
  },

  async updatePassword(oldPwd, newPwd) {
    await delay()
    const user = currentUser()
    if (!user) return fail('请先登录')
    const users = lsGet('mock_users', [])
    const idx = users.findIndex(u => u.id === user.id)
    const target = users[idx]
    if ((target._password || 'admin123') !== oldPwd) return fail('原密码错误')
    users[idx]._password = newPwd
    lsSet('mock_users', users)
    return ok(null, '密码修改成功')
  }
}

// ==================== 商品 ====================
export const mockProductApi = {
  async list(categoryId) {
    await delay()
    let list = products.filter(p => p.status === 1)
    if (categoryId) list = list.filter(p => p.categoryId === categoryId)
    return ok(list)
  },

  async recommend() {
    await delay()
    const list = products.filter(p => p.isRecommend === 1).slice(0, 9)
    return ok(list)
  },

  async detail(id) {
    await delay()
    const p = products.find(p => p.id === Number(id))
    if (!p) return fail('商品不存在')
    // 附带该商品的评价
    const reviews = lsGet('mock_reviews', []).filter(r => r.productId === Number(id))
    return ok({ ...p, reviews })
  }
}

// ==================== 分类 ====================
export const mockCategoryApi = {
  async list() {
    await delay()
    return ok(categories)
  }
}

// ==================== 购物车 ====================
export const mockCartApi = {
  async list() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    const carts = lsGet('mock_carts', []).filter(c => c.userId === u.id)
    // 关联商品信息（普通商品）或定制数据
    return ok(carts.map(c => {
      if (c.itemType === 'custom') {
        const materials = (c.customData || {}).materials || []
        const totalPrice = materials.reduce((s, m) => s + Number(m.price || 0), 0) + (c.customData?.serviceFee || 20)
        return {
          ...c,
          productName: c.customData?.schemeName || '定制花束',
          productImage: '',
          price: totalPrice.toFixed(2),
          selected: c.selected || 0
        }
      }
      const prod = products.find(p => p.id === c.productId)
      return { ...c, productName: prod?.name, productImage: prod?.image, price: prod?.price, selected: c.selected || 0 }
    }))
  },

  async add(productId, count = 1, extra = null) {
    await delay()
    const u = currentUser()
    if (!u) return { code: 401, msg: '请先登录' }
    const carts = lsGet('mock_carts', [])

    // 定制花束：extra 包含 itemType、customData
    if (extra && extra.itemType === 'custom') {
      carts.push({
        id: nextId(),
        userId: u.id,
        productId: -1, // 非标准商品
        count: 1,
        itemType: 'custom',
        customData: extra.customData
      })
    } else {
      const exist = carts.find(c => c.userId === u.id && c.productId === productId && c.itemType !== 'custom')
      if (exist) {
        exist.count += count
      } else {
        carts.push({ id: nextId(), userId: u.id, productId, count })
      }
    }
    lsSet('mock_carts', carts)
    const countTotal = carts.filter(c => c.userId === u.id).reduce((s, c) => s + c.count, 0)
    return ok({ count: countTotal })
  },

  async updateCount(cartId, count) {
    await delay()
    const carts = lsGet('mock_carts', [])
    const item = carts.find(c => c.id === cartId)
    if (!item) return fail('购物车项不存在')
    if (count <= 0) {
      const idx = carts.findIndex(c => c.id === cartId)
      carts.splice(idx, 1)
    } else {
      item.count = count
    }
    lsSet('mock_carts', carts)
    return ok(item)
  },

  async delete(id) {
    await delay()
    let carts = lsGet('mock_carts', [])
    carts = carts.filter(c => c.id !== id)
    lsSet('mock_carts', carts)
    return ok(null)
  },

  async clear() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    let carts = lsGet('mock_carts', [])
    carts = carts.filter(c => c.userId !== u.id)
    lsSet('mock_carts', carts)
    return ok(null)
  }
}

// ==================== 订单 ====================
export const mockOrderApi = {
  async list() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    const orders = lsGet('mock_orders', []).filter(o => o.userId === u.id)
    return ok(orders.reverse())
  },

  async detail(id) {
    await delay()
    const orders = lsGet('mock_orders', [])
    const order = orders.find(o => o.id === Number(id))
    if (!order) return fail('订单不存在')
    const items = (order.items || []).map(i => ({ ...i, subtotal: i.totalPrice }))
    return ok({ order: { ...order }, items })
  },

  async create(cartIds, remark, addressId) {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    const carts = lsGet('mock_carts', [])
    const myCarts = carts.filter(c => c.userId === u.id && cartIds.includes(c.id))
    if (myCarts.length === 0) return fail('请选择商品')

    const items = myCarts.map(c => {
      if (c.itemType === 'custom') {
        const materials = (c.customData || {}).materials || []
        const serviceFee = (c.customData || {}).serviceFee || 20
        const matPrice = materials.reduce((s, m) => s + Number(m.price || 0), 0)
        const total = matPrice + serviceFee
        return {
          productId: -1,
          productName: (c.customData || {}).schemeName || '定制花束',
          productImage: '',
          price: total.toFixed(2),
          count: 1,
          totalPrice: total,
          itemType: 'custom',
          customData: c.customData
        }
      }
      const prod = products.find(p => p.id === c.productId)
      return {
        productId: c.productId,
        productName: prod?.name,
        productImage: prod?.image,
        price: prod?.price,
        count: c.count,
        totalPrice: (prod?.price || 0) * c.count
      }
    })
    const totalAmount = items.reduce((s, i) => s + (Number(i.totalPrice) || 0), 0)

    // 获取地址（兼容两种字段命名：AddressManage 存 receiverName/receiverPhone，就地创建可能用 receiver/phone）
    const addresses = lsGet('mock_addresses', [])
    const rawAddr = addresses.find(a => a.id === addressId) || {}
    const receiver = rawAddr.receiverName || rawAddr.receiver || '未设置'
    const phone   = rawAddr.receiverPhone || rawAddr.phone || ''
    const addrStr = [rawAddr.province, rawAddr.city, rawAddr.district, rawAddr.detail || rawAddr.address || '未填写']
      .filter(Boolean).join('')

    const now = new Date().toISOString().slice(0, 19).replace('T', ' ')
    const order = {
      id: nextId(),
      userId: u.id,
      orderNo: 'FL' + Date.now(),
      totalAmount: totalAmount.toFixed(2),
      payAmount: totalAmount.toFixed(2),
      status: 0,
      statusText: '待付款',
      remark: remark || '',
      receiver: receiver,
      phone: phone,
      receiverName: receiver,
      receiverPhone: phone,
      receiverAddress: addrStr,
      items,
      createTime: now,
      updateTime: now
    }

    const orders = lsGet('mock_orders', [])
    orders.push(order)
    lsSet('mock_orders', orders)

    // 从购物车中移除已下单商品
    const remaining = carts.filter(c => !cartIds.includes(c.id))
    lsSet('mock_carts', remaining)

    return ok(order, '下单成功')
  },

  async pay(orderId, payMethod = 1) {
    await delay()
    const orders = lsGet('mock_orders', [])
    const order = orders.find(o => o.id === orderId)
    if (!order) return fail('订单不存在')
    if (order.status !== 0) return fail('订单状态不正确')
    order.status = 1
    order.statusText = '待发货'
    order.payMethod = payMethod
    order.payTime = new Date().toISOString().slice(0, 19).replace('T', ' ')
    lsSet('mock_orders', orders)
    return ok(order, '支付成功')
  },

  async cancel(orderId, reason) {
    await delay()
    const orders = lsGet('mock_orders', [])
    const order = orders.find(o => o.id === orderId)
    if (!order) return fail('订单不存在')
    order.status = 5
    order.statusText = '已取消'
    order.cancelReason = reason
    order.updateTime = new Date().toISOString().slice(0, 19).replace('T', ' ')
    lsSet('mock_orders', orders)
    return ok(order, '已取消')
  },

  async confirm(id) {
    await delay()
    const orders = lsGet('mock_orders', [])
    const order = orders.find(o => o.id === id)
    if (!order) return fail('订单不存在')
    if (order.status !== 3) return fail('订单状态不正确（需配送中才能确认收货）')
    order.status = 4
    order.statusText = '已完成'
    order.updateTime = new Date().toISOString().slice(0, 19).replace('T', ' ')
    lsSet('mock_orders', orders)
    return ok(order, '确认收货成功')
  }
}

// 模拟配送：订单支付后自动进入配送
setInterval(() => {
  const orders = lsGet('mock_orders', [])
  let changed = false
  orders.forEach(o => {
    if (o.status === 1) {
      o.status = 3
      o.statusText = '配送中'
      o.updateTime = new Date().toISOString().slice(0, 19).replace('T', ' ')
      changed = true
    }
  })
  if (changed) lsSet('mock_orders', orders)
}, 5000)

// ==================== 地址 ====================
export const mockAddressApi = {
  async list() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    return ok(lsGet('mock_addresses', []).filter(a => a.userId === u.id))
  },

  async save(addr) {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    const list = lsGet('mock_addresses', [])
    // 如果新增地址为默认，先清除该用户其他地址的默认标记
    if (addr.isDefault === 1) {
      list.forEach(a => { if (a.userId === u.id) a.isDefault = 0 })
    }
    const newAddr = { id: nextId(), userId: u.id, ...addr }
    list.push(newAddr)
    lsSet('mock_addresses', list)
    return ok(newAddr)
  },

  async update(addr) {
    await delay()
    const list = lsGet('mock_addresses', [])
    const idx = list.findIndex(a => a.id === addr.id)
    if (idx < 0) return fail('地址不存在')
    // 如果要设为默认地址，先清除该用户其他地址的默认标记
    if (addr.isDefault === 1) {
      list.forEach(a => { if (a.userId === list[idx].userId && a.id !== addr.id) a.isDefault = 0 })
    }
    list[idx] = { ...list[idx], ...addr }
    lsSet('mock_addresses', list)
    return ok(list[idx])
  },

  async delete(id) {
    await delay()
    let list = lsGet('mock_addresses', [])
    list = list.filter(a => a.id !== id)
    lsSet('mock_addresses', list)
    return ok(null)
  }
}

// ==================== 评价 ====================
export const mockReviewApi = {
  async productReviews(productId) {
    await delay()
    const reviews = lsGet('mock_reviews', []).filter(r => r.productId === Number(productId))
    return ok(reviews)
  },

  async list() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    return ok(lsGet('mock_reviews', []).filter(r => r.userId === u.id))
  },

  async save(review) {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    const list = lsGet('mock_reviews', [])
    const newR = {
      id: nextId(),
      userId: u.id,
      username: u.nickname || u.username,
      productId: review.productId || review.orderId,
      orderId: review.orderId,
      content: review.content,
      rating: review.rating || 5,
      createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }
    list.push(newR)
    lsSet('mock_reviews', list)
    return ok(newR, '评价成功')
  }
}

// ==================== 消息 ====================
export const mockMessageApi = {
  async list() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    return ok(lsGet('mock_messages', []).filter(m => m.userId === u.id).reverse())
  },

  async read(id) {
    await delay()
    const list = lsGet('mock_messages', [])
    const msg = list.find(m => m.id === id)
    if (msg) msg.isRead = true
    lsSet('mock_messages', list)
    return ok(null)
  },

  async readAll() {
    await delay()
    const u = currentUser()
    const list = lsGet('mock_messages', [])
    list.forEach(m => { if (m.userId === u?.id) m.isRead = true })
    lsSet('mock_messages', list)
    return ok(null)
  },

  async unreadCount() {
    await delay()
    const u = currentUser()
    if (!u) return ok(0)
    const count = lsGet('mock_messages', []).filter(m => m.userId === u.id && !m.isRead).length
    return ok(count)
  }
}

// 初始化一些示例消息
;(function initMessages() {
  const msgs = lsGet('mock_messages', [])
  if (msgs.length === 0) {
    lsSet('mock_messages', [
      { id: 1, userId: 1, title: '欢迎来到花花星球', content: '感谢您注册花花星球，祝您购物愉快！', type: 'system', isRead: false, createTime: '2026-05-28 10:00:00' },
      { id: 2, userId: 1, title: '520优惠活动', content: '520情人节专题花束限时折扣，全场8折起！', type: 'promotion', isRead: false, createTime: '2026-05-27 14:30:00' },
      { id: 3, userId: 1, title: '订单配送通知', content: '您购买的"浪漫红玫瑰"已开始配送，预计2小时内送达。', type: 'order', isRead: true, createTime: '2026-05-26 09:15:00' }
    ])
  }
})();

// ==================== 定制 ====================
export const mockCustomApi = {
  async materialList() {
    await delay()
    return ok(materials)
  },

  async schemeList() {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    return ok(lsGet('mock_custom_schemes', []).filter(s => s.userId === u.id).reverse())
  },

  async saveScheme(scheme) {
    await delay()
    const u = currentUser()
    if (!u) return fail('请先登录')
    const list = lsGet('mock_custom_schemes', [])
    const newS = {
      id: nextId(),
      userId: u.id,
      ...scheme,
      createTime: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }
    list.push(newS)
    lsSet('mock_custom_schemes', list)
    return ok(newS, '方案保存成功')
  },

  async deleteScheme(id) {
    await delay()
    let list = lsGet('mock_custom_schemes', [])
    list = list.filter(s => s.id !== id)
    lsSet('mock_custom_schemes', list)
    return ok(null)
  }
}

// ==================== 专题 ====================
export const mockTopicApi = {
  async list() {
    await delay()
    return ok(topics)
  },

  async detail(id) {
    await delay()
    const t = topics.find(t => t.id === Number(id))
    if (!t) return fail('专题不存在')
    return ok(t)
  },

  async products(topicId) {
    await delay()
    const tid = Number(topicId)
    let list = []
    if (tid === 1) {
      // 520情人节专题 -> 推荐鲜花花束前6
      list = products.filter(p => p.isRecommend && p.categoryId === 1).slice(0, 6)
    } else if (tid === 2) {
      // 毕业季花束 -> 推荐产品后6
      list = products.filter(p => p.isRecommend).slice(-6)
    } else if (tid === 3) {
      // 开业大吉 -> 全部开业花篮
      list = products.filter(p => p.categoryId === 4)
    }
    return ok(list)
  }
}

// ==================== 配送 ====================
export const mockDeliveryApi = {
  async getByOrder(orderId) {
    await delay()
    const orders = lsGet('mock_orders', [])
    const order = orders.find(o => o.id === orderId)
    return ok({
      orderId,
      status: order?.status === 3 ? '配送中' : order?.status === 4 ? '已送达' : '待配送',
      deliveryMan: '花花快递小哥',
      phone: '13900139000',
      estimatedTime: '预计30分钟内送达'
    })
  }
}
