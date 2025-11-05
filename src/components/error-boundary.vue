<script setup lang="ts">
import { ref, onErrorCaptured } from 'vue'

interface Props {
  fallback?: boolean
  onError?: (error: Error) => void
}

const props = withDefaults(defineProps<Props>(), {
  fallback: true
})

const error = ref<Error | null>(null)
const isDev = import.meta.env.DEV

onErrorCaptured((err: Error) => {
  error.value = err

  if (props.onError) {
    props.onError(err)
  }

  // Log error in development
  if (isDev) {
    console.error('ErrorBoundary caught:', err)
  }

  // Prevent error from propagating
  return false
})

const reset = () => {
  error.value = null
}
</script>

<template>
  <div v-if="error && fallback" class="flex min-h-[400px] items-center justify-center p-8">
    <div class="card max-w-md p-6 text-center">
      <div class="mb-4 text-4xl">⚠️</div>
      <h2 class="mb-2 text-xl font-semibold text-destructive">Something went wrong</h2>
      <p class="mb-4 text-sm text-muted-foreground">
        An error occurred while rendering this component.
      </p>

      <details v-if="isDev" class="mb-4 text-left">
        <summary class="cursor-pointer text-sm font-medium">Error details</summary>
        <pre class="mt-2 overflow-auto rounded bg-muted p-2 text-xs">{{ error.message }}</pre>
      </details>

      <button type="button" @click="reset" class="btn-primary px-4 py-2">
        Try again
      </button>
    </div>
  </div>

  <slot v-else />
</template>
