import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter', () => {
  const isLoggedIn = ref(false)
  const currentUser = ref(null)

  return {
    isLoggedIn,
    currentUser,
  }
})
