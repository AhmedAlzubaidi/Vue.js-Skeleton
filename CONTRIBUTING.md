# Contributing Guide

Thank you for considering contributing to this project!

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Copy environment file: `cp .env.example .env.development`
4. Start development server: `npm run dev`

## Code Standards

### TypeScript

- Use strict TypeScript - no `any` types
- Prefer interfaces over types for object shapes
- Use enums for fixed sets of values
- Add JSDoc comments for complex functions

### Vue Components

- Use `<script setup>` syntax
- Define typed props and emits
- Keep components under 200 lines
- Extract complex logic to composables
- One component per file

### Naming Conventions

- **Files**: `kebab-case.vue`, `camelCase.ts`
- **Components**: PascalCase
- **Composables**: `useSomething`
- **Stores**: `something.store.ts`
- **Services**: `something.service.ts`

### Testing

- Write tests for all new features
- Aim for >70% coverage
- Use descriptive test names
- Test edge cases and error states

Run tests:

```bash
npm run test
```

### Commits

Use conventional commit format:

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation
- `style:` - Formatting
- `refactor:` - Code restructuring
- `test:` - Tests
- `chore:` - Maintenance

Example:

```
feat: add user profile page
fix: resolve navigation bug
docs: update README with deployment info
```

## Pull Request Process

1. Create a feature branch: `git checkout -b feat/my-feature`
2. Make your changes
3. Run linting: `npm run lint`
4. Run tests: `npm run test`
5. Run type checking: `npm run typecheck`
6. Commit your changes
7. Push to your fork
8. Open a pull request

### PR Checklist

- [ ] Code follows project style guide
- [ ] Tests added/updated and passing
- [ ] TypeScript types are correct
- [ ] Documentation updated if needed
- [ ] No console errors or warnings
- [ ] Accessibility considered

## Questions?

Feel free to open an issue for any questions or concerns.
