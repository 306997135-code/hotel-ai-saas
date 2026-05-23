<template>
  <Header />
  <div class="room-manager">
    <h2>{{ $t("hotel.rooms") }}</h2>

    <div class="add-room">
      <input v-model="newRoomNumber" placeholder="Room number" />
      <button @click="addRoom">Add</button>
    </div>

    <table>
      <tr>
        <th>Room</th>
        <th>QR Code</th>
        <th>Actions</th>
      </tr>
      <tr v-for="room in rooms" :key="room.id">
        <td>{{ room.number }}</td>
        <td v-if="room.qrCode"><img :src="room.qrCode.dataUrl" width="120" /></td>
        <td v-else>-</td>
        <td>
          <button @click="generateQR(room.id)" :disabled="room.qrCode">
            {{ room.qrCode ? "Generated" : "Generate QR" }}
          </button>
        </td>
      </tr>
    </table>
  </div>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
import { ref, onMounted } from "vue";
import axios from "axios";
import { useAuthStore } from "../store";

const auth = useAuthStore();
const rooms = ref<any[]>([]);
const newRoomNumber = ref("");

async function loadRooms() {
  const res = await axios.get(
    `${import.meta.env.VITE_API_BASE_URL}/room`,
    { headers: { Authorization: `Bearer ${auth.token}` } }
  );
  rooms.value = res.data.rooms;
}
async function addRoom() {
  if (!newRoomNumber.value) return;
  await axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/room`,
    { number: newRoomNumber.value },
    { headers: { Authorization: `Bearer ${auth.token}` } }
  );
  newRoomNumber.value = "";
  loadRooms();
}
async function generateQR(roomId: string) {
  const res = await axios.post(
    `${import.meta.env.VITE_API_BASE_URL}/qr/${roomId}`,
    {},
    { headers: { Authorization: `Bearer ${auth.token}` } }
  );
  const target = rooms.value.find((r) => r.id === roomId);
  if (target) target.qrCode = { dataUrl: res.data.qrCode };
}
onMounted(loadRooms);
</script>

<style scoped>
.room-manager { padding: 20px; }
table { width: 100%; border-collapse: collapse; margin-top: 20px; }
th, td { border: 1px solid #ddd; padding: 8px; text-align: center; }
.add-room { margin-bottom: 20px; }
</style>
