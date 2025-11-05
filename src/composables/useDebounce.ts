import { ref, watch, type Ref } from 'vue'

/**
 * Debounce a ref value
 */
export function useDebounce<T>(value: Ref<T>, delay: number = 300): Ref<T> {
  const debouncedValue = ref(value.value) as Ref<T>
  let timeout: ReturnType<typeof setTimeout> | null = null

  watch(value, (newValue) => {
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      debouncedValue.value = newValue
    }, delay)
  })

  return debouncedValue
}

/**
 * Create a debounced function
 */
export function useDebounceFn<Args extends unknown[]>(
  fn: (...args: Args) => void,
  delay: number = 300
) {
  let timeout: ReturnType<typeof setTimeout> | null = null

  function debouncedFn(...args: Args) {
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      fn(...args)
    }, delay)
  }

  function cancel() {
    if (timeout) {
      clearTimeout(timeout)
      timeout = null
    }
  }

  return {
    debouncedFn,
    cancel
  }
}
