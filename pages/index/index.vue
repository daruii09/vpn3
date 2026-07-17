<template>
  <view class="page">
    <view class="status-bar" :style="{ height: statusBarHeight + 'px' }"></view>
    <view class="custom-nav">
      <view class="nav-left">
        <text class="nav-title">三都同城 · 便民服务平台</text>
        <view class="location">
          <text class="location-icon">📍</text>
          <text class="location-text">三都水族自治县</text>
          <text class="location-arrow">▼</text>
        </view>
      </view>
    </view>

    <scroll-view scroll-y class="scroll-content">
      <view class="banner-section">
        <view class="banner-bg">
          <view class="banner-content">
            <view class="banner-title">爱三都·用同城</view>
            <view class="banner-tag">本地生活 一站搞定</view>
          </view>
        </view>
      </view>

      <view class="notice-bar card">
        <view class="notice-tag">公告</view>
        <text class="notice-text">平台严禁发布虚假信息，违规将永久封号</text>
        <text class="notice-arrow">></text>
      </view>

      <view class="grid-section card">
        <view class="grid-row">
          <view class="grid-item" v-for="(item, index) in services" :key="index" @tap="onServiceTap(item)">
            <view class="grid-icon" :style="{ background: item.bgColor }">
              <text class="icon-emoji">{{ item.icon }}</text>
            </view>
            <text class="grid-label">{{ item.name }}</text>
            <text class="grid-desc" v-if="item.desc">{{ item.desc }}</text>
          </view>
        </view>
      </view>

      <view class="vip-banner">
        <view class="vip-left">
          <text class="vip-crown">👑</text>
          <view class="vip-text">
            <text class="vip-title">办会员</text>
            <text class="vip-desc">享专属优惠、优先接单等特权</text>
          </view>
        </view>
        <view class="vip-btn">敬请期待</view>
      </view>

      <view class="section card">
        <view class="section-header">
          <text class="section-title">便民信息</text>
          <text class="section-more">更多 ></text>
        </view>
        <view class="info-tabs">
          <view 
            class="info-tab" 
            :class="{ active: currentTab === tab.value }" 
            v-for="tab in infoTabs" 
            :key="tab.value"
            @tap="currentTab = tab.value"
          >
            {{ tab.label }}
          </view>
        </view>
        <view class="info-list">
          <view class="info-item" v-for="(info, index) in infoList" :key="index">
            <view class="info-main">
              <view class="info-title-row">
                <text class="info-tag" v-if="info.isTop">置顶</text>
                <text class="info-title">{{ info.title }}</text>
              </view>
              <view class="info-price-row">
                <text class="info-price" v-if="info.price">{{ info.price }}</text>
                <view class="info-tags">
                  <text class="info-tag-item" v-for="tag in info.tags" :key="tag">{{ tag }}</text>
                </view>
              </view>
              <view class="info-meta">
                <text class="info-location">📍 {{ info.location }}</text>
                <text class="info-time">{{ info.time }}</text>
                <text class="info-views">{{ info.views }}浏览</text>
              </view>
            </view>
            <view class="info-phone">
              <text class="phone-icon">📞</text>
            </view>
          </view>
        </view>
      </view>

      <view class="ad-banner">
        <view class="ad-content">
          <view class="ad-title">三都好物 特色特产</view>
          <view class="ad-desc">正宗好味道 送礼更实惠</view>
          <view class="ad-btn">立即选购 ></view>
        </view>
        <view class="ad-image">
          <text class="ad-emoji">🍯</text>
        </view>
      </view>

      <view class="section card">
        <view class="section-header">
          <text class="section-title">本地商家</text>
          <text class="section-more">更多 ></text>
        </view>
        <scroll-view scroll-x class="shop-scroll">
          <view class="shop-list">
            <view class="shop-item" v-for="(shop, index) in shopList" :key="index">
              <view class="shop-image">
                <text class="shop-emoji">{{ shop.emoji }}</text>
              </view>
              <text class="shop-name">{{ shop.name }}</text>
              <view class="shop-rating">
                <text class="star">★</text>
                <text class="rating-score">{{ shop.rating }}</text>
                <text class="month-sales">月售{{ shop.sales }}</text>
              </view>
              <view class="shop-distance">
                <text>{{ shop.distance }}</text>
                <text> · {{ shop.time }}</text>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>

      <view class="bottom-safe"></view>
    </scroll-view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const statusBarHeight = ref(20)
