<script setup>
import { getTabBrHeight } from '@/utils/system.js';
import { ref } from 'vue';
import { apiGetSort,apiSortIdSearch } from '@/api/forum.js';
import { onLoad,onShow } from '@dcloudio/uni-app';
import { useForumStore } from '@/store/forum.js'
import { storeToRefs } from 'pinia'
const forumStore = useForumStore()
const { currentArticle } = storeToRefs(forumStore)
//初始化渲染页面
onShow(() => {
  //获取分类
  getSort();
  //初次进入页面，将所有文章请求回来
  getArticle()
});
//文章列表
const articleList = ref([])
const getArticle = async() => {
  const typeMap = {
    1: '速成',
    2: '精讲',
    3: '入门',
    4: '复习',
    5: '进阶',
    6: '技巧'
  };
  const res = await apiSortIdSearch()
  articleList.value =  res.map(item => {
    item.sortName3 = typeMap[item.sortId3] || ''; // 可设置默认值
    return item;
  })
  // res
  // console.log('文章列表', res);
}
//分类高亮
const activeSort1 = ref(0);
const activeSort2 = ref(0);
//目前选中的一级分类
const currentSortId1 = ref(null);
//一级分类
const firstCategory = ref([
  { sortId1: null, name: '全部' },
  { sortId1: 1, name: '计算机' },
  { sortId1: 2, name: '英语' }
]);
//二级分类
const secondCategory = ref([
  { text: '全部' },
  { text: '408' },
  { text: '人工智能' },
  { text: '前端' },
  { text: 'C++' },
  { text: 'Java' },
  { text: 'Python' },
  { text: 'PHP' },
  { text: 'C语言' }
]);
//获取一级分类
const getSort = async (data = {}) => {
  const res = await apiGetSort();
  console.log('一级分类', res);
  firstCategory.value = [{ sortId1: null, name: '全部' }, ...res];
};

//选择一级分类 -- 显示文章
const handleChangeSort1 = async (sortId1, index) => {
  activeSort1.value = index;
  activeSort2.value = 0
  currentSortId1.value = sortId1;
  if(!sortId1) {
    return
  }
  // console.log('ok',sortId1);
  const res = await apiGetSort({ sortId1 });
  secondCategory.value = [{sortId2:null,name:'全部'},...res];
  
};

//发布文章-跳转至富文本编辑器页面
const handlePublish = () =>{
  uni.navigateTo({
    url:'/pages/publish/publish'
  })
}

// 点击文章跳转至文章详情页面
const changeArticle = (item) =>{
  // console.log(item)
  currentArticle.value = item
  // console.log('currentArticle',currentArticle.value);
  
  uni.navigateTo({
    url:'/pages/articleDetail/articleDetail'
  })
}
</script>

<template>
  <view class="forum-container">
    <!-- 分类区域 -->
    <view class="sortBox">
      <!-- 一级分类 -->
      <template v-if="firstCategory">
        <scroll-view scroll-x class="scrollBox" :show-scrollbar="false" enable-flex>
          <!-- activeSort1 = index -->
          <view v-for="(item, index) in firstCategory" :key="item?.sortId1" @click="handleChangeSort1(item.sortId1, index)" class="forum-btn-sort">
            <view class="tag-view" :class="{ active: activeSort1 === index }">{{ item.name }}</view>
          </view>
        </scroll-view>
      </template>

      <!-- 二级分类 -->
      <template v-if="currentSortId1">
        <scroll-view scroll-x class="scrollBox" :show-scrollbar="false" enable-flex>
        <view v-for="(item, index) in secondCategory" :key="item.sortId2" class="forum-btn-sort">
          <view class="tag-view" :class="{ active: activeSort2 === index }" @click="activeSort2 = index">
            {{ item.name }}
          </view>
        </view>
      </scroll-view>
      </template>
      
    </view>
    <!-- 帖子列表 -->
    <view class="article-list">
      <template v-if="articleList.length > 0">
        <view class="item" v-for="item in articleList" :key="item.id" @click="changeArticle(item)">
          <view class="title-box">
            <h1 class="title1">{{item.title1}}</h1>
            <text class="title2">{{item.title2}}</text>
          </view>
          <view class="info">
            <text>{{item.authorName}}</text>
            <uni-dateformat :date="item.createTime" format="yyyy-MM-dd"></uni-dateformat>
          </view>
          <view class="actionBox">
            <view class="sort" v-if="item.sortId1">{{ item.sortName1 }}</view>
            <view class="sort" v-if="item.sortId2">{{ item.sortName2 }}</view>
            <view class="sort" v-if="item.sortId3">{{ item.sortName3 }}</view>
          </view>
        </view>
      </template>
    </view>
    <!-- 发布帖子按钮 -->
    <view class="pubulish" :style="{ bottom: getTabBrHeight() + 'px' }" @click="handlePublish">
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
          color: #9499A0;
          font-weight: 500;
        }
      }
      .actionBox {
        display: flex;
        flex-wrap: wrap;
        gap: 8rpx;
      
        .sort {
          font-size: 20rpx;
          color: #c8e6c9;
          background: rgba( 200,230,201, 0.08);
          border: 1rpx solid rgba( 200,230,201, 0.15);
          border-radius: 20rpx;
          padding: 6rpx 12rpx;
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
