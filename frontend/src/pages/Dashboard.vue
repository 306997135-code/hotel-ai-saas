<template>
  <div class="dashboard-page">
    <header class="dashboard-header">
      <h1>{{ $t('管理后台') }}</h1>
    </header>
    <div class="dashboard-content">
      <div class="card">
        <h3>{{ $t('今日订单') }}</h3>
        <p>12</p>
      </div>
      <div class="card">
        <h3>{{ $t('在线客服') }}</h3>
        <p>5</p>
      </div>
    </div>
  </div>
</template>

<script setup>
</script>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  padding: 20px;
  background-image: url('https://img0.baidu.com/it/u=3890291330,3134567890&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500');
  background-size: 80px 80px;
  background-repeat: repeat;
  background-color: #f9f5f0;
}

.dashboard-header {
  background: rgba(255, 255, 255, 0.9);
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 20px;
}

.dashboard-content {
  display: flex;
  gap: 20px;
}

.card {
  background: rgba(255, 255, 255, 0.9);
  padding: 20px;
  border-radius: 8px;
  width: 150px;
  text-align: center;
}
</style>