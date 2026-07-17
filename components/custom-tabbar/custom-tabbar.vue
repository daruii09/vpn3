<template>
  <view class="custom-tabbar">
    <view class="tabbar-mask"></view>
    <view class="tabbar-content">
      <view 
        class="tab-item" 
        v-for="(item, index) in tabList" 
        :key="index"
        :class="{ active: currentIndex === index, 'center-item': index === 2 }"
        @tap="switchTab(item, index)"
      >
        <view v-if="index === 2" class="center-btn">
          <text class="center-icon">+</text>
        </view>
        <view v-else class="tab-icon-wrap">
          <text class="tab-emoji">{{ item.icon }}</text>
          <view class="badge" v-if="item.badge">{{ item.badge }}</view>
        </view>
        <text class="tab-text" v-if="index !== 2">{{ item.text }}</text>
        <text class="tab-text center-text" v-if="index === 2">{{ item.text }}</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  selected: {
    type: Number,
    default: 0
  }
})

const currentIndex = ref(props.selected)

const tabList = [
  { text: '首页', icon: '🏠', pagePath: '/pages/index/index' },
  { text: '订单', icon: '📋', pagePath: '/pages/order/order' },
  { text: '发布', icon: '', pagePath: '/pages/publish/publish' },
  { text: '消息', icon: '💬', pagePath: '/pages/message/message', badge: 3 },
  { text: '我的', icon: '👤', pagePath: '/pages/mine/mine' }
]

const switchTab = (item, index) => {
  currentIndex.value = index
  uni.switchTab({ url: item.pagePath })
}
</script>

<style lang="scss" scoped>
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 999;
}

.tabbar-mask {
  height: env(safe-area-inset-bottom);
  background: #ffffff;
}

.tabbar-content {
  height: 100rpx;
  background: #ffffff;
  display: flex;
  align-items: center;
  justify-content: space-around;
  box-shadow: 0 -2rpx 20rpx rgba(0, 0, 0, 0.06);
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
}

.tab-icon-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tab-emoji {
  font-size: 44rpx;
  opacity: 0.6;
}

.active .tab-emoji {
  opacity: 1;
}

.badge {
  position: absolute;
  top: -10rpx;
  right: -16rpx;
  background: #ff4d4f;
  color: #ffffff;
  font-size: 20rpx;
  min-width: 32rpx;
  height: 32rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8rpx;
}

.tab-text {
  font-size: 22rpx;
  color: #999999;
  margin-top: 6rpx;
}

.active .tab-text {
  color: #07c160;
}

.center-item {
  position: relative;
}

.center-btn {
  position: absolute;
  top: -50rpx;
  width: 100rpx;
  height: 100rpx;
  background: linear-gradient(135deg, #07c160 0%, #06ad56 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(7, 193, 96, 0.4);
  border: 6rpx solid #ffffff;
}

.center-icon {
  font-size: 56rpx;
  color: #ffffff;
  font-weight: 300;
  line-height: 1;
}

.center-text {
  margin-top: 56rpx;
  color: #07c160;
}
</style>
