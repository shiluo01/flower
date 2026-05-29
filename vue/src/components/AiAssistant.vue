<template>
  <transition name="ai-fade">
    <div v-if="visible" class="ai-overlay" @click.self="close">
      <div class="ai-panel" :class="{ 'ai-expanded': isExpanded }">
        <!-- 头部 -->
        <div class="ai-header">
          <div class="ai-header-left">
            <div class="ai-avatar">🌸</div>
            <div>
              <div class="ai-name">花花</div>
              <div class="ai-status">在线 · AI 花艺助手</div>
            </div>
          </div>
          <div class="ai-header-actions">
            <button class="ai-btn-icon" @click="toggleExpand" :title="isExpanded ? '收起' : '放大'">
              {{ isExpanded ? '▬' : '□' }}
            </button>
            <button class="ai-btn-icon" @click="close" title="关闭">✕</button>
          </div>
        </div>

        <!-- 消息区域 -->
        <div class="ai-body" ref="bodyRef">
          <div v-for="(msg, i) in messages" :key="i" class="ai-msg-wrap" :class="msg.role">
            <div class="ai-bubble" :class="msg.role">
              <span v-if="msg.role === 'assistant'" class="ai-bubble-avatar">🌸</span>
              <div class="ai-bubble-text" v-html="formatText(msg.content)"></div>
            </div>
          </div>

          <!-- 打字动画 -->
          <div v-if="typing" class="ai-msg-wrap assistant">
            <div class="ai-bubble assistant">
              <span class="ai-bubble-avatar">🌸</span>
              <div class="ai-typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>

          <!-- 快捷提问 -->
          <div v-if="quickQuestions.length && messages.length <= 1" class="ai-quick-section">
            <div class="ai-quick-title">💡 你可以问我：</div>
            <button
              v-for="(q, i) in quickQuestions"
              :key="i"
              class="ai-quick-btn"
              @click="sendQuick(q)"
            >{{ q }}</button>
          </div>
        </div>

        <!-- 输入区域 -->
        <div class="ai-footer">
          <input
            ref="inputRef"
            v-model="input"
            class="ai-input"
            placeholder="输入你的问题，花花帮你解答…"
            @keyup.enter="send"
            :disabled="typing"
          />
          <button class="ai-send-btn" @click="send" :disabled="!input.trim() || typing">
            <span v-if="!typing">发送</span>
            <span v-else>…</span>
          </button>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import { aiApi } from '@/api/index'

export default {
  name: 'AiAssistant',
  props: {
    modelValue: { type: Boolean, default: false }
  },
  emits: ['update:modelValue'],
  data() {
    return {
      messages: [],
      input: '',
      typing: false,
      quickQuestions: [],
      isExpanded: false,
      userId: 'guest_' + Date.now()
    }
  },
  computed: {
    visible() { return this.modelValue }
  },
  watch: {
    visible(val) {
      if (val) {
        this.$nextTick(() => {
          this.initChat()
          if (this.$refs.inputRef) this.$refs.inputRef.focus()
        })
      }
    }
  },
  methods: {
    close() {
      this.$emit('update:modelValue', false)
    },
    toggleExpand() {
      this.isExpanded = !this.isExpanded
      this.$nextTick(() => this.scrollToBottom())
    },
    async initChat() {
      if (this.messages.length === 0) {
        try {
          const res = await aiApi.welcome()
          this.messages.push({ role: 'assistant', content: res.data.reply })
        } catch {
          this.messages.push({ role: 'assistant', content: '嗨！我是花花 🌸，有什么可以帮你的？' })
        }
        this.loadQuickQuestions()
      }
      this.$nextTick(() => this.scrollToBottom())
    },
    async loadQuickQuestions() {
      try {
        const res = await aiApi.quickQuestions()
        this.quickQuestions = res.data.questions
      } catch { /* ignore */ }
    },
    sendQuick(question) {
      this.input = question
      this.send()
    },
    async send() {
      const text = this.input.trim()
      if (!text || this.typing) return

      this.messages.push({ role: 'user', content: text })
      this.input = ''
      this.typing = true
      this.$nextTick(() => this.scrollToBottom())

      try {
        const res = await aiApi.chat(this.userId, text)
        this.messages.push({ role: 'assistant', content: res.data.reply })
      } catch {
        this.messages.push({ role: 'assistant', content: '抱歉，花花暂时开小差了～请稍后再试 🌸' })
      } finally {
        this.typing = false
        this.$nextTick(() => this.scrollToBottom())
      }
    },
    scrollToBottom() {
      const el = this.$refs.bodyRef
      if (el) el.scrollTop = el.scrollHeight
    },
    formatText(text) {
      if (!text) return ''
      return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>')
    }
  }
}
</script>

<style scoped>
/* ── 遮罩层 ── */
.ai-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(0, 0, 0, 0.35);
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 16px;
}

