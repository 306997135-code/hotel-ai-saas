<template>
  <div class="login-page">
    <div class="login-box">
      <h1>{{ $t('酒店前台管理系统') }}</h1>
      <input type="text" v-model="username" :placeholder="$t('前台账号')" />
      <input type="password" v-model="password" :placeholder="$t('密码')" />
      <button @click="handleLogin">{{ $t('登录') }}</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const username = ref('');
const password = ref('');
const router = useRouter();

const handleLogin = () => {
  router.push('/dashboard');
};
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-image: url('https://img0.baidu.com/it/u=3890291330,3134567890&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500');
  background-size: 80px 80px;
  background-repeat: repeat;
  background-color: #f9f5f0;
}

.login-box {
  background: rgba(255, 255, 255, 0.9);
  padding: 40px;
  border-radius: 8px;
  text-align: center;
}

input {
  display: block;
  width: 250px;
  margin: 15px auto;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

button {
  padding: 10px 30px;
  background: #0055aa;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>