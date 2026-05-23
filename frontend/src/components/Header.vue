<template>
  <header class="site-header">
    <nav>
      <router-link to="/">{{ $t("nav.home") }}</router-link>
      <router-link to="/product">{{ $t("nav.product") }}</router-link>
      <router-link to="/pricing">{{ $t("nav.pricing") }}</router-link>
      <router-link to="/help">{{ $t("nav.help") }}</router-link>
      <router-link to="/about">{{ $t("nav.about") }}</router-link>
      <router-link v-if="!auth.user" to="/login">{{ $t("nav.login") }}</router-link>
      <span v-else @click="logout" class="logout">{{ $t("nav.logout") }}</span>
    </nav>

    <LanguageSwitcher />
  </header>
</template>

<script setup lang="ts">
import { useAuthStore } from "../store";
import LanguageSwitcher from "./LanguageSwitcher.vue";

const auth = useAuthStore();

function logout() {
  auth.logout();
  window.location.href = "/";
}
</script>

<style scoped>
.site-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #003366;
  color: #fff;
  padding: 10px 20px;
}
nav a {
  margin-right: 15px;
  color: #fff;
  text-decoration: none;
}
.logout {
  cursor: pointer;
  margin-left: 15px;
}
</style>
