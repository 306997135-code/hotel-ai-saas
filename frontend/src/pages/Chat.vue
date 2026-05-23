<template>
  <div class="chat-page">
    <div class="chat-box">
      <div class="chat-message system">
        <p>{{ $t('客服已上线，有什么可以帮您？') }}</p>
      </div>
      <div class="chat-message user">
        <p>{{ $t('请问早餐时间是几点？') }}</p>
      </div>
    </div>
    <div class="chat-input">
      <input type="text" v-model="message" :placeholder="$t('输入消息...')" />
      <button @click="sendMessage">{{ $t('发送') }}</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const message = ref('');

const sendMessage = () => {
  alert(message.value);
  message.value = '';
};
</script>

<style scoped>
.chat-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-image: url('https://img0.baidu.com/it/u=3890291330,3134567890&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500');
  background-size: 80px 80px;
  background-repeat: repeat;
  background-color: #f9f5f0;
}

.chat-box {
  flex: 1;
  background: rgba(255, 255, 255, 0.9);
  margin: 20px;
  border-radius: 8px;
  padding: 20px;
  overflow-y: auto;
}

.chat-message {
  margin: 10px 0;
}

.chat-message.system p {
  background: #e6e6e6;
  display: inline-block;
  padding: 8px 12px;
  border-radius: 12px;
}

.chat-message.user {
  text-align: right;
}

.chat-message.user p {
  background: #0055aa;
  color: #fff;
  display: inline-block;
  padding: 8px 12px;
  border-radius: 12px;
}

.chat-input {
  display: flex;
  padding: 10px 20px;
  background: rgba(255, 255, 255, 0.9);
}

.chat-input input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-right: 10px;
}

.chat-input button {
  padding: 10px 20px;
  background: #0055aa;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>