<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import DefaultLayout from '@/layouts/default-layout.vue'
import BlankLayout from '@/layouts/blank-layout.vue'

const route = useRoute()

const layout = computed(() => {
  const layoutName = route.meta.layout || 'default'
  return layoutName === 'blank' ? BlankLayout : DefaultLayout
})
</script>

<template>
  <component :is="layout" />
</template>
