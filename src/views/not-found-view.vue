<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const goHome = () => {
  router.push({ name: 'home' })
}

const goBack = () => {
  router.back()
}
</script>

<template>
  <div class="flex min-h-[80vh] items-center justify-center">
    <div class="text-center">
      <h1 class="mb-4 text-9xl font-bold">404</h1>
      <h2 class="mb-4 text-3xl font-semibold">Page Not Found</h2>
      <p class="mb-8 text-muted-foreground">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <div class="flex justify-center gap-4">
        <button type="button" @click="goBack" class="btn-secondary px-6 py-3">
          Go Back
        </button>
        <button type="button" @click="goHome" class="btn-primary px-6 py-3">
          Go Home
        </button>
      </div>
    </div>
  </div>
</template>
