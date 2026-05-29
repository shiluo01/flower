<template>
  <transition name="fb-float">
    <button
      v-if="visible"
      ref="btnRef"
      class="ai-float-btn"
      :style="btnStyle"
      @mousedown.prevent="startDrag"
      @touchstart.prevent="startDrag"
      @click="onClick"
      title="花花 AI 助手（可拖拽移动）"
    >
      <span class="ai-float-icon">🌸</span>
      <span class="ai-float-pulse"></span>
    </button>
  </transition>
</template>

<script>
const STORAGE_KEY = 'ai_float_pos'

function loadPos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* ignore */ }
  return null
}

function savePos(x, y) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ x, y }))
  } catch (e) { /* ignore */ }
}

export default {
  name: 'AiFloatButton',
  props: {
    visible: { type: Boolean, default: true }
  },
  emits: ['click'],
  data() {
    return {
      posX: null,
      posY: null,
      dragging: false,
      startX: 0,
      startY: 0,
      dragMoved: false
    }
  },
  computed: {
    btnStyle() {
      const style = {}
      if (this.posX !== null) {
        style.left = this.posX + 'px'
        style.right = 'auto'
        style.bottom = 'auto'
        style.top = this.posY + 'px'
      }
      if (this.dragging) {
        style.transition = 'none'
      }
      return style
    },
    btnSize() {
      return window.innerWidth <= 480 ? 50 : 56
    }
  },
  mounted() {
    this.restorePosition()
    window.addEventListener('mousemove', this.onDrag)
    window.addEventListener('mouseup', this.endDrag)
    window.addEventListener('touchmove', this.onDrag, { passive: false })
    window.addEventListener('touchend', this.endDrag)
    window.addEventListener('resize', this.clampPosition)
  },
  beforeUnmount() {
    window.removeEventListener('mousemove', this.onDrag)
    window.removeEventListener('mouseup', this.endDrag)
    window.removeEventListener('touchmove', this.onDrag)
    window.removeEventListener('touchend', this.endDrag)
    window.removeEventListener('resize', this.clampPosition)
  },
  methods: {
    restorePosition() {
      const saved = loadPos()
      if (saved && saved.x !== undefined && saved.y !== undefined) {
        this.posX = saved.x
        this.posY = saved.y
        this.clampPosition()
      }
    },
    clampPosition() {
      if (this.posX === null) return
      const w = window.innerWidth
      const h = window.innerHeight
      const size = this.btnSize
      this.posX = Math.max(0, Math.min(this.posX, w - size))
      this.posY = Math.max(0, Math.min(this.posY, h - size - 10))
    },
    getClientPos(e) {
      if (e.touches && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY }
      }
      return { x: e.clientX, y: e.clientY }
    },
    startDrag(e) {
      const pos = this.getClientPos(e)
      this.dragMoved = false
      this.dragging = true
      this.startX = pos.x
      this.startY = pos.y
      // 记录初始位置
      if (this.posX === null) {
        const rect = this.$refs.btnRef?.getBoundingClientRect()
        if (rect) {
          this.posX = rect.left
          this.posY = rect.top
        } else {
          this.posX = window.innerWidth - this.btnSize - 20
          this.posY = window.innerHeight - this.btnSize - 110
        }
      }
      this.dragStartX = this.posX
      this.dragStartY = this.posY
    },
    onDrag(e) {
      if (!this.dragging) return
      const pos = this.getClientPos(e)
      const dx = pos.x - this.startX
      const dy = pos.y - this.startY
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        this.dragMoved = true
      }
      this.posX = this.dragStartX + dx
      this.posY = this.dragStartY + dy
      this.clampPosition()
    },
    endDrag() {
      if (this.dragging) {
        this.dragging = false
        if (this.posX !== null) {
          savePos(this.posX, this.posY)
        }
      }
    },
    onClick(e) {
      // 拖拽过则不触发点击
      if (this.dragMoved) {
        this.dragMoved = false
        return
      }
      this.$emit('click')
    }
  }
}
</script>

<style scoped>
.ai-float-btn {
  position: fixed;
  bottom: 90px;
  right: 20px;
  z-index: 9998;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, #6dd5a8 0%, #3cb371 100%);
  box-shadow: 0 4px 16px rgba(60, 179, 113, 0.45);
  cursor: grab;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.25s, box-shadow 0.25s;
  user-select: none;
  -webkit-user-select: none;
  touch-action: none;
}
.ai-float-btn:active {
  cursor: grabbing;
}
.ai-float-btn:hover {
  transform: scale(1.08);
  box-shadow: 0 6px 24px rgba(60, 179, 113, 0.55);
}

.ai-float-icon {
  font-size: 26px;
  position: relative;
  z-index: 1;
  pointer-events: none;
}

.ai-float-pulse {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(109, 213, 168, 0.5);
  animation: fb-pulse 2s ease-in-out infinite;
  pointer-events: none;
}

@keyframes fb-pulse {
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50% { transform: scale(1.2); opacity: 0; }
}

/* 入场动画 */
.fb-float-enter-active {
  transition: all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
}
.fb-float-leave-active {
  transition: all 0.2s ease-in;
}
.fb-float-enter-from {
  opacity: 0;
  transform: translateY(30px) scale(0.5);
}
.fb-float-leave-to {
  opacity: 0;
  transform: translateY(20px) scale(0.7);
}

@media (max-width: 480px) {
  .ai-float-btn {
    bottom: 84px;
    right: 14px;
    width: 50px;
    height: 50px;
  }
  .ai-float-icon {
    font-size: 23px;
  }
}
</style>
