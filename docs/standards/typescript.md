# TypeScript standard

## Overview

Conventions that apply to most TyeScript files, but is targeted for the files in the `src/` directory.

## General

### Docstrings

- Must conform to [JSDoc](https://jsdoc.app/) syntax.

## Structure

- `src/`: Organise as page-layered, where each page should have its own directory and each sub-directory uses a type-layered structure.

```text
src/
├── platform/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── types/
│   │   │   │   ├── Props.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── Button.module.css
│   │   │   ├── Button.tsx
│   │   │   ├── Button.test.tsx
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   ├── constants/
│   │   ├── Durations.ts
│   │   ├── index.ts
│   │   └── ...
│   ├── containers/
│   │   ├── App/
│   │   │   ├── types/
│   │   │   │   ├── Props.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── App.tsx
│   │   │   ├── App.test.tsx
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   ├── enums/
│   │   ├── .ts
│   │   ├── index.ts
│   │   └── ...
│   ├── hooks/
│   │   ├── useLogger/
│   │   │   ├── types/
│   │   │   │   ├── UseLoggerState.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── userLogger.ts
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   ├── providers/
│   │   ├── StoreProvider/
│   │   │   ├── types/
│   │   │   │   ├── Props.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── context.ts
│   │   │   ├── StoreProvider.tsx
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   ├── services/
│   │   ├── BaseAPIService/
│   │   │   ├── types/
│   │   │   │   ├── NewOptions.ts
│   │   │   │   ├── RequestOptions.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── BaseAPIService.ts
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   ├── slices/
│   │   ├── createApplicationSlice/
│   │   │   ├── types/
│   │   │   │   ├── Slice.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── createApplicationSlice.ts
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   ├── types/
│   │   ├── State.ts
│   │   ├── index.ts
│   │   └── ...
│   ├── utilities/
│   │   ├── createLogger/
│   │   │   ├── types/
│   │   │   │   ├── Logger.ts
│   │   │   │   ├── index.ts
│   │   │   │   └── ...
│   │   │   ├── createLogger.ts
│   │   │   ├── index.ts
│   │   │   └── ...
│   │   └── ...
│   └── ...
├── home/
│   ├── components/
│   │   └── ...
│   ├── containers/
│   │   └── ...
│   ├── types/
│   │   ├── index.ts
│   │   └── ...
│   ├── index.ts
│   ├── Page.module.css
│   ├── Page.tsx
│   └── ...
├── global.css
├── main.ts
└── ...
```

> [!NOTE]
> For any files that do not fit into a page, use the special (shared) `src/platform/` directory, e.g. the global `Button.tsx` component would live in `src/platform/components/Button/`.

## Conventions

- Prefer `const` arrow functions with an explicit return type. Classes are for stateful models only.
- Import types with `import type`, enums and values normally.
- Group imports under a lower-case comment header — `// components`, `// constants`, `// hooks`, `// types`, `// utilities` etc. — and sort alphabetically within a group.
- Name things in full: `createLogger`, not `mkLogger`.
- Type-layered subdirectories that use nested directories, e.g. `src/<page>/components/`, do not use `index.ts` files and are imported directly as:

```typescript
import Button from '@/platform/components/Button';
```

### Classes

- Only one per file.
- Apply docstrings for classes and class functions.

### Constants

- Constants are `SCREAMING_SNAKE_CASE`; grouped in `PascalCase` files exported as `SCREAMING_SNAKE_CASE` (see `platform/constants`).
- Export each constant separately:

```typescript
export const CONSTANT = 'value';
```

### Enums

- One enum per file - file name should match enum name.
- Enum names and values should be in `PascalCase`.

### Functions

- For modules that are functions, e.g. `src/platform/utilities/createLogger.ts`, only one top-level function per module/file and make it the default export - the file name should match the function name.
- Avoid nesting functions within functions unless currying.
- Apply docstrings for function modules.

### Units

```text
src/platform/components/Button/
├── Button.module.css    implementation: each unit owns a CSS module
├── Button.tsx           implementation: default export, named after the directory
├── Button.test.tsx      colocated test
├── index.ts             barrel: `export { default } from './Button'` plus `export *` for each subdirectory
├── types/
│   ├── Props.ts         one type per file, default export named after the file
│   └── index.ts         `export type { default as Props } from './Props';`
└── utilities/           unit-private helpers, each subdirectory has its own barrel
    ├── createButtonVariants.ts
    └── index.ts
```

- Applies to:
  - `src/components/`
  - `src/containers/`
  - `src/providers/`
- Barrels contain re-exports only, never logic.
- Types live in the unit's `types/` directory, one per file, and are named `Props`, `HeaderProps`, `UseXState`,
  and so on. Never declare an `interface` or `type` inside an implementation file; ESLint enforces this, and
  exempts anything under a `types/` directory and any `.d.ts` file.
- Sub-directories a unit may have:
  - `types/`
  - `components/` (sub-components, e.g. compound `Card.Header`, typed with `Component<Props>`)
  - `utilities/`
- If two units need something, move it to a shared directory, i.e. `src/platform/**/*`.
- Tests sit next to the file they test as `Name.test.ts(x)`.
- Avoid accessing state from deeply nested components - keep components lazy; pass state as props. Exceptions to this are page units, they will be the unit to pass to their components.

## Accessibility

- Always add appropriate `aria-*` attributes to elements.
