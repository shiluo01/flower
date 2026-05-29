import { createApp, h } from 'vue'

const ToastComp = {
  props: { msg: String, type: { type: String, default: 'success' } },
  template: `<div class="toast toast-{{type}}">{{ msg }}</div>`
}

export default {
  install(app) {
    let container = document.getElementById('toast-container')
    if (!container) {
      container = document.createElement('div')
      container.id = 'toast-container'
      document.body.appendChild(container)
    }

    const style = document.createElement('style')
    style.textContent = `
      #toast-container {
        position: fixed; top: 20px; left: 50%; transform: translateX(-50%);
        z-index: 9999; display: flex; flex-direction: column; gap: 8px;
        pointer-events: none;
      }
      .toast {
        padding: 12px 24px; border-radius: 6px; color: white; font-size: 14px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2); animation: toastIn 0.3s ease;
        pointer-events: auto; text-align: center; white-space: nowrap;
      }
      .toast-success { background: #2ed573; }
      .toast-error { background: #ff4757; }
      .toast-warn { background: #ffa502; }
      @keyframes toastIn { from { opacity: 0; transform: translateY(-20px); } to { opacity: 1; transform: translateY(0); } }
    `
    document.head.appendChild(style)

    app.config.globalProperties.$toast = (msg, type = 'success', duration = 2000) => {
      const el = document.createElement('div')
      el.className = `toast toast-${type}`
      el.textContent = msg
      container.appendChild(el)
      setTimeout(() => {
        el.style.opacity = '0'
        el.style.transition = 'opacity 0.3s'
        setTimeout(() => el.remove(), 300)
      }, duration)
    }
  }
}