const currentTab = ref('推荐')

const infoTabs = [
  { label: '推荐', value: '推荐' },
  { label: '招工', value: '招工' },
  { label: '租车', value: '租车' },
  { label: '二手', value: '二手' },
  { label: '房屋转让', value: '房屋转让' }
]

const services = [
  { name: '想吃啥', desc: '定金下单', icon: '🍜', bgColor: 'linear-gradient(135deg, #fff5e6 0%, #ffe8cc 100%)', type: 'food' },
  { name: '买东西', desc: '代买代购', icon: '👜', bgColor: 'linear-gradient(135deg, #ffe6e6 0%, #ffcccc 100%)', type: 'shopping' },
  { name: '取快递', desc: '1元/单', icon: '📦', bgColor: 'linear-gradient(135deg, #ffe8cc 0%, #ffd9a3 100%)', type: 'express' },
  { name: '叫个车', desc: '快速叫车', icon: '🚗', bgColor: 'linear-gradient(135deg, #e6f3ff 0%, #cce7ff 100%)', type: 'car' },
  { name: '陪护就医', desc: '即将上线', icon: '👴', bgColor: 'linear-gradient(135deg, #f0e6ff 0%, #e0ccff 100%)', type: 'hospital', disabled: true },
  { name: '上门洗车', desc: '即将上线', icon: '🚙', bgColor: 'linear-gradient(135deg, #e6fff0 0%, #ccffe0 100%)', type: 'carwash', disabled: true },
  { name: '找住宿', desc: '酒店民宿', icon: '🏨', bgColor: 'linear-gradient(135deg, #ffe6f0 0%, #ffcce0 100%)', type: 'hotel' },
  { name: '游三都', desc: '一键导航', icon: '🗺️', bgColor: 'linear-gradient(135deg, #e6f7ff 0%, #b3e0ff 100%)', type: 'travel' },
  { name: '买特产', desc: '本地特产', icon: '🎁', bgColor: 'linear-gradient(135deg, #fff0e6 0%, #ffd9b3 100%)', type: 'specialty' },
  { name: '万能帮手', desc: '即将上线', icon: '👷', bgColor: 'linear-gradient(135deg, #e6f0ff 0%, #b3d1ff 100%)', type: 'helper', disabled: true },
  { name: '便民信息', desc: '免费发布', icon: '📢', bgColor: 'linear-gradient(135deg, #e6fffa 0%, #b3fff0 100%)', type: 'info' },
  { name: '商家曝光', desc: '流量推广', icon: '🏪', bgColor: 'linear-gradient(135deg, #fff5e6 0%, #ffe0b3 100%)', type: 'promote' }
]

const infoList = ref([
  {
    isTop: true,
    title: '三都急招 服务员若干名',
    price: '3500-5000元/月',
    tags: ['包吃包住', '加班补助'],
    location: '三都城区',
    time: '1小时前',
    views: 856
  },
  {
    isTop: false,
    title: '4.2米货车出租 带司机',
    price: '300元/天',
    tags: ['车况良好', '可长租'],
    location: '三都城区',
    time: '2小时前',
    views: 612
  },
  {
    isTop: false,
    title: '房屋出租 两室一厅',
    price: '800元/月',
    tags: ['拎包入住', '家电齐全'],
    location: '三都城区',
    time: '3小时前',
    views: 423
  }
])

const shopList = ref([
  { name: '老地方粉馆', emoji: '🍲', rating: 4.7, sales: 236, distance: '30分钟', time: '1.2km' },
  { name: '惠民小吃店', emoji: '🥘', rating: 4.6, sales: 188, distance: '30分钟', time: '1.1km' },
  { name: '三都精品酒店', emoji: '🏨', rating: 4.8, sales: 99, distance: '15分钟', time: '800m' }
])

onMounted(() => {
  const sysInfo = uni.getSystemInfoSync()
  statusBarHeight.value = sysInfo.statusBarHeight || 20
})

const onServiceTap = (item) => {
  if (item.disabled) {
    uni.showToast({ title: '即将上线，敬请期待', icon: 'none' })
    return
  }
  if (item.type === 'food' || item.type === 'shopping' || item.type === 'express' || item.type === 'car' || item.type === 'hotel' || item.type === 'travel' || item.type === 'specialty' || item.type === 'helper' || item.type === 'info' || item.type === 'promote') {
    uni.navigateTo({ url: '/pages/services/services' })
  }
}
</script>

