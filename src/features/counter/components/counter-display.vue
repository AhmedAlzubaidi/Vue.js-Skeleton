<script setup lang="ts">
interface Props {
  count: number
  doubleCount: number
  isEven: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="card space-y-4 p-6">
    <div class="text-center">
      <p class="text-sm text-muted-foreground">Current Count</p>
      <p class="text-4xl font-bold" :class="isEven ? 'text-primary' : 'text-secondary'">
        {{ count }}
      </p>
    </div>

    <div class="grid grid-cols-2 gap-4 text-center">
      <div>
        <p class="text-sm text-muted-foreground">Double</p>
        <p class="text-xl font-semibold">{{ doubleCount }}</p>
      </div>
      <div>
        <p class="text-sm text-muted-foreground">Type</p>
        <p class="text-xl font-semibold">{{ isEven ? 'Even' : 'Odd' }}</p>
      </div>
    </div>
  </div>
</template>
