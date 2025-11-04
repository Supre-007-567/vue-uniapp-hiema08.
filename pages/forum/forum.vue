<script setup>
import { getTabBrHeight } from '@/utils/system.js';
import { ref } from 'vue';
const activeSort1 = ref(0);
const activeSort2 = ref(0);
const firstCategory = ref([{ text: '全部' }, { text: '计算机' }, { text: '英语' }]);

const secondCategory = [
  { text: '全部' },
  { text: '408' },
  { text: '人工智能' },
  { text: '前端' },
  { text: 'C++' },
  { text: 'Java' },
  { text: 'Python' },
  { text: 'PHP' },
  { text: 'C语言' }
];
</script>

<template>
  <view class="forum-container">
    <!-- 分类区域 -->
    <view class="sortBox">
      <!-- 一级分类 -->
      <scroll-view scroll-x class="scrollBox" :show-scrollbar="false" enable-flex>
        <view v-for="(item, index) in firstCategory" :key="index" class="forum-btn-sort">
          <view class="tag-view" :class="{ active: activeSort1 === index }" @click="activeSort1 = index">{{ item.text }}</view>
        </view>
      </scroll-view>

      <!-- 二级分类 -->
      <scroll-view scroll-x class="scrollBox" :show-scrollbar="false" enable-flex>
        <view v-for="(item, index) in secondCategory" :key="index" class="forum-btn-sort">
          <view class="tag-view" :class="{ active: activeSort2 === index }" @click="activeSort2 = index">
            {{ item.text }}
          </view>
        </view>
      </scroll-view>
    </view>
    <!-- 帖子列表 -->
    <view class="article-list">
      <view class="item" v-for="item in 10" :key="item">
        <view class="title-box">
          <h1 class="title1">HTML、CSS3、JavaScript</h1>
          <text class="title2">学前端来黑马，月薪过万不是梦，键盘敲烂，月薪过万12312312312312312312312312312312312312312312312312312312312312312312312312312312312312</text>
        </view>
        <view class="info">
          <text>黑马pink</text>
          <text>2025-11-04</text>
        </view>
      </view>
    </view>
    <!-- 发布帖子按钮 -->
    <view class="pubulish" :style="{ bottom: getTabBrHeight() + 'px' }" @touchstart="isPressed = true" @touchend="isPressed = false">
      <uni-icons type="plusempty" size="22" color="#fff"></uni-icons>
    </view>
  </view>
</template>

<style scoped lang="scss">
.forum-container {
  padding: 0 30rpx;
  // min-height: 100vh;
  background: #fafafa;
  box-sizing: border-box;

  // 分类区域
  .sortBox {
    padding-top: 20rpx;
    > .scrollBox {
      display: flex;
      flex-wrap: nowrap;
      overflow-x: auto;
      white-space: nowrap;
      scrollbar-width: none;
      &::-webkit-scrollbar {
        display: none;
      }

      .forum-btn-sort {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-right: 16rpx;

        .tag-view {
          transition: all 0.25s ease;
          background-color: #f5f5f5;
          color: #333;
          border-radius: 999rpx;
          padding: 12rpx 28rpx;
          font-size: 26rpx;
          border: 1rpx solid transparent;
          margin-left: 2rpx;
          &:active {
            transform: scale(0.97);
          }

          &.active {
            background: linear-gradient(135deg, #4b9ffa, #2a6efc);
            color: #fff;
            font-weight: 500;
            box-shadow: 0 4rpx 10rpx rgba(42, 110, 252, 0.3);
            transform: scale(1.05);
            border: none;
          }
        }
      }
    }
  }
  //文章列表
.article-list {
  margin-top: 30rpx;
  display: flex;
  flex-direction: column;
  gap: 24rpx; // 卡片间距

  .item {
    background: #fff;
    border-radius: 20rpx;
    box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
    padding: 28rpx 32rpx;
    display: flex;
    flex-direction: column;
    transition: all 0.25s ease;

    &:active {
      transform: scale(0.98);
      box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.08);
    }

    .title-box {
      display: flex;
      flex-direction: column;
      gap: 10rpx;

      .title1 {
        font-size: 32rpx;
        color: #1a1a1a;
        font-weight: 600;
        line-height: 1.4;
        display: -webkit-box;
        -webkit-line-clamp: 1;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }

      .title2 {
        color: #666;
        font-size: 26rpx;
        line-height: 1.5;
        display: -webkit-box;
        -webkit-line-clamp: 2; // 两行省略
        -webkit-box-orient: vertical;
        overflow: hidden;
        text-overflow: ellipsis;
        word-break: break-all; // 让长单词或英文也能断行
      }
    }

    .info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 16rpx;
      font-size: 24rpx;
      color: #999;

      text:first-child {
        color: #4b9ffa;
        font-weight: 500;
      }
    }
  }
}
  // 发布按钮
  .pubulish {
    width: 110rpx;
    height: 110rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    position: fixed;
    left: 50%;
    bottom: 0;
    transform: translate(-50%, 0);
    background: linear-gradient(135deg, #3b82f6, #2563eb);
    border-radius: 50%;
    box-shadow: 0 12rpx 25rpx rgba(59, 130, 246, 0.35);
    z-index: 99;
    animation: fadeInUp 0.6s ease both;

    uni-icons {
      transition: transform 0.3s ease;
    }

    &:active uni-icons {
      transform: rotate(90deg) scale(1.1);
    }
  }
}

// 发布按钮浮现动画
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translate(-50%, 80rpx) scale(0.9);
  }
  to {
    opacity: 1;
    transform: translate(-50%, 0) scale(1);
  }
}
</style>
