<template>
  <div class="home-page">
    <div class="hero">
      <div class="hero-bg" :style="{ backgroundImage: 'url(/bg-hero.jpg)' }"></div>
      <div class="hero-inner">
        <h1>🌸 欢迎来到花花星球</h1>
        <p>为爱定制，每一束都是心意</p>
        <div class="hero-btns">
          <router-link to="/product" class="btn-primary">去逛逛商品</router-link>
          <router-link to="/custom" class="btn-secondary">定制花束</router-link>
        </div>
      </div>
    </div>
    <div class="features">
      <div class="feature-card" @click="$router.push('/custom')">
        <div class="feature-icon">🎨</div>
        <h3>花束定制</h3>
        <p>自由搭配花材、丝带、包装</p>
      </div>
      <div class="feature-card" @click="$router.push('/topic')">
        <div class="feature-icon">💌</div>
        <h3>节日专题</h3>
        <p>520、七夕等限定花束</p>
      </div>
      <div class="feature-card" @click="$router.push('/orders')">
        <div class="feature-icon">🚚</div>
        <h3>极速配送</h3>
        <p>同城2小时送达</p>
      </div>
      <div class="feature-card" @click="$router.push('/product')">
        <div class="feature-icon">⭐</div>
        <h3>品质保障</h3>
        <p>新鲜花材，不满意可退款</p>
      </div>
    </div>
    <div class="recommend-section" v-if="recommendList.length > 0">
      <h2>🔥 热门推荐</h2>
      <div class="carousel-wrap" @mouseenter="stopCarousel" @mouseleave="startCarousel">
        <button class="carousel-btn prev" @click="prevSlide">‹</button>
        <div class="carousel-viewport" ref="viewportEl">
          <div class="carousel-track" :style="trackStyle" ref="trackEl">
            <div
              class="recommend-card"
              v-for="(item, idx) in loopList"
              :key="item._key"
              :class="{ spotlight: idx === spotlightIdx, dim: idx !== spotlightIdx }"
              @click="goDetail(item.id)"
            >
              <div class="card-inner">
                <div class="rec-img">
                  <img :src="getImg(item.image)" :alt="item.name" @error="onImgErr" />
                </div>
                <h4>{{ item.name }}</h4>
                <p class="rec-price">¥{{ item.price }}</p>
              </div>
            </div>
          </div>
        </div>
        <button class="carousel-btn next" @click="nextSlide">›</button>
        <div class="carousel-dots">
          <span
            v-for="i in totalSteps"
            :key="i"
            :class="['dot', { active: i - 1 === dotActive }]"
            @click="goToSlide(i - 1)"
          ></span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
const recommendData = [
  { id: 46, name: '告白情书',   price: 199, image: '/recommend/1.jpg' },
  { id: 47, name: '活力多巴胺', price: 168, image: '/recommend/2.jpg' },
  { id: 48, name: '温柔心语',   price: 128, image: '/recommend/3.jpg' },
  { id: 49, name: '遇见美好',   price: 158, image: '/recommend/4.jpg' },
  { id: 50, name: '无暇紫玉',   price: 238, image: '/recommend/5.jpg' },
  { id: 51, name: '贩卖温柔',   price: 148, image: '/recommend/6.jpg' },
  { id: 52, name: '落在生命里的光', price: 288, image: '/recommend/7.jpg' },
  { id: 53, name: '郁你在一起', price: 358, image: '/recommend/8.jpg' },
  { id: 54, name: '玫瑰之约',   price: 108, image: '/recommend/9.jpg' }
]

