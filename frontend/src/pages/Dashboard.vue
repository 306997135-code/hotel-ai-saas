<template>
  <Header />
  <div class="dashboard">
    <h1>{{ $t("hotel.dashboard") }}</h1>

    <div v-if="hotel">
      <p>酒店名称：{{ hotel.name }}</p>
      <p>当前套餐：{{ subscription?.plan }}</p>
      <p>模型模式：{{ subscription?.modelMode }}</p>
    </div>

    <router-link to="/rooms">{{ $t("hotel.rooms") }}</router-link>
  </div>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
import { onMounted, ref } from "vue";
import axios from "axios";
import { useAuthStore } from "../store";

const auth = useAuthStore();
const hotel = ref<any>(null);
const subscription = ref<any>(null);

onMounted(async () => {
  const res = await axios.get(
    `${import.meta.env.VITE_API_BASE_URL}/hotel/me`,
    { headers: { Authorization: `Bearer ${auth.token}` } }
  );
  hotel.value = res.data.hotel;
  subscription.value = res.data.hotel.subscription;
});
</script>

<style scoped>
.dashboard { padding: 20px; }
</style>
