# Project Checklist

Use this checklist to ensure your project setup and development process follows best practices.

## Initial Setup

- [ ] Node.js >= 20.0.0 installed
- [ ] npm >= 10.0.0 installed
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.development` created and configured
- [ ] Git initialized (if needed)
- [ ] VS Code extensions installed

## Before First Commit

- [ ] All tests passing (`npm run test`)
- [ ] No TypeScript errors (`npm run typecheck`)
- [ ] No linting errors (`npm run lint`)
- [ ] Code formatted (`npm run format`)
- [ ] Development server runs (`npm run dev`)
- [ ] Production build succeeds (`npm run build`)

## Feature Development

- [ ] Feature folder created in `src/features/`
- [ ] Components are typed with interfaces
- [ ] Composables tested with unit tests
- [ ] Services use the API client
- [ ] Types defined in feature or shared types
- [ ] Public API exported through `index.ts`
- [ ] Accessibility considered (ARIA, keyboard)
- [ ] Error handling implemented
- [ ] Loading states handled
- [ ] Empty states considered

## Component Checklist

- [ ] Uses `<script setup>` syntax
- [ ] Props typed with interface
- [ ] Emits typed with interface
- [ ] Proper accessibility attributes
- [ ] Keyboard navigation support
- [ ] Focus management
- [ ] Responsive design
- [ ] Dark mode compatible
- [ ] Loading/error states
- [ ] Empty states

## Composable Checklist

- [ ] Pure function (when possible)
- [ ] Returns typed object
- [ ] Unit tests written
- [ ] Error handling
- [ ] Cleanup (if needed)
- [ ] Documentation/comments
- [ ] Follows `useSomething` naming

## Store Checklist

- [ ] Uses Composition API pattern
- [ ] State properly typed
- [ ] Getters are computed
- [ ] Actions properly typed
- [ ] Persistence configured (if needed)
- [ ] No business logic (use services)
- [ ] Error handling

## Service Checklist

- [ ] Uses API client
- [ ] All methods typed
- [ ] Proper error handling
- [ ] Request/response typed
- [ ] No direct component usage
- [ ] Exported from service index

## Testing Checklist

- [ ] Unit tests for utilities (100%)
- [ ] Unit tests for composables (>80%)
- [ ] Component tests for critical paths
- [ ] Edge cases covered
- [ ] Error scenarios tested
- [ ] Mocks properly typed
- [ ] Test descriptions clear

## Accessibility Checklist

- [ ] Semantic HTML used
- [ ] ARIA labels where needed
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Color contrast meets WCAG AA
- [ ] Screen reader tested
- [ ] Focus trap in modals
- [ ] Skip to main content link

## Performance Checklist

- [ ] Route-level code splitting
- [ ] Components lazy loaded (when needed)
- [ ] Images optimized
- [ ] No unnecessary re-renders
- [ ] Computed used for derived state
- [ ] Debouncing for expensive operations
- [ ] No memory leaks
- [ ] Bundle size checked (`npm run analyze`)

## Security Checklist

- [ ] No unsanitized HTML (`v-html`)
- [ ] Input validation implemented
- [ ] API errors don't expose internals
- [ ] Authentication tokens secure
- [ ] HTTPS in production
- [ ] Environment variables validated
- [ ] XSS prevention considered
- [ ] CSRF protection (if applicable)

## Code Quality Checklist

- [ ] No `any` types
- [ ] No unused variables/imports
- [ ] Consistent naming conventions
- [ ] Functions are small and focused
- [ ] No code duplication
- [ ] Comments for complex logic
- [ ] JSDoc for public APIs
- [ ] Console logs removed

## Git Checklist

- [ ] `.gitignore` properly configured
- [ ] Sensitive files not committed
- [ ] Commit messages follow convention
- [ ] Branch name descriptive
- [ ] No merge conflicts
- [ ] PR description clear
- [ ] Tests pass in CI
- [ ] Code reviewed

## Pre-Deployment Checklist

- [ ] All tests passing
- [ ] TypeScript build succeeds
- [ ] Production build succeeds
- [ ] Environment variables set
- [ ] API URLs updated
- [ ] Error tracking configured
- [ ] Analytics configured (if needed)
- [ ] Performance tested
- [ ] Accessibility tested
- [ ] Cross-browser tested

## Production Checklist

- [ ] HTTPS enabled
- [ ] Gzip/Brotli compression enabled
- [ ] Caching headers set
- [ ] CDN configured (if needed)
- [ ] Error tracking active
- [ ] Monitoring active
- [ ] Backup strategy in place
- [ ] Rollback plan ready

## Documentation Checklist

- [ ] README updated
- [ ] API changes documented
- [ ] Breaking changes noted
- [ ] Examples provided
- [ ] Comments added to complex code
- [ ] Architecture docs updated
- [ ] Deployment docs updated

## Maintenance Checklist

### Weekly
- [ ] Check for dependency updates
- [ ] Review error logs
- [ ] Monitor performance metrics

### Monthly
- [ ] Update dependencies
- [ ] Run security audit (`npm audit`)
- [ ] Review code coverage
- [ ] Clean up unused code
- [ ] Update documentation

### Quarterly
- [ ] Major version upgrades
- [ ] Architecture review
- [ ] Performance audit
- [ ] Security review
- [ ] User feedback review

## New Team Member Onboarding

- [ ] Read README.md
- [ ] Read QUICKSTART.md
- [ ] Read ARCHITECTURE.md
- [ ] Set up development environment
- [ ] Run all commands successfully
- [ ] Build a small feature
- [ ] Submit first PR
- [ ] Code review training

## Code Review Checklist

### Reviewer
- [ ] Code follows style guide
- [ ] Tests are adequate
- [ ] Types are correct
- [ ] No obvious bugs
- [ ] Performance considered
- [ ] Security considered
- [ ] Accessibility considered
- [ ] Documentation updated

### Author
- [ ] Self-reviewed code
- [ ] Tests added/updated
- [ ] Linting passes
- [ ] TypeScript compiles
- [ ] PR description complete
- [ ] Screenshots (if UI changes)
- [ ] Breaking changes noted

## Release Checklist

- [ ] Version number updated
- [ ] Changelog updated
- [ ] All tests passing
- [ ] Documentation updated
- [ ] Release notes written
- [ ] Tagged in git
- [ ] Deployed to staging
- [ ] Smoke tested
- [ ] Deployed to production
- [ ] Monitoring active

## Emergency Checklist

### If Production Breaks

1. [ ] Identify the issue
2. [ ] Check error tracking logs
3. [ ] Rollback if necessary
4. [ ] Communicate with team
5. [ ] Fix the issue
6. [ ] Test the fix
7. [ ] Deploy the fix
8. [ ] Verify fix in production
9. [ ] Post-mortem analysis
10. [ ] Prevent recurrence

## Best Practices Summary

### DO
- ✅ Use TypeScript strictly
- ✅ Write tests for new code
- ✅ Keep components small
- ✅ Use composables for logic
- ✅ Follow naming conventions
- ✅ Add accessibility attributes
- ✅ Handle errors gracefully
- ✅ Document complex code

### DON'T
- ❌ Use `any` type
- ❌ Skip tests
- ❌ Commit console.logs
- ❌ Hardcode values
- ❌ Ignore TypeScript errors
- ❌ Skip accessibility
- ❌ Commit broken code
- ❌ Leave TODO comments

## Quick Commands Reference

```bash
# Development
npm run dev              # Start dev server
npm run build            # Production build
npm run preview          # Preview build

# Quality
npm run typecheck        # Check types
npm run lint             # Lint code
npm run lint:fix         # Fix linting
npm run format           # Format code
npm run format:check     # Check formatting

# Testing
npm run test             # Run tests
npm run test:watch       # Watch mode
npm run test:coverage    # Coverage
```

## Support

Need help? Check these resources:

1. [README.md](./README.md)
2. [QUICKSTART.md](./QUICKSTART.md)
3. [ARCHITECTURE.md](./ARCHITECTURE.md)
4. [INSTALLATION.md](./INSTALLATION.md)
5. [Vue 3 Docs](https://vuejs.org/)
6. [TypeScript Docs](https://www.typescriptlang.org/)

---

**Keep this checklist handy and review it regularly!**
