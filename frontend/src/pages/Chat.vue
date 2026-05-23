<template>
  <Header />
  <div class="chat-page">
    <div class="messages">
      <div v-for="msg in messages" :key="msg.id" :class="msg.sender">
        <span class="content">{{ msg.content }}</span>
        <span class="time">{{ formatTime(msg.timestamp) }}</span>
      </div>
    </div>

    <div class="input-area">
      <input v-model="input" @keydown.enter="send" placeholder="Type a message…" />
      <button @click="send">{{ $t("chat.send") }}</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import Header from "../components/Header.vue";
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useRoute } from "vue-router";
import { useAuthStore } from "../store";

const route = useRoute();
const auth = useAuthStore();

const hotelId = route.query.hotelId as string;
const roomId = route.query.roomId as string;

const ws = ref<WebSocket | null>(null);
const messages = ref<any[]>([]);
const input = ref("");

function formatTime(ts: number) {
  return new Date(ts).toLocaleTimeString();
}

function append(sender: string, content: string) {
  messages.value.push({
    id: Date.now() + Math.random(),
    sender,
    content,
    timestamp: Date.now(),
  });
}

function send() {
  if (!input.value.trim() || !ws.value) return;
  const payload = { type: "user_msg", content: input.value.trim() };
  ws.value.send(JSON.stringify(payload));
  append("me", input.value);
  input.value = "";
}

onMounted(() => {
  const wsUrl = new URL(import.meta.env.VITE_API_BASE_URL.replace("/api", ""));
  wsUrl.protocol = wsUrl.protocol === "https:" ? "wss:" : "ws:";
  wsUrl.pathname = "/ws";
  wsUrl.searchParams.set("hotelId", hotelId);
  wsUrl.searchParams.set("roomId", roomId);
  wsUrl.searchParams.set("token", auth.token); // 若为空则为匿名访客

  ws.value = new WebSocket(wsUrl.toString());

  ws.value.onmessage = (ev) => {
    const data = JSON.parse(ev.data);
    if (data.type === "bot_msg") {
      append("bot", data.content);
    }
  };
  ws.value.onopen = () => console.log("WebSocket connected");
  ws.value.onclose = () => console.log("WebSocket closed");
});

onBeforeUnmount(() => {
  ws.value?.close();
});
</script>

<style scoped>
.chat-page { height: 100vh; display: flex; flex-direction: column; }
.messages { flex: 1; overflow-y: auto; padding: 10px; }
.me { text-align: right; color: blue; }
.bot { text-align: left; color: green; }
.content { display: inline-block; background: #f0f0f0; padding: 6px 10px; border-radius: 6px; }
.time { font-size: 0.7em; margin-left: 4px; color: #888; }
.input-area { display: flex; }
input { flex: 1; padding: 8px; }
button { padding: 8px 12px; }
</style>
