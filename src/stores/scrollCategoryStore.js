import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useScrollCategoryStore = defineStore('scrollCategoryStore', () => {
  const scrollRef = ref(null)

  function setScrollRef(ref) {
    scrollRef.value = ref
  }

  function scrollToTop() {
    if(!scrollRef.value)  return;
    scrollRef.value.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return {
    setScrollRef,
    scrollToTop,
  }
})