export default {
  data() {
    return {
      recommendList: recommendData,
      currentSlide: 0,
      autoTimer: null,
      noTransition: false,
      isMobile: false,
      viewportWidth: 0
    }
  },
  computed: {
    loopList() {
      if (this.isMobile) {
        // Peek mode: 2 pre-clones + 9 originals + 2 post-clones = 13
        const pre = this.recommendList.slice(-2).map((item, i) => ({ ...item, _key: 'pre-' + i }))
        const orig = this.recommendList.map((item, i) => ({ ...item, _key: 'orig-' + i }))
        const post = this.recommendList.slice(0, 2).map((item, i) => ({ ...item, _key: 'post-' + i }))
        return [...pre, ...orig, ...post]
      }
      // Desktop: 9 originals + 3 clones = 12
      const list = this.recommendList.map((item, i) => ({ ...item, _key: 'orig-' + i }))
      const clones = this.recommendList.slice(0, 3).map((item, i) => ({ ...item, _key: 'clone-' + i }))
      return [...list, ...clones]
    },
    cloneStart() {
      return this.isMobile ? 2 : this.recommendList.length
    },
    originalsCount() {
      return this.recommendList.length
    },
    trackStyle() {
      var W = this.viewportWidth
      if (!W) return {}
      var t = this.noTransition ? 'none' : 'transform 0.5s ease-in-out'
      if (this.isMobile) {
        var tx = -(0.75 * W + this.currentSlide * W / 2)
        return { transform: 'translateX(' + tx + 'px)', transition: t }
      }
      var tx = -(this.currentSlide * W / 3)
      return { transform: 'translateX(' + tx + 'px)', transition: t }
    },
    spotlightIdx() {
      return this.isMobile ? this.currentSlide + this.cloneStart : this.currentSlide + 1
    },
    totalSteps() {
      return this.isMobile ? this.originalsCount : Math.max(0, this.originalsCount - 3 + 1)
    },
    dotActive() {
      return this.currentSlide % this.totalSteps
    }
  },
  methods: {
    getImg: function(url) { return url || '' },
    onImgErr: function(e) { e.target.style.display = 'none' },
    goDetail: function(id) { this.$router.push('/product/' + id) },
    measureViewport: function() {
      var el = this.$refs.viewportEl
      if (el) this.viewportWidth = el.clientWidth
    },
    onResize: function() {
      var prev = this.isMobile
      this.isMobile = window.innerWidth <= 768
      if (this.isMobile !== prev) {
        this.currentSlide = 0
      }
      var self = this
      this.$nextTick(function() {
        self.measureViewport()
      })
    },
    nextSlide: function() {
      var next = this.currentSlide + 1
      var limit = this.isMobile ? this.originalsCount : this.cloneStart
      var self = this
      if (next >= limit) {
        this.currentSlide = next
        setTimeout(function() {
          self.noTransition = true
          self.currentSlide = 0
          self.$nextTick(function() {
            void self.$refs.trackEl.offsetHeight
            self.noTransition = false
          })
        }, 520)
      } else {
        this.currentSlide = next
      }
    },
    prevSlide: function() {
      var limit = this.isMobile ? this.originalsCount : this.cloneStart
      var self = this
      if (this.currentSlide <= 0) {
        this.noTransition = true
        this.currentSlide = limit
        this.$nextTick(function() {
          void self.$refs.trackEl.offsetHeight
          self.noTransition = false
          self.currentSlide = limit - 1
        })
      } else {
        this.currentSlide--
      }
    },
    goToSlide: function(idx) {
      this.currentSlide = idx
      this.resetAutoPlay()
    },
    startCarousel: function() {
      this.stopCarousel()
      var self = this
      this.autoTimer = setInterval(function() { self.nextSlide() }, 2000)
    },
    stopCarousel: function() {
      clearInterval(this.autoTimer)
      this.autoTimer = null
    },
    resetAutoPlay: function() {
      this.stopCarousel()
      this.startCarousel()
    }
  },
  mounted: function() {
    this.isMobile = window.innerWidth <= 768
    var self = this
    this.$nextTick(function() {
      self.measureViewport()
    })
    this.startCarousel()
    window.addEventListener('resize', this.onResize)
  },
  beforeUnmount: function() {
    this.stopCarousel()
    window.removeEventListener('resize', this.onResize)
  }
}
</script>

