<script setup></script>

<template>
  <!-- 轮播图 -->
  <view class="banner">
    <swiper indicator-dots indicator-color="rgba(255,255,255,.5)" indicator-active-color="#fff" autoplay circular>
      <swiper-item v-for="(item, index) in 6" :key="item">
        <image :src="`/static/images/home/slider0${index + 1}.jpg`" mode="aspectFill"></image>
      </swiper-item>
    </swiper>
  </view>
  <!-- 导航栏 -->
  <view class="nav-list">
    <view class="nav-box">
      <view class="nav" v-for="item in 3" :key="item">
        <image src="/static/images/home/nav01.png" mode="aspectFill"></image>
        <text>AI助学</text>
        <!-- 热门课程、课程分类 -->
      </view>
    </view>
  </view>
</template>

<style lang="scss">
.banner {
  width: 750rpx;
  padding: 30rpx 0;
  swiper {
    width: 750rpx;
    height: 340rpx;
    &-item {
      width: 100%;
      height: 100%;
      padding: 0 30rpx;
    }
    image {
      width: 100%;
      height: 100%;
      border-radius: 10rpx;
    }
  }
}



.nav-list {
  padding: 0 30rpx;
  height: 150rpx;
  box-sizing: border-box;
  /* 可给父容器加轻微背景色对比，增强凹陷感 */
  
  .nav-box {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    align-items: center;
    height: 100%;
    background-color: #f8fafd;
    border-radius: 12px; /* 稍大圆角让凹陷更自然 */
    
    /* 核心凹陷效果：双层内阴影模拟光影 */
    box-shadow: 
      inset 0 2px 3px rgba(0, 0, 0, 0.05), /* 顶部内阴影（暗部） */
      inset 0 -2px 3px rgba(255, 255, 255, 0.8); /* 底部内高光（亮部） */
      
    /* 可选：极细边框强化轮廓 */
    border: 1px solid rgba(220, 220, 220, 0.15);
    
    .nav {
      display: flex;
      flex-direction: column;
      align-items: center;
      image {
        width: 50rpx;
        height: 50rpx;
      }
      text {
        font-size: 24rpx;
        color: #666;
      }
    }
  }
}





// .nav-list {
//   padding: 0 30rpx;
//   height: 150rpx;
//   box-sizing: border-box;
//   .nav-box {
//     display: grid;
//     grid-template-columns: 1fr 1fr 1fr;
//     align-items: center;
//     height: 100%;
//     background-color: #f8fafd;
//     border-radius: 8px;
//     .nav {
//       display: flex;
//       flex-direction: column;
//       align-items: center;
//       image {
//         width: 50rpx;
//         height: 50rpx;
//       }
//       text {
//         font-size: 24rpx;
//         color: #666;
//       }
//     }
//   }
// }
</style>
