<script setup lang="ts">
interface Emits {
  (e: 'increment'): void
  (e: 'decrement'): void
  (e: 'reset'): void
}

const emit = defineEmits<Emits>()
</script>

<template>
  <div class="flex flex-wrap justify-center gap-3">
    <button
      type="button"
      @click="emit('decrement')"
      class="btn-secondary px-6 py-2"
      aria-label="Decrement counter"
    >
      -
    </button>

    <button
      type="button"
      @click="emit('reset')"
      class="btn-ghost px-6 py-2"
      aria-label="Reset counter"
    >
      Reset
    </button>

    <button
      type="button"
      @click="emit('increment')"
      class="btn-primary px-6 py-2"
      aria-label="Increment counter"
    >
      +
    </button>
  </div>
</template>
