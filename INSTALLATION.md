# Installation Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** >= 20.0.0
- **npm** >= 10.0.0

Check your versions:

```bash
node --version
npm --version
```

## Step-by-Step Installation

### 1. Clone or Download

If you're using this as a template, you already have the files. Otherwise:

```bash
git clone <repository-url>
cd vue-app
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required packages:
- Vue 3 and core libraries
- TypeScript and build tools
- Tailwind CSS
- Testing frameworks
- Linting and formatting tools

**Expected installation time**: 1-3 minutes

### 3. Configure Environment

Copy the environment template:

```bash
cp .env.example .env.development
```

Edit `.env.development` with your settings:

```env
VITE_APP_TITLE=Your App Name
VITE_API_BASE_URL=http://localhost:8000/api
VITE_ENABLE_ANALYTICS=false
```

### 4. Verify Installation

Run the development server:

```bash
npm run dev
```

You should see:

```
VITE v5.4.11  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

Open `http://localhost:3000` in your browser. You should see the welcome page.

### 5. Run Tests

Verify everything is working:

```bash
npm run test
```

All tests should pass:

```
✓ src/utils/formatting.test.ts (7 tests)
✓ src/utils/validation.test.ts (6 tests)
✓ src/features/counter/composables/useCounter.test.ts (8 tests)

Test Files  3 passed (3)
Tests  21 passed (21)
```

### 6. Check Type Safety

```bash
npm run typecheck
```

Should complete without errors.

### 7. Lint Code

```bash
npm run lint
```

Should show no errors (warnings are okay initially).

## Troubleshooting

### Issue: "Cannot find module"

**Solution**: Delete `node_modules` and reinstall

```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Port 3000 already in use

**Solution**: Stop the process using port 3000 or change the port

```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- --port 3001
```

### Issue: TypeScript errors in IDE

**Solution**: Reload your IDE and select the workspace TypeScript version

In VS Code:
1. Open any `.ts` file
2. Click the TypeScript version in the bottom right
3. Select "Use Workspace Version"

### Issue: ESLint errors

**Solution**: Install the ESLint extension for your IDE

For VS Code:
1. Install "ESLint" extension by Microsoft
2. Reload window

### Issue: Prettier not formatting

**Solution**: Set Prettier as default formatter

In VS Code:
1. Open Settings (Cmd/Ctrl + ,)
2. Search "default formatter"
3. Select "Prettier - Code formatter"
4. Enable "Format on Save"

### Issue: Tests failing

**Solution**: Clear test cache

```bash
npm run test -- --clearCache
npm run test
```

## Verify Installation Checklist

- [ ] `npm install` completed successfully
- [ ] `npm run dev` starts without errors
- [ ] Browser shows welcome page at `http://localhost:3000`
- [ ] `npm run test` all tests pass
- [ ] `npm run typecheck` completes without errors
- [ ] `npm run lint` shows no critical errors
- [ ] Hot reload works (edit a file and see changes)

## Next Steps

Once installation is verified:

1. Read [QUICKSTART.md](./QUICKSTART.md) for a quick guide
2. Read [README.md](./README.md) for complete documentation
3. Check [ARCHITECTURE.md](./ARCHITECTURE.md) for architecture details
4. Start building your features!

## IDE Setup

### VS Code (Recommended)

The project includes VS Code settings. Install recommended extensions:

1. Open Command Palette (Cmd/Ctrl + Shift + P)
2. Type "Show Recommended Extensions"
3. Install all recommended extensions

**Recommended Extensions**:
- Vue - Official
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Auto Rename Tag
- Color Highlight

### Other IDEs

For WebStorm, PHPStorm, or other JetBrains IDEs:

1. Enable ESLint: Settings → Languages & Frameworks → JavaScript → Code Quality Tools → ESLint
2. Enable Prettier: Settings → Languages & Frameworks → JavaScript → Prettier
3. Install Vue.js plugin

## Performance Tips

### Faster Development

```bash
# Use a faster package manager (optional)
npm install -g pnpm
pnpm install
pnpm dev
```

### Reduce Memory Usage

If you encounter memory issues:

```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=4096"
npm run dev
```

## Docker Setup (Optional)

If you prefer Docker:

Create `Dockerfile`:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 3000

CMD ["npm", "run", "dev", "--", "--host"]
```

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    volumes:
      - .:/app
      - /app/node_modules
    environment:
      - VITE_API_BASE_URL=http://localhost:8000/api
```

Run:

```bash
docker-compose up
```

## Common Installation Errors

### Error: EACCES permission denied

**Solution**: Fix npm permissions

```bash
sudo chown -R $USER:$GROUP ~/.npm
sudo chown -R $USER:$GROUP ~/.config
```

### Error: gyp ERR! (Windows)

**Solution**: Install build tools

```bash
npm install --global windows-build-tools
```

### Error: Python not found

**Solution**: Install Python 3

```bash
# macOS
brew install python3

# Ubuntu/Debian
sudo apt-get install python3

# Windows
# Download from python.org
```

## Getting Help

If you encounter issues:

1. Check the [Troubleshooting](#troubleshooting) section
2. Search existing issues on GitHub
3. Check Vue 3, Vite, and TypeScript documentation
4. Ask in the community forums

## System Requirements

### Minimum
- Node.js 20.x
- 2 GB RAM
- 1 GB free disk space

### Recommended
- Node.js 20.x (latest LTS)
- 4 GB RAM
- 2 GB free disk space
- SSD for faster builds

## Success Indicators

You know the installation is successful when:

1. Dev server starts in under 5 seconds
2. Hot reload works instantly
3. Tests run and pass
4. No TypeScript errors
5. Browser console has no errors
6. Page loads and is interactive

## Ready to Code!

Once everything is installed and verified, you're ready to start development!

See [QUICKSTART.md](./QUICKSTART.md) to build your first feature.
