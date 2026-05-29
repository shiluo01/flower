<template>
  <footer class="footer-bar">
    <div class="footer-content">
      <div class="footer-col">
        <h4>🌸 花花星球</h4>
        <p>定制花束，传递每一份心意</p>
      </div>
      <div class="footer-col" v-if="!simple">
        <h4>联系我们</h4>
        <p>📞 12345678910</p>
      </div>
      <div class="footer-col" v-if="!simple">
        <h4>地址</h4>
        <p>📍 江西服装学院</p>
      </div>
    </div>
    <div class="footer-copy">
      © {{ currentYear }} 花花星球 版权所有 · 保留一切权利
    </div>
  </footer>
</template>

<script>
export default {
  props: {
    simple: { type: Boolean, default: false }
  },
  data() {
    return {
      currentYear: new Date().getFullYear()
    }
  }
}
</script>

<style scoped>
.footer-bar {
  background: #fff;
  border-top: 2px solid #ff6b81;
  padding: 20px 20px 12px;
  margin-top: 12px;
}
.footer-content {
  display: flex;
  justify-content: center;
  gap: 60px;
  max-width: 900px;
  margin: 0 auto 16px;
  flex-wrap: wrap;
  text-align: center;
}
.footer-col h4 {
  color: #ff6b81;
  font-size: 15px;
  margin-bottom: 6px;
}
.footer-col p {
  color: #666;
  font-size: 13px;
  line-height: 1.6;
}
.footer-copy {
  text-align: center;
  color: #999;
  font-size: 12px;
  padding-top: 10px;
  border-top: 1px solid #f0f0f0;
}

/* ====== 移动端适配 ====== */
@media (max-width: 768px) {
  .footer-bar { padding: 16px 12px 20px; }
  .footer-content {
    gap: 16px;
    flex-direction: column;
    align-items: center;
  }
  .footer-col { width: 100%; }
  .footer-col h4 { font-size: 14px; }
  .footer-col p { font-size: 12px; }
  .footer-copy { font-size: 11px; padding-bottom: 60px; }
}
</style>
