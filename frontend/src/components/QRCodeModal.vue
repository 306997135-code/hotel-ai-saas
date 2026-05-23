<template>
  <div class="modal" v-if="show">
    <div class="modal-content">
      <h3>房间二维码</h3>
      <img :src="qrDataUrl" alt="QR Code" />
      <button @click="download">下载</button>
      <button @click="$emit('close')">关闭</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { defineProps, defineEmits } from "vue";

const props = defineProps<{ show: boolean; qrDataUrl: string }>();
const emit = defineEmits(["close"]);

function download() {
  const a = document.createElement("a");
  a.href = props.qrDataUrl;
  a.download = "room-qrcode.png";
  a.click();
}
</script>

<style scoped>
.modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}
.modal-content {
  background: #fff;
  padding: 20px;
  border-radius: 6px;
  text-align: center;
}
</style>
