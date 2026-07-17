<template>
  <view class="page">
    <view class="user-section">
      <view class="user-info">
        <view class="avatar">
          <text class="avatar-text">👤</text>
        </view>
        <view class="user-detail">
          <text class="user-name">点击登录</text>
          <text class="user-desc">登录后享受更多服务</text>
        </view>
      </view>
    </view>

    <view class="menu-section card">
      <view class="menu-item" v-for="item in menuList" :key="item.name" @tap="onMenuTap(item)">
        <view class="menu-left">
          <text class="menu-icon">{{ item.icon }}</text>
          <text class="menu-name">{{ item.name }}</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>

    <view class="menu-section card">
      <view class="menu-item" v-for="item in menuList2" :key="item.name" @tap="onMenuTap(item)">
        <view class="menu-left">
          <text class="menu-icon">{{ item.icon }}</text>
          <text class="menu-name">{{ item.name }}</text>
        </view>
        <text class="menu-arrow">></text>
      </view>
    </view>
  </view>
</template>

<script setup>
const menuList = [
  { name: '我的订单', icon: '📋' },
  { name: '我的发布', icon: '📝' },
  { name: '我的收藏', icon: '⭐' },
  { name: '地址管理', icon: '📍' }
]

const menuList2 = [
  { name: '联系客服', icon: '📞' },
  { name: '关于我们', icon: 'ℹ️' },
  { name: '设置', icon: '⚙️' }
]

const onMenuTap = (item) => {
  uni.showToast({ title: `${item.name}功能开发中`, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;
}

.user-section {
  background: linear-gradient(135deg, #07c160 0%, #06ad56 100%);
  padding: 60rpx 30rpx 80rpx;
}

.user-info {
  display: flex;
  align-items: center;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.avatar-text {
  font-size: 60rpx;
}

.user-detail {
  display: flex;
  flex-direction: column;
}

.user-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #ffffff;
  margin-bottom: 8rpx;
}

.user-desc {
  font-size: 26rpx;
  color: rgba(255, 255, 255, 0.8);
}

.menu-section {
  margin: -40rpx 24rpx 20rpx;
  background: #ffffff;
  border-radius: 20rpx;
  overflow: hidden;
}

.menu-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 30rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-left {
  display: flex;
  align-items: center;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 20rpx;
}

.menu-name {
  font-size: 30rpx;
  color: #333333;
}

.menu-arrow {
  font-size: 28rpx;
  color: #cccccc;
}
</style>
