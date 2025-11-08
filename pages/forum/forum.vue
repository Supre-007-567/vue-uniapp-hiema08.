<script setup>
import { getTabBrHeight } from "@/utils/system.js";
import { ref } from "vue";
import { apiGetSort, apiSortIdSearch } from "@/api/forum.js";
import { onLoad, onShow } from "@dcloudio/uni-app";
import mpHtml from "@/components/mp-html/mp-html.vue";
import { useForumStore } from "@/store/forum.js";
import { storeToRefs } from "pinia";
const forumStore = useForumStore();
const { currentArticle } = storeToRefs(forumStore);
//初始化渲染页面
onShow(() => {
  //获取分类
  getSort();
  //初次进入页面，将所有文章请求回来
  getArticle();
});
//获取文章列表
const articleList = ref([]);
const getArticle = async (data = {}) => {
  const typeMap = {
    1: "速成",
    2: "精讲",
    3: "入门",
    4: "复习",
    5: "进阶",
    6: "技巧",
  };
  const res = await apiSortIdSearch(data);
  //处理三级分类
  articleList.value = res.map((item) => {
    item.sortName3 = typeMap[item.sortId3] || ""; // 可设置默认值
    // 新增字段：用于显示的预览内容（去掉图片）
    const previewContent = item.content.replace(/<img[^>]*>/g, '');

    return {
      ...item,
      previewContent, // 新增字段，不影响原 content
    };
  });
};
//分类高亮
const activeSort1 = ref(0);
const activeSort2 = ref(0);
const activeSort3 = ref(0);
//目前选中的分类
const currentSortId1 = ref(0);
const currentSortId2 = ref(0);
const currentSortId3 = ref(0);
//一级分类
const firstCategory = ref([
  { sortId1: 0, name: "全部" },
  { sortId1: 1, name: "计算机" },
  { sortId1: 2, name: "英语" },
]);
//二级分类
const secondCategory = ref([]);
// 三级分类
const thirdCategory = ref([
  { sortId3: 0, name: "全部" },
  { sortId3: 1, name: "速成" },
  { sortId3: 2, name: "精讲" },
  { sortId3: 3, name: "入门" },
  { sortId3: 4, name: "复习" },
  { sortId3: 5, name: "进阶" },
  { sortId3: 6, name: "技巧" },
]);
//获取一级分类
const getSort = async (data = {}) => {
  const res = await apiGetSort();
  console.log("一级分类", res);
  firstCategory.value = [{ sortId1: 0, name: "全部" }, ...res];
};

//选择一级分类 -- 显示文章
const handleChangeSort1 = async (sortId1, index) => {
  activeSort1.value = index;
  activeSort2.value = 0;
  if(currentSortId1.value === sortId1) return
  currentSortId1.value = sortId1;
  if (!sortId1) {
    getArticle()
    return;
  }
  // console.log('ok',sortId1);
  const res = await apiGetSort({ sortId1 });
  secondCategory.value = [{ sortId2: 0, name: "全部" }, ...res];

  await getArticle({ sortId1 });
};
//点击二级分类 -- 显示文章
const handleChangeSort2 = async (sortId2, index) => {
  activeSort2.value = index;
  if(currentSortId2.value === sortId2) return
  currentSortId2.value = sortId2;
  await console.log('切换二级分类',currentSortId2.value);
  
  await getArticle({
    sortId1: currentSortId1.value,
    sortId2: currentSortId2.value,
  });
};
//点击三级分类 -- 显示文章
const handleChangeSort3 = async (sortId3, index) => {
  activeSort3.value = index;
  if(currentSortId3.value === sortId3) return
  currentSortId3.value = sortId3;
  console.log('切换三级分类',currentSortId1.value);
  
  let paramsData = {
    sortId3: currentSortId3.value,
  };
  if (currentSortId1.value !== 0) {
    paramsData.sortId1 = currentSortId1.value;
  }

  if (currentSortId2.value !== 0) {
    paramsData.sortId2 = currentSortId2.value;
  }
  await getArticle(paramsData);
  paramsData = {}
};

//发布文章-跳转至富文本编辑器页面
const handlePublish = () => {
  uni.navigateTo({
    url: "/pages/publish/publish",
  });
};

// 点击文章跳转至文章详情页面
const changeArticle = (item) => {
  currentArticle.value = item;
  uni.navigateTo({
    url: "/pages/articleDetail/articleDetail",
  });
};
</script>

<template>
  <view class="forum-container">
    <!-- 分类区域 -->
    <view class="sortBox">
      <!-- 一级分类 -->
      <template v-if="firstCategory">
        <scroll-view
          scroll-x
          class="scrollBox"
          :show-scrollbar="false"
          enable-flex
        >
          <!-- activeSort1 = index -->
          <view
            v-for="(item, index) in firstCategory"
            :key="item?.sortId1"
            @click="handleChangeSort1(item.sortId1, index)"
            class="forum-btn-sort"
          >
            <view class="tag-view" :class="{ active: activeSort1 === index }">{{
              item.name
            }}</view>
          </view>
        </scroll-view>
      </template>

      <!-- 二级分类 -->
      <template v-if="currentSortId1">
        <scroll-view
          scroll-x
          class="scrollBox"
          :show-scrollbar="false"
          enable-flex
        >
          <view
            v-for="(item, index) in secondCategory"
            :key="item.sortId2"
            class="forum-btn-sort"
          >
            <view
              class="tag-view"
              :class="{ active: activeSort2 === index }"
              @click="handleChangeSort2(item.sortId2, index)"
            >
              {{ item.name }}
            </view>
          </view>
        </scroll-view>
      </template>
      <!-- 三级分类 -->
      <scroll-view
        scroll-x
        class="scrollBox"
        :show-scrollbar="false"
        enable-flex
      >
        <view
          v-for="(item, index) in thirdCategory"
          :key="item.sortId3"
          class="forum-btn-sort"
        >
          <view
            class="tag-view"
            :class="{ active: activeSort3 === index }"
            @click="handleChangeSort3(item.sortId3, index)"
          >
            {{ item.name }}
          </view>
        </view>
      </scroll-view>
    </view>
    <!-- 帖子列表 -->
    <view class="article-list">
      <template v-if="articleList.length > 0">
        <view
          class="item"
          v-for="item in articleList"
          :key="item.id"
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
              @click="sort1Change({ sortId1: item.sortId1 })"
              v-if="item.sortId1"
              >{{ item.sortName1 }}</view
            >
            <view class="sort" v-if="item.sortId2">{{ item.sortName2 }}</view>
            <view class="sort" v-if="item.sortId3">{{ item.sortName3 }}</view>
          </view>
        </view>
      </template>
    </view>
    <!-- 发布帖子按钮 -->
    <view
      class="pubulish"
      :style="{ bottom: getTabBrHeight() + 'px' }"
      @click="handlePublish"
    >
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
      min-height: 65rpx;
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
    margin-top: 15rpx;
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
            height: 80rpx;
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

        .sort {
          font-size: 20rpx;
          color: #c8e6c9;
          background: rgba(200, 230, 201, 0.08);
          border: 1rpx solid rgba(200, 230, 201, 0.15);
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
