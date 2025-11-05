import { ref, computed } from 'vue'

/**
 * Counter composable demonstrating feature-specific logic
 */
export function useCounter(initialValue: number = 0) {
  const count = ref(initialValue)

  const doubleCount = computed(() => count.value * 2)

  const isEven = computed(() => count.value % 2 === 0)

  function increment() {
    count.value++
  }

  function decrement() {
    count.value--
  }

  function reset() {
    count.value = initialValue
  }

  function setCount(value: number) {
    count.value = value
  }

  return {
    count,
    doubleCount,
    isEven,
    increment,
    decrement,
    reset,
    setCount
  }
}
