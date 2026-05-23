<template>
  <div class="login-page">
    <h2>{{ $t("nav.login") }}</h2>
    <form @submit.prevent="onSubmit">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="password" type="password" placeholder="Password" required />
      <button type="submit">{{ $t("nav.login") }}</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { useAuthStore } from "../store";

const email = ref("");
const password = ref("");
const auth = useAuthStore();

async function onSubmit() {
  try {
    await auth.login(email.value, password.value);
    // 登录成功跳转后台
    window.location.href = "/dashboard";
  } catch (e) {
    alert("登录失败");
  }
}
</script>

<style scoped>
.login-page {
  max-width: 400px;
  margin: 80px auto;
}
input {
  display: block;
  width: 100%;
  margin: 10px 0;
  padding: 8px;
}
button {
  padding: 10px 20px;
}
</style>
