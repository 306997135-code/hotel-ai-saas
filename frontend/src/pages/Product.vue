<template>
  <Header />
  <div class="container">
    <h2>产品功能</h2>
    <ul>
      <li>多语言官网 + 后台</li>
      <li>客房专属二维码，一键生成</li>
      <li>WebSocket 实时双向翻译</li>
      <li>内置 Llama 大模型或自备模型</li>
      <li>细粒度账号与权限管理</li>
      <li>30 天免费试用、灵活计费</li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 40px auto;
  padding: 0 20px;
}
</style>
