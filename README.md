# Vue 3 + TypeScript Production Skeleton

A production-ready Vue 3 skeleton project with TypeScript, featuring best practices, comprehensive tooling, and a scalable architecture.

## Features

- **Vue 3** with Composition API and `<script setup>` syntax
- **TypeScript** with strict type checking
- **Vite** for lightning-fast builds and HMR
- **Vue Router** with typed routes and navigation guards
- **Pinia** for state management with TypeScript support and persistence
- **Tailwind CSS** with custom design tokens and dark mode
- **Vitest** for unit testing with coverage reporting
- **ESLint + Prettier** for code quality and formatting
- **Accessibility** utilities and best practices built-in
- **Feature-first** architecture for scalability

## Project Structure

```
vue-app/
├── src/
│   ├── assets/           # Static assets (images, fonts, styles)
│   │   └── styles/       # Global styles and tokens
│   ├── components/       # Shared components
│   ├── composables/      # Reusable composition functions
│   ├── config/           # Configuration files
│   ├── features/         # Feature modules (feature-first architecture)
│   │   └── counter/      # Example feature
│   ├── layouts/          # Layout components
│   ├── plugins/          # Plugin configurations
│   ├── router/           # Router configuration and guards
│   ├── services/         # API services and clients
│   ├── stores/           # Pinia stores
│   ├── test/             # Test utilities and setup
│   ├── types/            # TypeScript type definitions
│   ├── utils/            # Utility functions
│   │   └── a11y/         # Accessibility utilities
│   ├── views/            # Route view components
│   ├── App.vue           # Root component
│   └── main.ts           # Application entry point
├── public/               # Public static files
├── .env.example          # Environment variables template
├── index.html            # HTML entry point
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
├── vitest.config.ts      # Vitest configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── eslint.config.js      # ESLint configuration
```

## Getting Started

### Prerequisites

- Node.js >= 20.0.0
- npm >= 10.0.0

### Installation

1. Clone the repository or use this skeleton as a template
2. Install dependencies:

```bash
npm install
```

3. Copy environment variables:

```bash
cp .env.example .env.development
```

4. Update environment variables in `.env.development` as needed

### Development

Start the development server with hot reload:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Building for Production

Build the application for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run typecheck` - Run TypeScript type checking
- `npm run lint` - Lint code with ESLint
- `npm run lint:fix` - Lint and auto-fix issues
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:ui` - Run tests with UI
- `npm run test:coverage` - Run tests with coverage report

## Architecture

### Feature-First Structure

This project follows a feature-first architecture. Each feature is self-contained with its own:

- Components
- Composables
- Services
- Stores (if needed)
- Types
- Tests

Example feature structure:

```
features/
└── counter/
    ├── components/
    ├── composables/
    ├── index.ts          # Public API
    └── tests/
```

### Type Safety

The project uses strict TypeScript configuration:

- No implicit `any`
- Strict null checks
- No unused locals/parameters
- Exact optional property types

All API responses, store states, and component props are fully typed.

### State Management

Pinia stores are used for global state management:

- **app.store.ts** - Application-wide state (theme, sidebar, loading)
- **user.store.ts** - User authentication and profile data

Stores use the Composition API pattern and include persistence where needed.

### Routing

Vue Router is configured with:

- Typed route names via enum
- Route metadata for authentication and layouts
- Navigation guards for auth checks
- Scroll behavior management

### Styling

Tailwind CSS is used with:

- Custom design tokens via CSS variables
- Dark mode support
- Responsive design utilities
- Accessibility-focused classes

### API Integration

API calls are handled through:

- Typed API client (`api-client.ts`)
- Service modules for different domains
- Error handling with custom error classes
- Request/response interceptors

### Testing

Vitest is configured for unit testing:

- Fast execution with Vite
- Vue Testing Library integration
- Coverage reporting
- Example test patterns included

Run tests:

```bash
npm run test
```

Generate coverage:

```bash
npm run test:coverage
```

## Accessibility

The project includes comprehensive accessibility support:

- **Focus management** - Focus trap utilities for modals
- **Screen reader support** - Announcement utilities
- **Keyboard navigation** - Arrow navigation helpers
- **ARIA attributes** - Proper semantic HTML and ARIA labels
- **Color contrast** - WCAG AA compliant color tokens

Accessibility utilities are available in `src/utils/a11y/`.

## Environment Variables

Create a `.env.development` file based on `.env.example`:

```env
VITE_APP_TITLE=Vue App
VITE_API_BASE_URL=http://localhost:8000/api
VITE_ENABLE_ANALYTICS=false
```

Access environment variables in code:

```typescript
import { env } from '@/config/env'

console.log(env.apiBaseUrl)
```

## Code Quality

### ESLint

ESLint is configured with:

- Vue 3 plugin
- TypeScript support
- Accessibility rules
- Prettier integration

### Prettier

Prettier is configured for consistent formatting with:

- Tailwind CSS class sorting
- Single quotes
- No semicolons
- 100 character line width

## Best Practices

### Component Design

- Use `<script setup>` syntax
- Define props with TypeScript interfaces
- Emit events with typed payloads
- Keep components small and focused
- Extract logic to composables

Example:

```vue
<script setup lang="ts">
interface Props {
  title: string
  count?: number
}

interface Emits {
  (e: 'update', value: number): void
}

const props = withDefaults(defineProps<Props>(), {
  count: 0
})

const emit = defineEmits<Emits>()
</script>
```

### Composables

- Return typed objects
- Keep functions pure when possible
- Use descriptive names with `use` prefix
- Test independently

Example:

```typescript
export function useCounter(initialValue: number = 0) {
  const count = ref(initialValue)

  function increment() {
    count.value++
  }

  return { count, increment }
}
```

### Services

- One service per domain
- All API calls through typed client
- Handle errors consistently
- Return typed responses

Example:

```typescript
export const userService = {
  async getUser(id: string): Promise<User> {
    return apiClient.get<User>(`/users/${id}`)
  }
}
```

## Deployment

### Build Optimization

The production build includes:

- Code splitting by route
- Tree shaking
- CSS purging
- Asset optimization

### Environment Setup

1. Set production environment variables
2. Update API base URL
3. Enable analytics if needed
4. Configure error tracking

### Static Hosting

The built files in `dist/` can be deployed to any static hosting:

- Vercel
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

## Adding New Features

1. Create feature folder in `src/features/`
2. Add components, composables, types
3. Export public API through `index.ts`
4. Write tests
5. Import and use in views/components

Example:

```bash
mkdir -p src/features/todos/{components,composables}
touch src/features/todos/index.ts
```

## Troubleshooting

### Type Errors

Run type checking:

```bash
npm run typecheck
```

### Build Errors

Clear cache and rebuild:

```bash
rm -rf node_modules/.vite
npm run build
```

### Test Failures

Run tests in watch mode for debugging:

```bash
npm run test:watch
```

## Contributing

1. Follow the existing code style
2. Write tests for new features
3. Update documentation
4. Run linting and formatting before committing

## License

MIT

## Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vitest Documentation](https://vitest.dev/)
