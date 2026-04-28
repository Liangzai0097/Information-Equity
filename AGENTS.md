# Agentic Coding Guidelines

## Build / Lint / Test Commands

```bash
# Root level (runs all workspaces)
npm run dev              # Start all dev servers
npm run build            # Build all workspaces
npm run test             # Run all tests
npm run lint             # Lint all workspaces
npm run lint:fix         # Fix linting issues
npm run format           # Format with Prettier

# Web Frontend (Next.js)
cd web-frontend
npm run dev              # Start dev server (localhost:3000)
npm run build            # Production build
npm run test             # Run Jest tests with coverage
npm run test:watch       # Watch mode
npm run test:e2e         # Run Cypress E2E tests
npm run lint             # ESLint
npm run type-check       # TypeScript check

# Mini Program (Taro)
cd mini-program
npm run dev:weapp        # Dev mode for WeChat
npm run dev:alipay       # Dev mode for Alipay
npm run build:weapp      # Build for WeChat
npm run test             # Run Jest tests
npm run test:watch       # Watch mode
npm run lint             # ESLint

# Single Test
npx jest --testPathPattern="ComponentName"           # Run specific test
npx jest --testPathPattern="ComponentName" --watch   # Watch specific test
```

## Code Style Guidelines

### TypeScript Configuration

- **Target**: ES2017+, strict mode enabled
- **Module**: ESNext with bundler resolution
- **Unused code**: Errors on unused locals/parameters (noUnusedLocals: true)
- **Always**: explicit return types for public APIs

### Formatting (Prettier)

```json
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

### Import Order (Enforced by ESLint)

```typescript
// 1. Built-in modules
import path from 'path';

// 2. External packages
import React from 'react';
import axios from 'axios';

// 3. Internal aliases
import { Button } from '@/components/Button';
import { useAuth } from '@hooks/useAuth';

// 4. Parent/sibling imports
import { helper } from '../utils/helper';
import { config } from './config';
```

### Naming Conventions

- **Components**: PascalCase (e.g., `NavigationCard.tsx`)
- **Hooks**: camelCase starting with `use` (e.g., `useAuth.ts`)
- **Utils/Helpers**: camelCase (e.g., `formatDate.ts`)
- **Styles**: Same name as component (e.g., `NavigationCard.scss`)
- **Constants**: UPPER_SNAKE_CASE for true constants
- **Types/Interfaces**: PascalCase (e.g., `UserProfile`, `ApiResponse`)

### File Organization

```
web-frontend/mini-program/
├── app/pages/           # Page components
├── components/          # Reusable components
│   ├── common/          # Shared UI components
│   ├── features/        # Domain-specific components
│   └── layouts/         # Layout wrappers
├── lib/                 # Utilities, hooks, API clients
├── types/               # Global TypeScript types
└── __tests__/           # Test files
```

### TypeScript Patterns

```typescript
// Interface naming: no I-prefix
interface UserProps {
  id: string;
  name: string;
}

// Function components: explicit return type optional for simple cases
export default function UserCard({ id, name }: UserProps) {
  return <div>{name}</div>;
}

// Hooks: always use prefix
export function useAuth() { ... }

// Avoid: explicit 'any' (warned by ESLint)
// Prefer: unknown + type guards
```

### Error Handling

```typescript
// Always handle async errors
try {
  await api.call();
} catch (error) {
  console.error('Operation failed:', error);
  // User-facing error handling
}

// Unused params: prefix with _
const unusedCallback = (_err: Error, _data: Data) => { ... };
```

### React Patterns

```typescript
// Props destructuring in parameters
function Card({ title, children }: CardProps) { ... }

// Hooks rules: follow rules-of-hooks ESLint rules
// - Only call at top level
// - Only call from React functions

// React imports: not needed in Next.js (automatic JSX runtime)
// In mini-program: import { useState } from 'react';
```

### Git Commit Convention

```
feat: 添加技能详情页面
fix: 修复登录表单验证错误
test: 添加技能卡片单元测试
refactor: 重构经验列表组件
style: 调整首页布局间距
docs: 更新 README 文档
```

## Workspace-Specific Notes

### Web Frontend (Next.js 14)

- Uses App Router (app/ directory)
- Path alias: `@/*` maps to root
- Styling: Tailwind CSS + CSS modules
- State: Zustand
- Data fetching: TanStack Query

### Mini Program (Taro)

- Multi-platform: WeChat + Alipay
- Path alias: `@/*` maps to src/
- State: Redux Toolkit
- Mock Taro APIs in tests via `__mocks__/@tarojs/`

### Testing

- **Framework**: Jest + Testing Library
- **Coverage thresholds**: 50% (branches/functions/lines/statements)
- **E2E**: Cypress (web-frontend only)
- **Test location**: `__tests__/` or co-located `*.test.ts`

## Important Reminders

- NEVER use `@ts-ignore` or `@ts-expect-error` - fix types instead
- NEVER use `as any` - use proper typing
- ALWAYS run `npm run type-check` before committing
- ALWAYS run `npm run lint:fix` before committing
- Keep coverage above 50% thresholds
