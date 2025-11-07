<script setup>
import { storeToRefs } from 'pinia'  
import { ref } from 'vue'
import { useForumStore } from '@/store/forum.js'
const forumStore = useForumStore()
const { currentArticle } = storeToRefs(forumStore)

console.log('detail',currentArticle.value);
</script>

<template>
  <view class="article-detail-container">
    <view class="header">
      <view class="title-box">
        <view class="title1">
          {{currentArticle.title1}}
        </view>
        <view class="title2">
          {{currentArticle.title2}}
        </view>
      </view>
    </view>
  </view>
</template>


<style lang="scss" scoped>

</style>