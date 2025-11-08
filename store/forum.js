import { defineStore } from "pinia";
import { ref } from "vue";
export const useForumStore = defineStore("forum", () => {
  // 目前点击的文章
  const currentArticle = ref({});

  return {
    currentArticle,
  };
});