<style scoped>
.home-page {
  padding: 0 12px;
  padding-bottom: 20px;
}
.hero {
  position: relative;
  text-align: center;
  padding: 60px 16px;
  background: #ffe0e5;
  border-radius: 0 0 24px 24px;
  margin-bottom: 28px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  opacity: 0.55;
  z-index: 0;
}
.hero-inner {
  position: relative;
  z-index: 1;
}
.hero-inner h1 {
  color: #e0485f;
  margin-bottom: 10px;
  font-size: 22px;
}
.hero-inner p {
  color: #888;
  margin-bottom: 20px;
  font-size: 14px;
}
.hero-btns {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
}
.btn-primary {
  padding: 12px 24px;
  background: #ff6b81;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-size: 15px;
}
.btn-secondary {
  padding: 12px 24px;
  background: white;
  color: #ff6b81;
  text-decoration: none;
  border: 1px solid #ff6b81;
  border-radius: 4px;
  font-size: 15px;
}
.features {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-bottom: 28px;
}
.feature-card {
  background: linear-gradient(135deg, #eaf7ea 0%, #f0faf0 100%);
  padding: 14px 10px;
  border-radius: 12px;
  border: 1px solid #c8e6c9;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  position: relative;
  overflow: hidden;
}
.feature-card::before {
  content: '';
  position: absolute;
  top: -10px;
  right: -10px;
  width: 40px;
  height: 40px;
  background: rgba(129, 199, 132, 0.15);
  border-radius: 50%;
}
.feature-card::after {
  content: '';
  position: absolute;
  bottom: -8px;
  left: -8px;
  width: 30px;
  height: 30px;
  background: rgba(129, 199, 132, 0.1);
  border-radius: 50%;
}
.feature-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 16px rgba(129, 199, 132, 0.2);
  border-color: #81c784;
}
.feature-icon {
  font-size: 28px;
  margin-bottom: 6px;
  position: relative;
  z-index: 1;
}
.feature-card h3 {
  margin-bottom: 4px;
  color: #2e7d32;
  font-size: 14px;
  position: relative;
  z-index: 1;
}
.feature-card p {
  color: #66bb6a;
  font-size: 11px;
  position: relative;
  z-index: 1;
}
.recommend-section {
  margin-bottom: 10px;
}
.recommend-section h2 {
  color: #ff6b81;
  margin-bottom: 16px;
  font-size: 18px;
}
.carousel-wrap {
  position: relative;
  padding: 20px 36px;
}
.carousel-viewport {
  overflow: hidden;
}
.carousel-track {
  display: flex;
  gap: 16px;
  transition: transform 0.5s ease-in-out;
}
.recommend-card {
  flex: 0 0 calc(33.333% - 11px);
  transition: transform 0.4s ease, opacity 0.4s ease;
  opacity: 1;
}
.card-inner {
  background: white;
  padding: 16px;
  border-radius: 12px;
  text-align: center;
  cursor: pointer;
  border: 2px solid transparent;
  transition: border-color 0.4s ease, box-shadow 0.4s ease;
}
.recommend-card h4 {
  font-size: 15px;
  margin-top: 8px;
}
.rec-img {
  width: 100%;
  height: 200px;
  border-radius: 8px;
  overflow: hidden;
  margin-bottom: 12px;
  background: #f5f5f5;
}
.rec-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.rec-price {
  color: #ff6b81;
  font-weight: bold;
  font-size: 16px;
}
.recommend-card.dim {
  opacity: 0.45;
  transform: scale(0.92);
}
.recommend-card.spotlight {
  transform: scale(1.08);
  z-index: 5;
  position: relative;
}
.recommend-card.spotlight .card-inner {
  border-color: #ff6b81;
  box-shadow: 0 0 0 3px rgba(255,107,129,0.25), 0 10px 30px rgba(255,107,129,0.18);
}
.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 36px;
  height: 36px;
  border: none;
  background: rgba(255,107,129,0.85);
  color: white;
  font-size: 22px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.carousel-btn:hover {
  background: #ff6b81;
}
.carousel-btn.prev {
  left: 0;
}
.carousel-btn.next {
  right: 0;
}
.carousel-dots {
  display: flex;
  justify-content: center;
  gap: 8px;
  margin-top: 16px;
}
.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #ddd;
  cursor: pointer;
  transition: background 0.3s;
}
.dot.active {
  background: #ff6b81;
}

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .home-page { padding: 0 8px; padding-bottom: 80px; }
  .hero { padding: 50px 14px; margin-bottom: 20px; border-radius: 0 0 20px 20px; }
  .hero-inner h1 { font-size: 20px; }
  .hero-inner p { font-size: 13px; margin-bottom: 16px; }
  .hero-btns { gap: 10px; }
  .btn-primary, .btn-secondary { padding: 10px 18px; font-size: 14px; }

  .features { grid-template-columns: repeat(2, 1fr); gap: 8px; }
  .feature-card { padding: 16px 10px; }
  .feature-icon { font-size: 26px; }
  .feature-card h3 { font-size: 13px; }
  .feature-card p { font-size: 10px; }

  .carousel-wrap { padding: 16px 28px; }
  .carousel-track { gap: 0; }
  .recommend-card {
    flex: 0 0 50%;
    padding: 0 8px;
    box-sizing: border-box;
    display: flex;
    align-items: stretch;
  }
  .card-inner { padding: 10px; }
  .rec-img { height: 160px; margin-bottom: 8px; }
  .recommend-card h4 { font-size: 13px; margin-top: 6px; }
  .rec-price { font-size: 14px; }
  .carousel-btn { width: 28px; height: 28px; font-size: 16px; }
  .carousel-dots { margin-top: 12px; }
  .dot { width: 8px; height: 8px; }

  .recommend-card.dim {
    opacity: 0.55;
    transform: scale(0.88);
  }
  .recommend-card.spotlight {
    transform: scale(1);
    z-index: 5;
    position: relative;
  }
  .recommend-card.spotlight .card-inner {
    border-color: #ff6b81;
    box-shadow: 0 0 0 2px rgba(255,107,129,0.2), 0 6px 20px rgba(255,107,129,0.15);
  }
}
</style>
