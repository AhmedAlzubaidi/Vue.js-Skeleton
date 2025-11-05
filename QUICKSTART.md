# Quick Start Guide

Get up and running in 5 minutes!

## Installation

```bash
# Install dependencies
npm install
```

## Configuration

```bash
# Copy environment file
cp .env.example .env.development

# Edit with your settings (optional)
nano .env.development
```

## Development

```bash
# Start dev server (http://localhost:3000)
npm run dev
```

## Your First Feature

### 1. Create Feature Folder

```bash
mkdir -p src/features/my-feature/{components,composables}
```

### 2. Create a Composable

```typescript
// src/features/my-feature/composables/useMyFeature.ts
import { ref } from 'vue'

export function useMyFeature() {
  const data = ref<string>('Hello World')

  function updateData(newData: string) {
    data.value = newData
  }

  return { data, updateData }
}
```

### 3. Create a Component

```vue
<!-- src/features/my-feature/components/my-component.vue -->
<script setup lang="ts">
import { useMyFeature } from '../composables/useMyFeature'

const { data, updateData } = useMyFeature()
</script>

<template>
  <div class="card p-6">
    <h2 class="text-xl font-bold">{{ data }}</h2>
    <button @click="updateData('Updated!')" class="btn-primary mt-4 px-4 py-2">
      Update
    </button>
  </div>
</template>
```

### 4. Export Public API

```typescript
// src/features/my-feature/index.ts
export { useMyFeature } from './composables/useMyFeature'
export { default as MyComponent } from './components/my-component.vue'
```

### 5. Use in a View

```vue
<!-- src/views/home-view.vue -->
<script setup lang="ts">
import { MyComponent } from '@/features/my-feature'
</script>

<template>
  <MyComponent />
</template>
```

## Common Tasks

### Add a Route

```typescript
// src/router/index.ts
{
  path: '/my-page',
  name: 'my-page',
  component: () => import('@/views/my-page-view.vue'),
  meta: {
    title: 'My Page',
    requiresAuth: false
  }
}
```

### Create a Store

```typescript
// src/stores/my.store.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMyStore = defineStore('my-store', () => {
  const items = ref<string[]>([])

  function addItem(item: string) {
    items.value.push(item)
  }

  return { items, addItem }
})
```

### Add an API Service

```typescript
// src/services/my.service.ts
import { apiClient } from './api-client'

export interface MyData {
  id: string
  name: string
}

export const myService = {
  async getAll(): Promise<MyData[]> {
    return apiClient.get<MyData[]>('/my-data')
  }
}
```

### Write a Test

```typescript
// src/features/my-feature/composables/useMyFeature.test.ts
import { describe, it, expect } from 'vitest'
import { useMyFeature } from './useMyFeature'

describe('useMyFeature', () => {
  it('should initialize with default value', () => {
    const { data } = useMyFeature()
    expect(data.value).toBe('Hello World')
  })

  it('should update data', () => {
    const { data, updateData } = useMyFeature()
    updateData('New Value')
    expect(data.value).toBe('New Value')
  })
})
```

## Build for Production

```bash
# Build
npm run build

# Preview
npm run preview
```

## Next Steps

- Read the full [README.md](./README.md)
- Check out [CONTRIBUTING.md](./CONTRIBUTING.md)
- Explore the example counter feature in `src/features/counter`
- Customize Tailwind config in `tailwind.config.js`
- Add your API endpoints in `src/services/`

## Tips

- Use `@/` alias for imports from `src/`
- Run `npm run typecheck` to catch type errors
- Run `npm run lint:fix` to auto-fix linting issues
- Use `npm run test:watch` for TDD workflow
- Check `src/utils/` for helpful utilities

Happy coding!
