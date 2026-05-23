<template>
  <select v-model="lang" @change="switchLang">
    <option value="en">English</option>
    <option value="zh">中文</option>
    <option value="th">ไทย</option>
  </select>
</template>

<script setup lang="ts">
import { ref } from "vue";
import { i18n } from "../i18n";
import { useAuthStore } from "../store";

const auth = useAuthStore();
const lang = ref(auth.language);

function switchLang() {
  i18n.global.locale.value = lang.value;
  auth.setLanguage(lang.value);
}
</script>

<style scoped>
select {
  padding: 4px;
}
</style>