<style lang="scss" scoped>
.page {
  min-height: 100vh;
  background: #f5f5f5;
}

.status-bar {
  background: linear-gradient(180deg, #4a90d9 0%, #5ba3e8 100%);
}

.custom-nav {
  background: linear-gradient(180deg, #4a90d9 0%, #5ba3e8 100%);
  padding: 10rpx 30rpx 20rpx;
}

.nav-left {
  display: flex;
  flex-direction: column;
}

.nav-title {
  color: #ffffff;
  font-size: 36rpx;
  font-weight: bold;
}

.location {
  display: flex;
  align-items: center;
  margin-top: 8rpx;
}

.location-icon {
  font-size: 24rpx;
  margin-right: 6rpx;
}

.location-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 26rpx;
}

.location-arrow {
  color: rgba(255, 255, 255, 0.7);
  font-size: 18rpx;
  margin-left: 6rpx;
}

.scroll-content {
  height: calc(100vh - 180rpx);
}

.banner-section {
  position: relative;
}

.banner-bg {
  height: 340rpx;
  background: linear-gradient(180deg, #5ba3e8 0%, #3d8bd4 50%, #2d7bc4 100%);
  position: relative;
  overflow: hidden;
}

.banner-bg::before {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 200rpx;
  background: linear-gradient(180deg, transparent 0%, rgba(22, 101, 52, 0.3) 100%);
}

.banner-bg::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120rpx;
  background: linear-gradient(180deg, transparent 0%, #f5f5f5 100%);
}

.banner-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -60%);
  text-align: center;
  z-index: 2;
}

.banner-title {
  font-size: 72rpx;
  font-weight: bold;
  color: #ffffff;
  text-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.2);
  letter-spacing: 4rpx;
}

.banner-tag {
  display: inline-block;
  margin-top: 20rpx;
  background: linear-gradient(135deg, #ffc107 0%, #ffb300 100%);
  color: #5d4037;
  font-size: 28rpx;
  font-weight: 500;
  padding: 12rpx 40rpx;
  border-radius: 8rpx;
  box-shadow: 0 4rpx 16rpx rgba(255, 193, 7, 0.4);
}

.notice-bar {
  display: flex;
  align-items: center;
  margin: -40rpx 24rpx 20rpx;
  padding: 20rpx 24rpx;
  position: relative;
  z-index: 10;
}

.notice-tag {
  background: linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%);
  color: #ffffff;
  font-size: 24rpx;
  padding: 4rpx 14rpx;
  border-radius: 6rpx;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.notice-text {
  flex: 1;
  font-size: 26rpx;
  color: #666666;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.notice-arrow {
  color: #cccccc;
  font-size: 28rpx;
  margin-left: 16rpx;
}

.grid-section {
  margin: 0 24rpx 20rpx;
  padding: 30rpx 10rpx;
}

.grid-row {
  display: flex;
  flex-wrap: wrap;
}

.grid-item {
  width: 25%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 30rpx;
}

.grid-icon {
  width: 96rpx;
  height: 96rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
}

.icon-emoji {
  font-size: 48rpx;
}

.grid-label {
  font-size: 26rpx;
  color: #333333;
  font-weight: 500;
}

.grid-desc {
  font-size: 20rpx;
  color: #ff8c00;
  margin-top: 4rpx;
}

.vip-banner {
  margin: 0 24rpx 20rpx;
  background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
  border-radius: 20rpx;
  padding: 28rpx 30rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.15);
}

.vip-left {
  display: flex;
  align-items: center;
}

.vip-crown {
  font-size: 56rpx;
  margin-right: 20rpx;
}

.vip-text {
  display: flex;
  flex-direction: column;
}

.vip-title {
  color: #ffd700;
  font-size: 32rpx;
  font-weight: bold;
}

.vip-desc {
  color: rgba(255, 215, 0, 0.7);
  font-size: 22rpx;
  margin-top: 6rpx;
}

