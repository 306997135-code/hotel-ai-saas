<template>
  <div class="room-manager-page">
    <h1>{{ $t('房间管理') }}</h1>
    <table class="room-table">
      <thead>
        <tr>
          <th>{{ $t('房号') }}</th>
          <th>{{ $t('状态') }}</th>
          <th>{{ $t('操作') }}</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>101</td>
          <td>{{ $t('已入住') }}</td>
          <td><button>{{ $t('详情') }}</button></td>
        </tr>
        <tr>
          <td>102</td>
          <td>{{ $t('空闲') }}</td>
          <td><button>{{ $t('详情') }}</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
</script>

<style scoped>
.room-manager-page {
  min-height: 100vh;
  padding: 20px;
  background-image: url('https://img0.baidu.com/it/u=3890291330,3134567890&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500');
  background-size: 80px 80px;
  background-repeat: repeat;
  background-color: #f9f5f0;
}

.room-manager-page h1 {
  background: rgba(255,255,255,0.9);
  display: inline-block;
  padding: 8px 16px;
  border-radius: 4px;
}

.room-table {
  width: 100%;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  padding: 15px;
  margin-top: 20px;
}

th, td {
  padding: 10px;
  text-align: center;
  border-bottom: 1px solid #eee;
}

button {
  padding: 5px 15px;
  background: #0055aa;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>