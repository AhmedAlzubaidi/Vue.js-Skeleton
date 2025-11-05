<script setup lang="ts">
import { useAppStore } from '@/stores'

const appStore = useAppStore()

const toggleTheme = () => {
  appStore.setTheme(appStore.isDarkMode ? 'light' : 'dark')
}
</script>

<template>
  <div class="min-h-screen bg-background text-foreground">
    <!-- Skip to main content link for accessibility -->
    <a href="#main-content" class="skip-to-main"> Skip to main content </a>

    <!-- Header -->
    <header class="border-b border-border bg-card">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <div class="flex items-center gap-4">
          <h1 class="text-xl font-bold">{{ $route.meta.title || 'Vue App' }}</h1>
        </div>

        <nav class="flex items-center gap-4" aria-label="Main navigation">
          <RouterLink
            to="/"
            class="focus-ring rounded px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            Home
          </RouterLink>
          <RouterLink
            to="/about"
            class="focus-ring rounded px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            About
          </RouterLink>

          <button
            type="button"
            @click="toggleTheme"
            class="focus-ring rounded p-2 transition-colors hover:bg-accent"
            aria-label="Toggle theme"
          >
            <span v-if="appStore.isDarkMode">🌙</span>
            <span v-else>☀️</span>
          </button>
        </nav>
      </div>
    </header>

    <!-- Main content -->
    <main id="main-content" class="mx-auto max-w-7xl px-4 py-8">
      <RouterView />
    </main>

    <!-- Footer -->
    <footer class="mt-auto border-t border-border bg-card">
      <div class="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-muted-foreground">
        <p>&copy; {{ new Date().getFullYear() }} Vue App. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>
