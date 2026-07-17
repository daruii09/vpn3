<template>
  <view class="page">
    <view class="page-header">
      <text class="header-title">同城服务 · 便捷生活</text>
    </view>

    <view class="service-list">
      <view class="service-card" v-for="(item, index) in serviceList" :key="index" @tap="onServiceTap(item)">
        <view class="service-info">
          <text class="service-name">{{ item.name }}</text>
          <text class="service-desc">{{ item.desc }}</text>
          <view class="service-btn-wrap">
            <view 
              class="service-btn" 
              :class="{ 'btn-gray': item.disabled, 'btn-orange': item.btnType === 'orange', 'btn-green': item.btnType === 'green' }"
            >
              {{ item.btnText }}
            </view>
            <view class="service-tag" v-if="item.tag">{{ item.tag }}</view>
          </view>
        </view>
        <view class="service-icon-wrap">
          <text class="service-emoji">{{ item.icon }}</text>
        </view>
      </view>
    </view>

    <view class="vip-banner">
      <view class="vip-left">
        <view class="vip-text">
          <text class="vip-title">办会员</text>
          <text class="vip-desc">尊享特权 优惠多多</text>
        </view>
      </view>
      <view class="vip-btn">敬请期待</view>
    </view>

    <view class="bottom-safe"></view>
  </view>
</template>

<script setup>
const serviceList = [
  { 
    name: '想吃啥', 
    desc: '美食外卖 跑腿代买', 
    icon: '🍜', 
    btnText: '去下单', 
    btnType: 'orange',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #fff8f0 0%, #ffecd2 100%)'
  },
  { 
    name: '买东西', 
    desc: '代买代购 多退少补', 
    icon: '🛒', 
    btnText: '去下单', 
    btnType: 'orange',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #fef6f6 0%, #ffe8e8 100%)'
  },
  { 
    name: '取快递', 
    desc: '驿站代取 1元/单', 
    icon: '📦', 
    btnText: '去下单', 
    btnType: 'green',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
  },
  { 
    name: '叫个车', 
    desc: '滴滴/花小猪打车', 
    icon: '🚗', 
    btnText: '去叫车', 
    btnType: 'green',
    disabled: false,
    tag: '紧急送医',
    bgGradient: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)'
  },
  { 
    name: '陪护就医', 
    desc: '专业护工 安心陪护', 
    icon: '👵', 
    btnText: '即将上线', 
    btnType: 'gray',
    disabled: true,
    bgGradient: 'linear-gradient(135deg, #faf5ff 0%, #f3e8ff 100%)'
  },
  { 
    name: '上门洗车', 
    desc: '专业洗车 上门服务', 
    icon: '🚙', 
    btnText: '即将上线', 
    btnType: 'gray',
    disabled: true,
    bgGradient: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)'
  },
  { 
    name: '找住宿', 
    desc: '酒店民宿 便捷预订', 
    icon: '🏨', 
    btnText: '去预订', 
    btnType: 'green',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #fef7ed 0%, #ffedd5 100%)'
  },
  { 
    name: '游三都', 
    desc: '景点指南 一键导航', 
    icon: '🗺️', 
    btnText: '去查看', 
    btnType: 'green',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #ecfeff 0%, #cffafe 100%)'
  },
  { 
    name: '买特产', 
    desc: '本地特产 品质好物', 
    icon: '🍯', 
    btnText: '去选购', 
    btnType: 'green',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)'
  },
  { 
    name: '万能帮手', 
    desc: '生活帮手 省心省力', 
    icon: '👷', 
    btnText: '即将上线', 
    btnType: 'gray',
    disabled: true,
    bgGradient: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)'
  },
  { 
    name: '便民信息', 
    desc: '信息发布 便民互助', 
    icon: '📢', 
    btnText: '去发布', 
    btnType: 'green',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)'
  },
  { 
    name: '商家曝光', 
    desc: '提升曝光 吸引客流', 
    icon: '📈', 
    btnText: '去推广', 
    btnType: 'green',
    disabled: false,
    bgGradient: 'linear-gradient(135deg, #fefce8 0%, #fef9c3 100%)'
  }
]

const onServiceTap = (item) => {
  if (item.disabled) {
    uni.showToast({ title: '即将上线，敬请期待', icon: 'none' })
    return
  }
  uni.showToast({ title: `${item.name}功能开发中`, icon: 'none' })
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;
}

.page-header {
  padding: 30rpx;
}

.header-title {
  font-size: 30rpx;
  color: #666666;
}

.service-list {
  padding: 0 24rpx;
}

.service-card {
  background: #ffffff;
  border-radius: 20rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.service-card::before {
  content: '';
  position: absolute;
  top: 0;
  right: 0;
  width: 200rpx;
  height: 200rpx;
  background: linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.3) 100%);
  border-radius: 0 0 0 100%;
}

.service-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.service-name {
  font-size: 36rpx;
  font-weight: bold;
  color: #333333;
  margin-bottom: 8rpx;
}

.service-desc {
  font-size: 26rpx;
  color: #999999;
  margin-bottom: 20rpx;
}

.service-btn-wrap {
  display: flex;
  align-items: center;
}

.service-btn {
  padding: 12rpx 32rpx;
  border-radius: 30rpx;
  font-size: 26rpx;
  font-weight: 500;
}

.btn-orange {
  background: linear-gradient(135deg, #ff8c00 0%, #ff7700 100%);
  color: #ffffff;
}

.btn-green {
  background: linear-gradient(135deg, #07c160 0%, #06ad56 100%);
  color: #ffffff;
}

.btn-gray {
  background: #f0f0f0;
  color: #999999;
}

.service-tag {
  background: linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%);
  color: #ffffff;
  font-size: 20rpx;
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
  margin-left: 16rpx;
  position: relative;
}

.service-tag::before {
  content: '';
  position: absolute;
  left: -12rpx;
  top: 50%;
  transform: translateY(-50%);
  border: 8rpx solid transparent;
  border-right-color: #ff4d4f;
}

.service-icon-wrap {
  width: 180rpx;
  height: 180rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 20rpx;
}

.service-emoji {
  font-size: 120rpx;
}

.vip-banner {
  margin: 30rpx 24rpx;
  background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.vip-left {
  display: flex;
  align-items: center;
}

.vip-text {
  display: flex;
  flex-direction: column;
}

.vip-title {
  color: #ffd700;
  font-size: 34rpx;
  font-weight: bold;
}

.vip-desc {
  color: rgba(255, 215, 0, 0.7);
  font-size: 24rpx;
  margin-top: 6rpx;
}

.vip-btn {
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #333333;
  font-size: 26rpx;
  font-weight: 500;
  padding: 14rpx 36rpx;
  border-radius: 30rpx;
}

.bottom-safe {
  height: 60rpx;
}
</style>