.vip-btn {
  background: linear-gradient(135deg, #ffd700 0%, #ffb700 100%);
  color: #333333;
  font-size: 24rpx;
  font-weight: 500;
  padding: 12rpx 30rpx;
  border-radius: 30rpx;
}

.section {
  margin: 0 24rpx 20rpx;
  padding: 24rpx;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333333;
}

.section-more {
  font-size: 24rpx;
  color: #999999;
}

.info-tabs {
  display: flex;
  margin-bottom: 20rpx;
  overflow-x: auto;
}

.info-tab {
  font-size: 26rpx;
  color: #666666;
  padding: 10rpx 0;
  margin-right: 40rpx;
  position: relative;
  white-space: nowrap;
}

.info-tab.active {
  color: #07c160;
  font-weight: bold;
  font-size: 28rpx;
}

.info-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 40rpx;
  height: 6rpx;
  background: linear-gradient(90deg, #07c160 0%, #06ad56 100%);
  border-radius: 3rpx;
}

.info-list {
  border-top: 1rpx solid #f0f0f0;
}

.info-item {
  display: flex;
  align-items: center;
  padding: 24rpx 0;
  border-bottom: 1rpx solid #f5f5f5;
}

.info-main {
  flex: 1;
}

.info-title-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.info-tag {
  background: linear-gradient(135deg, #ff4d4f 0%, #ff7875 100%);
  color: #ffffff;
  font-size: 20rpx;
  padding: 2rpx 10rpx;
  border-radius: 4rpx;
  margin-right: 12rpx;
}

.info-title {
  font-size: 28rpx;
  color: #333333;
  font-weight: 500;
}

.info-price-row {
  display: flex;
  align-items: center;
  margin-bottom: 12rpx;
}

.info-price {
  color: #ff4d4f;
  font-size: 30rpx;
  font-weight: bold;
  margin-right: 16rpx;
}

.info-tags {
  display: flex;
}

.info-tag-item {
  font-size: 20rpx;
  color: #07c160;
  background: rgba(7, 193, 96, 0.1);
  padding: 4rpx 12rpx;
  border-radius: 6rpx;
  margin-right: 10rpx;
}

.info-meta {
  display: flex;
  align-items: center;
  font-size: 22rpx;
  color: #999999;
}

.info-location {
  margin-right: 20rpx;
}

.info-time {
  margin-right: 20rpx;
}

.info-phone {
  width: 72rpx;
  height: 72rpx;
  background: linear-gradient(135deg, #07c160 0%, #06ad56 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-left: 20rpx;
}

.phone-icon {
  font-size: 32rpx;
}

.ad-banner {
  margin: 0 24rpx 20rpx;
  background: linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%);
  border-radius: 20rpx;
  padding: 30rpx;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.ad-content {
  flex: 1;
}

.ad-title {
  font-size: 34rpx;
  font-weight: bold;
  color: #2e7d32;
  margin-bottom: 8rpx;
}

.ad-desc {
  font-size: 24rpx;
  color: #558b2f;
  margin-bottom: 16rpx;
}

.ad-btn {
  display: inline-block;
  background: linear-gradient(135deg, #ff8c00 0%, #ff7700 100%);
  color: #ffffff;
  font-size: 24rpx;
  padding: 10rpx 28rpx;
  border-radius: 30rpx;
}

.ad-image {
  width: 160rpx;
  height: 160rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ad-emoji {
  font-size: 100rpx;
}

.shop-scroll {
  white-space: nowrap;
  margin: 0 -24rpx;
  padding: 0 24rpx;
}

.shop-list {
  display: inline-flex;
  padding-right: 24rpx;
}

.shop-item {
  width: 200rpx;
  margin-right: 20rpx;
  display: inline-flex;
  flex-direction: column;
}

.shop-image {
  width: 200rpx;
  height: 200rpx;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 12rpx;
}

.shop-emoji {
  font-size: 80rpx;
}

.shop-name {
  font-size: 26rpx;
  color: #333333;
  font-weight: 500;
  margin-bottom: 8rpx;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.shop-rating {
  display: flex;
  align-items: center;
  font-size: 22rpx;
  margin-bottom: 6rpx;
}

.star {
  color: #ffa400;
  margin-right: 4rpx;
}

.rating-score {
  color: #ff6d00;
  font-weight: bold;
  margin-right: 10rpx;
}

.month-sales {
  color: #999999;
}

.shop-distance {
  font-size: 20rpx;
  color: #999999;
}

.bottom-safe {
  height: 120rpx;
}
</style>
