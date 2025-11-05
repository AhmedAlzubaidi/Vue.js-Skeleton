<script setup lang="ts">
import { ref } from 'vue'
import { useAsync } from '@/composables'
import ErrorBoundary from '@/components/error-boundary.vue'

const counter = ref(0)
const message = ref('')

// Example async operation
const { data, isLoading, isError, error, execute } = useAsync(async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  return { message: 'Data loaded successfully!' }
})

const increment = () => {
  counter.value++
}

const loadData = () => {
  execute()
}
</script>

<template>
  <ErrorBoundary>
    <div class="space-y-8">
      <!-- Hero Section -->
      <section class="text-center">
        <h1 class="mb-4 text-4xl font-bold tracking-tight">
          Welcome to Vue 3 + TypeScript
        </h1>
        <p class="text-lg text-muted-foreground">
          A production-ready skeleton with best practices built in
        </p>
      </section>

      <!-- Feature Cards -->
      <section class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div class="card p-6">
          <h3 class="mb-2 text-lg font-semibold">Type Safe</h3>
          <p class="text-sm text-muted-foreground">
            Strict TypeScript configuration with comprehensive typing throughout the application.
          </p>
        </div>

        <div class="card p-6">
          <h3 class="mb-2 text-lg font-semibold">Best Practices</h3>
          <p class="text-sm text-muted-foreground">
            Following Vue 3 Composition API patterns with proper separation of concerns.
          </p>
        </div>

        <div class="card p-6">
          <h3 class="mb-2 text-lg font-semibold">Accessible</h3>
          <p class="text-sm text-muted-foreground">
            Built with accessibility in mind, including ARIA labels and keyboard navigation.
          </p>
        </div>

        <div class="card p-6">
          <h3 class="mb-2 text-lg font-semibold">Testing Ready</h3>
          <p class="text-sm text-muted-foreground">
            Vitest configured for unit testing with example patterns included.
          </p>
        </div>

        <div class="card p-6">
          <h3 class="mb-2 text-lg font-semibold">State Management</h3>
          <p class="text-sm text-muted-foreground">
            Pinia stores with TypeScript support and persistence capabilities.
          </p>
        </div>

        <div class="card p-6">
          <h3 class="mb-2 text-lg font-semibold">Tailwind CSS</h3>
          <p class="text-sm text-muted-foreground">
            Utility-first CSS with design tokens and dark mode support.
          </p>
        </div>
      </section>

      <!-- Interactive Example -->
      <section class="card p-6">
        <h2 class="mb-4 text-2xl font-semibold">Interactive Example</h2>

        <div class="space-y-4">
          <div class="flex items-center gap-4">
            <button
              type="button"
              @click="increment"
              class="btn-primary px-4 py-2"
              aria-label="Increment counter"
            >
              Count is: {{ counter }}
            </button>
            <button
              type="button"
              @click="counter = 0"
              class="btn-secondary px-4 py-2"
              aria-label="Reset counter"
            >
              Reset
            </button>
          </div>

          <div>
            <input
              v-model="message"
              type="text"
              placeholder="Type something..."
              class="input w-full max-w-md"
              aria-label="Message input"
            />
            <p v-if="message" class="mt-2 text-sm text-muted-foreground">
              You typed: {{ message }}
            </p>
          </div>

          <div>
            <button
              type="button"
              @click="loadData"
              :disabled="isLoading"
              class="btn-primary px-4 py-2 disabled:opacity-50"
              aria-label="Load data"
            >
              {{ isLoading ? 'Loading...' : 'Load Data' }}
            </button>

            <p v-if="data" class="mt-2 text-sm text-green-600">
              {{ data.message }}
            </p>

            <p v-if="isError" class="mt-2 text-sm text-destructive">
              Error: {{ error?.message }}
            </p>
          </div>
        </div>
      </section>

      <!-- Documentation Links -->
      <section class="text-center">
        <h2 class="mb-4 text-2xl font-semibold">Documentation</h2>
        <div class="flex flex-wrap justify-center gap-4">
          <a
            href="https://vuejs.org/"
            target="_blank"
            rel="noopener noreferrer"
            class="focus-ring rounded-lg border border-border p-4 transition-colors hover:border-primary"
          >
            <span class="font-medium">Vue 3 Docs</span>
          </a>
          <a
            href="https://www.typescriptlang.org/docs/"
            target="_blank"
            rel="noopener noreferrer"
            class="focus-ring rounded-lg border border-border p-4 transition-colors hover:border-primary"
          >
            <span class="font-medium">TypeScript Docs</span>
          </a>
          <a
            href="https://tailwindcss.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            class="focus-ring rounded-lg border border-border p-4 transition-colors hover:border-primary"
          >
            <span class="font-medium">Tailwind Docs</span>
          </a>
        </div>
      </section>
    </div>
  </ErrorBoundary>
</template>
