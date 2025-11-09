<script setup>
/*
  aticle-item 组件  接收父级(forum)传来的 item 
*/
import { useForumStore } from "@/store/forum.js";
import { storeToRefs } from "pinia";
const forumStore = useForumStore();
const { currentArticle } = storeToRefs(forumStore);
defineProps({
  item:Object
})
// 查看某一篇文章  存入pinia
const changeArticle = (item) => {
  console.log('item组件', item);
  currentArticle.value = item
    uni.navigateTo({
    url: "/pages/articleDetail/articleDetail",
  });
}
</script>

<template>
  <view
          class="item"
          @click="changeArticle(item)"
        >
        <!-- 文字叙述 -->
          <view class="title-box" :style="item.coverImage ? 'grid-template-columns: 1fr 150rpx;' : 'grid-template-columns: 1fr;'">
            <view class="left">
              <!-- 标题 -->
              <h1 class="forum-title1">{{ item.title1 }}</h1>
              <!-- 富文本概述 -->
              <view class="forum-title2">
                <mp-html :content="item.previewContent" />
              </view>
            </view>
            <view class="right" v-if="item.coverImage">
              <!-- 封面图片 -->
              <image :src="item.coverImage" mode="aspectFill" />
            </view>
          </view>
          <view class="info">
            <text>{{ item.authorName }}</text>
            <uni-dateformat
              :date="item.createTime"
              format="yyyy-MM-dd"
            ></uni-dateformat>
          </view>
          <view class="actionBox">
            <view
              class="sort"
              v-if="item.sortId1"
              >{{ item.sortName1 }}</view
            >
            <view class="sort" v-if="item.sortId2">{{ item.sortName2 }}</view>
            <view class="sort" v-if="item.sortId3">{{ item.sortName3 }}</view>
          </view>
        </view>
</template>



<style lang="scss" scoped>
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
        display: grid;
        // grid-template-columns: 1fr 100rpx;
        column-gap: 20rpx;
        align-items: center;
        .left {
          min-width: 0; /* 💥 关键！防止被内容撑开 */
          display: flex;
          flex-direction: column;
          gap: 10rpx;
          .forum-title1 {
            font-size: 32rpx;
            color: #1a1a1a;
            font-weight: 600;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            text-overflow: ellipsis;
            word-break: break-all;
            overflow: hidden;
            width: 100%;
          }

          .forum-title2 {
            color: #666;
            font-size: 26rpx;
            line-height: 1.5;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            text-overflow: ellipsis;
            word-break: break-all;
            height: 75rpx;
            width: 100%;
            /* 保证 mp-html 内容不会撑开 */
            mp-html,
            p,
            span,
            strong {
              max-width: 100% !important;
              word-wrap: break-word;
              word-break: break-all;
              overflow: hidden;
              display: inline !important;
            }
          }
        }
        .right {
          text-align: right;
          image {
            width: 150rpx;
            height: 150rpx;
            border-radius: 8rpx;
          }
        }
      }

      /* 可选优化：让 mp-html 内容继承样式，不放大 */
      .title2 rich-text,
      .title2 p,
      .title2 span {
        font-size: inherit !important;
        color: inherit !important;
        line-height: inherit !important;
        display: inline !important;
      }

      .info {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 16rpx;
        font-size: 24rpx;
        color: #999;

        text:first-child {
          color: #9499a0;
          font-weight: 500;
        }
      }

      .actionBox {
        display: flex;
        flex-wrap: wrap;
        gap: 8rpx;
        margin-top: 10rpx;
        .sort {
          font-size: 20rpx;
          color: rgb(66, 185, 131);
          background: rgba(66, 185, 131, 0.08);
          border: 1rpx solid rgba(66, 185, 131, 0.15);
          border-radius: 20rpx;
          padding: 6rpx 12rpx;
        }
      }
    }
</style>