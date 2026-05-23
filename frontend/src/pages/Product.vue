<template>
  <Header />
  <section class="page-content">
    <h1>{{ $t('我们的产品') }}</h1>
    <p>{{ $t('AI 多语言客服，7×24小时为酒店客人服务。') }}</p>
    <router-link to="/pricing" class="cta">{{ $t('查看定价方案') }}</router-link>
  </section>
</template>

<script setup>
import Header from "../components/Header.vue";
</script>

<style scoped>
.page-content {
  min-height: 100vh;
  text-align: center;
  padding: 100px 20px;
  background-image: url('https://img0.baidu.com/it/u=3890291330,3134567890&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500');
  background-size: 80px 80px;
  background-repeat: repeat;
  background-color: #f9f5f0;
}

.page-content h1, .page-content p {
  background: rgba(255,255,255,0.85);
  display: inline-block;
  padding: 8px 16px;
  border-radius: 4px;
  margin: 8px 0;
}

.cta {
  margin-top: 20px;
  padding: 12px 24px;
  background: #0055aa;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
  display: inline-block;
}
</style>