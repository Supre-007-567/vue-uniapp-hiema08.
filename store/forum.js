/*
  @/store/forum.js论坛仓库
*/
import { defineStore } from "pinia";
import { ref } from "vue";
export const useForumStore = defineStore("forum", () => {
  // 目前点击的文章
  const currentArticle = ref({});
  // 文章列表
  const articleList = ref([])
  return {
    currentArticle,
    articleList
  };
});
