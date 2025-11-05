import { ref, type Ref } from 'vue'
import type { AsyncDataState } from '@/types'

/**
 * Composable for handling async operations with loading/error states
 */
export function useAsync<T, Args extends unknown[] = []>(
  asyncFn: (...args: Args) => Promise<T>
) {
  const data = ref<T | null>(null) as Ref<T | null>
  const error = ref<Error | null>(null)
  const state = ref<AsyncDataState>('idle')

  const isLoading = ref(false)
  const isError = ref(false)
  const isSuccess = ref(false)

  async function execute(...args: Args): Promise<T | null> {
    state.value = 'loading'
    isLoading.value = true
    isError.value = false
    isSuccess.value = false
    error.value = null

    try {
      const result = await asyncFn(...args)
      data.value = result
      state.value = 'success'
      isSuccess.value = true
      return result
    } catch (err) {
      error.value = err instanceof Error ? err : new Error(String(err))
      state.value = 'error'
      isError.value = true
      return null
    } finally {
      isLoading.value = false
    }
  }

  function reset() {
    data.value = null
    error.value = null
    state.value = 'idle'
    isLoading.value = false
    isError.value = false
    isSuccess.value = false
  }

  return {
    data,
    error,
    state,
    isLoading,
    isError,
    isSuccess,
    execute,
    reset
  }
}
