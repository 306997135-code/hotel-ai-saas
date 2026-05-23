<template>
  <Header />
  <div class="container">
    <h2>套餐报价</h2>

    <h3>模式 A（平台内置 Llama）</h3>
    <table>
      <tr><th>客房规模</th><th>月付单价</th></tr>
      <tr><td>1-20 间</td><td>$5.5/间/月</td></tr>
      <tr><td>21-80 间</td><td>$5.2/间/月</td></tr>
      <tr><td>81 间以上</td><td>$4.9/间/月</td></tr>
    </table>

    <h3>模式 B（自备第三方模型）</h3>
    <table>
      <tr><th>客房规模</th><th>月付单价</th></tr>
      <tr><td>1-20 间</td><td>$2.0/间/月</td></tr>
      <tr><td>21-80 间</td><td>$1.8/间/月</td></tr>
      <tr><td>81 间以上</td><td>$1.6/间/月</td></tr>
    </table>

    <router-link to="/login" class="cta">立即注册</router-link>
  </div>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
</script>

<style scoped>
.container { max-width: 900px; margin: 40px auto; }
table { width: 100%; border-collapse: collapse; margin: 20px 0; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
.cta {
  display: inline-block;
  margin-top: 20px;
  padding: 10px 20px;
  background: #0055aa;
  color: #fff;
  text-decoration: none;
  border-radius: 4px;
}
</style>