/* ── 对话面板 ── */
.ai-panel {
  width: 380px;
  max-width: calc(100vw - 32px);
  height: 520px;
  max-height: calc(100vh - 120px);
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 8px 40px rgba(0, 0, 0, 0.18);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: width 0.3s, height 0.3s;
}

.ai-panel.ai-expanded {
  width: 600px;
  height: 680px;
}

/* ── 头部 ── */
.ai-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: linear-gradient(135deg, #f8a5c2 0%, #e8789a 100%);
  color: #fff;
  flex-shrink: 0;
}
.ai-header-left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.ai-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
}
.ai-name {
  font-size: 16px;
  font-weight: 600;
}
.ai-status {
  font-size: 11px;
  opacity: 0.85;
}
.ai-header-actions {
  display: flex;
  gap: 4px;
}
.ai-btn-icon {
  width: 30px;
  height: 30px;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}
.ai-btn-icon:hover {
  background: rgba(255, 255, 255, 0.35);
}

/* ── 消息区域 ── */
.ai-body {
  flex: 1;
  overflow-y: auto;
  padding: 14px;
  background: #fdf2f5;
  scroll-behavior: smooth;
}
.ai-body::-webkit-scrollbar {
  width: 5px;
}
.ai-body::-webkit-scrollbar-thumb {
  background: #e8b4c0;
  border-radius: 10px;
}

.ai-msg-wrap {
  margin-bottom: 12px;
}
.ai-msg-wrap.user {
  display: flex;
  justify-content: flex-end;
}

.ai-bubble {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  max-width: 85%;
}
.ai-bubble.user {
  flex-direction: row-reverse;
}
.ai-bubble-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #f8a5c2;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.ai-bubble-text {
  padding: 10px 14px;
  border-radius: 16px;
  font-size: 14px;
  line-height: 1.65;
  word-break: break-word;
}
.ai-bubble.assistant .ai-bubble-text {
  background: #fff;
  color: #444;
  border-top-left-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}
.ai-bubble.user .ai-bubble-text {
  background: linear-gradient(135deg, #f8a5c2, #e8789a);
  color: #fff;
  border-top-right-radius: 4px;
}

/* ── 打字动画 ── */
.ai-typing {
  display: flex;
  gap: 4px;
  align-items: center;
  padding: 14px 18px;
  background: #fff;
  border-radius: 16px;
  border-top-left-radius: 4px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}
.ai-typing span {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #e8b4c0;
  animation: ai-bounce 1.2s infinite ease-in-out both;
}
.ai-typing span:nth-child(1) { animation-delay: -0.32s; }
.ai-typing span:nth-child(2) { animation-delay: -0.16s; }
.ai-typing span:nth-child(3) { animation-delay: 0s; }

@keyframes ai-bounce {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
  40% { transform: scale(1); opacity: 1; }
}

/* ── 快捷提问 ── */
.ai-quick-section {
  margin-top: 8px;
}
.ai-quick-title {
  font-size: 12px;
  color: #aaa;
  margin-bottom: 8px;
}
.ai-quick-btn {
  display: inline-block;
  margin: 0 6px 6px 0;
  padding: 6px 12px;
  border: 1px solid #f0c0d0;
  border-radius: 20px;
  background: #fff;
  color: #c06080;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}
.ai-quick-btn:hover {
  background: #f8a5c2;
  color: #fff;
  border-color: #f8a5c2;
}

/* ── 输入区域 ── */
.ai-footer {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  border-top: 1px solid #f5e0e0;
  background: #fff;
  flex-shrink: 0;
}
.ai-input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #f0c0d0;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
  background: #fdf2f5;
}
.ai-input:focus {
  border-color: #e8789a;
}
.ai-input::placeholder {
  color: #ccc;
}
.ai-send-btn {
  padding: 10px 18px;
  border: none;
  border-radius: 24px;
  background: linear-gradient(135deg, #f8a5c2, #e8789a);
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s;
  white-space: nowrap;
}
.ai-send-btn:hover:not(:disabled) {
  opacity: 0.88;
}
.ai-send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* ── 过渡动画 ── */
.ai-fade-enter-active, .ai-fade-leave-active {
  transition: opacity 0.25s;
}
.ai-fade-enter-active .ai-panel, .ai-fade-leave-active .ai-panel {
  transition: transform 0.25s ease;
}
.ai-fade-enter-from, .ai-fade-leave-to {
  opacity: 0;
}
.ai-fade-enter-from .ai-panel {
  transform: translateY(40px) scale(0.95);
}
.ai-fade-leave-to .ai-panel {
  transform: translateY(20px) scale(0.98);
}

/* ── 移动端适配 ── */
@media (max-width: 480px) {
  .ai-overlay {
    padding: 0;
    align-items: flex-end;
    justify-content: center;
  }
  .ai-panel {
    width: 100%;
    max-width: 100%;
    height: 100%;
    max-height: 100%;
    border-radius: 0;
  }
  .ai-panel.ai-expanded {
    width: 100%;
    height: 100%;
  }
  .ai-bubble {
    max-width: 88%;
  }
}
</style>
