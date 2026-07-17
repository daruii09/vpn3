<template>
  <view class="page">
    <view class="publish-header">
      <text class="publish-title">发布信息</text>
      <text class="publish-desc">选择发布类型</text>
    </view>
    <view class="publish-grid">
      <view class="publish-item" v-for="item in publishTypes" :key="item.name" @tap="onPublishTap(item)">
        <view class="publish-icon">
          <text class="icon-emoji">{{ item.icon }}</text>
        </view>
        <text class="publish-name">{{ item.name }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const publishTypes = [
  { name: '招工信息', icon: '💼' },
  { name: '租车信息', icon: '🚗' },
  { name: '二手交易', icon: '♻️' },
  { name: '房屋转让', icon: '🏠' },
  { name: '商家入驻', icon: '🏪' },
  { name: '其他信息', icon: '📝' }
]

const onPublishTap = (item) => {
  uni.showToast({ title: `${item.name}发布功能开发中`, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;
}

.publish-header {
  padding: 40rpx 30rpx;
  background: #ffffff;
}

.publish-title {
  font-size: 40rpx;
  font-weight: bold;
  color: #333333;
  display: block;
  margin-bottom: 10rpx;
}

.publish-desc {
  font-size: 28rpx;
  color: #999999;
}

.publish-grid {
  display: flex;
  flex-wrap: wrap;
  padding: 20rpx;
}

.publish-item {
  width: 33.33%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40rpx 0;
}

.publish-icon {
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #07c160 0%, #06ad56 100%);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16rpx;
}

.icon-emoji {
  font-size: 48rpx;
}

.publish-name {
  font-size: 26rpx;
  color: #333333;
}
</style>
