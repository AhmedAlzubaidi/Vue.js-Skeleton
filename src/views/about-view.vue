<script setup lang="ts">
import { computed } from 'vue'
import { env } from '@/config/env'

const features = [
  {
    title: 'Vue 3 Composition API',
    description: 'Modern component architecture with script setup syntax'
  },
  {
    title: 'TypeScript',
    description: 'Strict typing throughout the application'
  },
  {
    title: 'Vite',
    description: 'Lightning fast build tool and dev server'
  },
  {
    title: 'Vue Router',
    description: 'Type-safe routing with navigation guards'
  },
  {
    title: 'Pinia',
    description: 'Intuitive state management with TypeScript support'
  },
  {
    title: 'Tailwind CSS',
    description: 'Utility-first CSS with custom design tokens'
  },
  {
    title: 'Vitest',
    description: 'Fast unit testing powered by Vite'
  },
  {
    title: 'ESLint & Prettier',
    description: 'Code quality and formatting enforcement'
  }
]

const appVersion = computed(() => env.appVersion)
</script>

<template>
  <div class="space-y-8">
    <section class="text-center">
      <h1 class="mb-4 text-4xl font-bold tracking-tight">About This Project</h1>
      <p class="text-lg text-muted-foreground">
        A comprehensive Vue 3 + TypeScript skeleton built with production best practices
      </p>
      <p class="mt-2 text-sm text-muted-foreground">Version: {{ appVersion }}</p>
    </section>

    <section class="card p-6">
      <h2 class="mb-4 text-2xl font-semibold">Features</h2>
      <div class="grid gap-4 md:grid-cols-2">
        <div
          v-for="feature in features"
          :key="feature.title"
          class="rounded-lg border border-border p-4"
        >
          <h3 class="mb-2 font-semibold">{{ feature.title }}</h3>
          <p class="text-sm text-muted-foreground">{{ feature.description }}</p>
        </div>
      </div>
    </section>

    <section class="card p-6">
      <h2 class="mb-4 text-2xl font-semibold">Architecture</h2>
      <div class="space-y-4 text-muted-foreground">
        <div>
          <h3 class="mb-2 font-semibold text-foreground">Feature-First Structure</h3>
          <p class="text-sm">
            Organized by domain features rather than technical layers, promoting modularity and
            scalability.
          </p>
        </div>

        <div>
          <h3 class="mb-2 font-semibold text-foreground">Type Safety</h3>
          <p class="text-sm">
            Strict TypeScript configuration with no implicit any, ensuring type safety throughout
            the application.
          </p>
        </div>

        <div>
          <h3 class="mb-2 font-semibold text-foreground">Service Layer</h3>
          <p class="text-sm">
            Centralized API client with typed services, separating data fetching logic from
            components.
          </p>
        </div>

        <div>
          <h3 class="mb-2 font-semibold text-foreground">Composables</h3>
          <p class="text-sm">
            Reusable composition functions for common patterns like async operations, debouncing,
            and notifications.
          </p>
        </div>

        <div>
          <h3 class="mb-2 font-semibold text-foreground">Accessibility</h3>
          <p class="text-sm">
            WCAG compliant with proper ARIA labels, keyboard navigation, and focus management.
          </p>
        </div>
      </div>
    </section>

    <section class="card p-6">
      <h2 class="mb-4 text-2xl font-semibold">Getting Started</h2>
      <div class="space-y-4">
        <div>
          <h3 class="mb-2 font-semibold">1. Install Dependencies</h3>
          <pre class="rounded bg-muted p-3 text-sm"><code>npm install</code></pre>
        </div>

        <div>
          <h3 class="mb-2 font-semibold">2. Start Development Server</h3>
          <pre class="rounded bg-muted p-3 text-sm"><code>npm run dev</code></pre>
        </div>

        <div>
          <h3 class="mb-2 font-semibold">3. Build for Production</h3>
          <pre class="rounded bg-muted p-3 text-sm"><code>npm run build</code></pre>
        </div>

        <div>
          <h3 class="mb-2 font-semibold">4. Run Tests</h3>
          <pre class="rounded bg-muted p-3 text-sm"><code>npm run test</code></pre>
        </div>
      </div>
    </section>
  </div>
</template>
