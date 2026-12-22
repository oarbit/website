# CSS standard

## Overview

Applies to all the CSS files.

## General

### Tokens

- Every value comes from a token. The tokens are the constants in
  [`src/platform/constants`](../../src/platform/constants), rendered into the page as custom properties by [`createTokensCss`](../../src/platform/utilities/createTokensCss). A literal colour, radius, shadow or type size in a module is a bug unless it is on the exception list below.
- Exceptions, each of which must carry a comment saying why:
  - The three values in `global.css` that paint the page before the tokens arrive.
  - The fixed palette of a navy band — `#f4f8fb` ink and `#a9becf` muted ink on `var(--navy)` — which holds in both themes because the reversed logo is drawn for it.
- Add a token by adding it to the constants, never by writing the value twice. The brand page offers the same tokens as `tokens.css` and `tokens.json`, so a value that is not a token is a value a consumer cannot get.

### Layout and breakpoints

- Content is centred and capped at `var(--content-max)`, with `var(--space-6)` of side padding that opens to
  `var(--space-12)` above 768px.
- The breakpoints are the layout tokens: `bp-sm` 640px, `bp-md` 960px, `bp-lg` 1280px. Write the desktop rule first and narrow it with `max-width` queries, matching the token values exactly.
- Navigation collapses below `bp-md`. Multi-column grids fall to one or two columns below it.

## Structure

```text
src/
├── platform/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.module.css   <- each unit owns its own styling and sits next to its implementation
│   │   │   └── ...
│   │   └── ...
├── global.css                      <- sits at the top level of src/
└── ...
```

- Every unit that needs styling owns a CSS module beside its implementation, named after the directory: `Button/Button.module.css`, and is imported directly into the unit. Nothing else styles that unit.
- [`src/global.css`](../../src/global.css) holds the reset and the element defaults, and nothing else. It is imported once, by `src/main.ts`.
- There is no utility class layer and no CSS-in-JS. If two units need the same rule, the shared thing is a component, not a class name.

## Conventions

- Properties are sorted alphabetically within a block.
- Class names are camelCase, because they are read through the `styles` object.
- Compose class names with `[styles.root, condition && styles.variant].filter(Boolean).join(' ')`.
- Spacing, radius, type and layout read from `var(--space-4)`, `var(--radius-md)`, `var(--text-body)` and `var(--content-max)`. A `font` shorthand cannot carry letter-spacing, so tracking has its own `var(--tracking-*)` token beside the type token.
- Use `:global(html[data-theme='dark'])` only where the theme changes the structure of a rule rather than one of its values. A value that differs by theme is a themed token.

## Accessibility

- Every interactive element is at least 48px tall, which is `var(--space-12)`.
- The focus ring is `var(--shadow-focus)` and is never removed. `global.css` applies it to `:focus-visible` once; a unit only overrides it to change the radius.
- Never say something with colour alone. An error carries words and an icon as well as `var(--error)`.
- Anything that moves is switched off inside `@media (prefers-reduced-motion: reduce)`.
