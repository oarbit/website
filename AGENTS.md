# Project Context

## About This Project

The public website for **Oarbit Systems Ltd**, a static single page application deployed to GitHub Pages.

- **Oarbit Systems Ltd** is the company, and the name in every copyright notice. Its mark is the **blueprint**.
- **Oarbit** is the product: an on-board assistant for leisure vessels. It is a device, not an app. It sits under **Products**.
- **Roro** is the language model inside Oarbit — a building block of the product, never a thing sold on its own. The name is the Māori word for brain. It sits under **Solutions**.

Separate pages rather than one long scroll. The brand kit is the exception: it is read as a reference, so it is one page with in-page anchors, and it is reachable from the footer only.

### Where these files came from

The brand kit was built in the separate `oarbit/brand-kit` repository and merged into this one: the tokens, the shared components and the artwork in `assets/` all came from there, and the showcase became the `/brand` page. **That repository is being reverted to plain Markdown and assets, so never edit it and never import from it.** This repository is now the source of truth for the brand.

## Project Structure

The full tree, with a note on what each directory holds, is in the [project structure](./README.md#11-project-structure) section of the README. Keep that tree in sync whenever a directory is added, removed or renamed; it is the first thing anyone reads.

## Key Directories

- `src/platform/` — everything more than one page uses: components, tokens, the store, the router shell, hooks, providers, enums, shared types and utilities.
- `src/<page>/` — one directory per page, each holding its own `Page.tsx`, `Page.module.css` and `index.ts`. The directory is named for the page, not the URL: `src/oarbit/` serves `/products/oarbit`.
- `src/platform/constants/` — the brand tokens. **The source of truth for every value on the site.**
- `src/platform/slices/` — the Zustand store, one slice per concern.
- `public/images/` — every image, flat and served as it is, which is why the pages reference it by address rather than importing it. The name does the work a directory would: `<name>[-<modifier>].svg` for vectors, `<name>[-<modifier>]@<width>x<height>.{jpg,png}` for raster. **Adding one means adding it to `AssetGroups.ts` too**: nothing globs `public/`, and that list is what the brand page shows.
- `assets/` — only what this repository's own README needs. Nothing the site renders belongs here.

## Standards

Read the standard before writing code it covers. The skills in `.claude/skills/` point at these.

- [TypeScript](./docs/standards/typescript.md) — the page-layered structure, the anatomy of a unit, imports, accessibility.
- [CSS](./docs/standards/css.md) — CSS modules, tokens, breakpoints, accessibility.
- [Markdown](./docs/standards/markdown.md) — tables of contents, numbered headings, no manual wraps.

`docs/standards/` is in `.prettierignore`: the standards quote markdown verbatim, and formatting them rewrites their own examples.

## Engineering Rules

- **Every value is a token.** Colour, spacing, radius, shadow and type sizes come from `src/platform/constants` and reach the page as custom properties. Writing a literal is how the brand page and the product drift apart. The exceptions are listed in the CSS standard, and each one carries a comment.
- **The brand page renders the live components**, not pictures of them, so the kit cannot describe something the site no longer does. When a shared component changes, check how it reads on `/brand`.
- **`SiteLayout` is the store boundary.** It reads the store and passes props down; components below it stay lazy and take props. A page unit may read the store for its own subtree.
- **Routes live in `RoutePaths.ts`.** `vite.config.ts` reads the same constant to emit an `index.html` per route, so adding a route there is all a new page needs to be deep-linkable.
- **Add a page** as a new `src/<page>/` directory with a `Page.tsx`, a path in `RoutePaths.ts`, a `<Route>` in `App.tsx`, and an entry in `MenuSections.ts`, `NavItems.ts` or `FooterColumns.ts`.
- **The masthead menus come from `MenuSections.ts`.** The overview pages render from the same constant, so a product added to the menu appears on its overview page without a second edit.
- **Say only what is known.** The product is unreleased. Do not invent prices, dates, specifications, availability or company details; leave them out and say they are missing.
- **Write in the brand voice**: a calm, experienced crew member. What to do first, then why. The boat's own words, with the rare ones explained. Never joke about safety.
- **Never write "Powered by Roro".** Roro is a building block of the product, not a badge on it.
- **Three marks, and the subject picks one.** Oarbit Systems is the blueprint, Oarbit the product is the Oarbit logo, Roro is the Roro logo. A product or a model in a menu, a card or a list wears its own mark rather than a stand-in icon. All three come from `Logo`.
- **The blueprint is the line drawing**, navy on light grounds and white on navy. The solid drawing stays in the kit but is not used. Give the line drawing room — 240px and up — and where it has to run smaller, as in the masthead, set it beside the company name rather than leaving it to carry the name alone.
- **Icons are Lucide, through `react-icons`, and nothing else.** Name a new one in `Glyph` against a `GlyphEnum` member rather than importing it loose, so the set cannot quietly become several. An icon never carries a meaning the words do not.

## Commands

| Command          | What it does                                             |
| ---------------- | -------------------------------------------------------- |
| `pnpm dev`       | Serves the site on <http://localhost:8080>.              |
| `pnpm build`     | Builds to `dist/`, with an `index.html` for every route. |
| `pnpm typecheck` | `tsc --build --force --noEmit`.                          |
| `pnpm lint`      | ESLint over the repository.                              |
| `pnpm format`    | Prettier over the repository.                            |
| `pnpm test`      | Vitest, once.                                            |

Run `pnpm typecheck`, `pnpm lint`, `pnpm test` and `pnpm format` before saying a change is finished.

### Design decisions

- **A client-side router with a page per route.** Pages are separate addresses, so `vite.config.ts` copies the shell to `dist/<route>/index.html` after the build. A static host then answers every address with a real 200 rather than a 404 the router has to rescue.
- **The store is a vanilla Zustand store in context**, created once in `App` and read through `useStore`, rather than a module singleton — so a test, or a second instance, can have one of its own.
- **The colour scheme lives in the store** as the three things a reader can mean: System, Light or Dark, with System the default. The slice resolves it to a theme, writes `data-theme` on the root element, and stores the choice — System by removing the key, so the next visit asks the system again. `SiteLayout` subscribes to `prefers-color-scheme` so System keeps following after the page is open. An inline script in `index.html` settles the same question before the first paint, reading the same key and resolving it the same way; change one and you must change the other.
- **Tokens reach the page in a `<style>` element** that `App` renders from the same function the brand page offers for copying, so what the site draws with and what a consumer pastes cannot differ. Three values in `global.css` paint the page until the tokens arrive.
- **Brand colours are not themed.** A colour with one value in both themes is declared in `:root`, not in a theme block, or a navy button label loses its colour the moment the theme changes.
- **Each dropdown pane renders beside the button that opens it**, so Tab moves from the trigger into the pane rather than past it. The pane is positioned against the masthead, and the wrapper is `display: contents` so it does not become the containing block.
- **Logos swap with CSS, not JavaScript.** Both versions are in the markup and `[data-theme]` picks one, so the right logo is painted before any script runs. The favicon does the same with custom properties and a `prefers-color-scheme` block inside the SVG.
- **The masthead sets "Oarbit Systems" in DM Sans**, the brand's own display face, beside the blueprint. The outlined wordmark file is for the Oarbit product, and the company name is not the product wordmark.
- **The masthead is three sections**: the company mark, the menu pushed right, the colour scheme after it. Below bp-md the menu and the scheme move into the drawer, the scheme at the foot of it.
- **Assets are never inlined** (`assetsInlineLimit: 0`): the brand page offers every logo as a download, and a reader who takes one should get an SVG rather than a data URI.

## Notes

- If the design is unclear, ask for clarification.
- The waiting-list form has nowhere to post yet. It validates, then says plainly that nothing was sent and points at an address a person reads. The `TODO` in `WaitingListForm.tsx` marks where the request goes.
- `hello@oarbit.systems` is a placeholder in `Company.ts`; confirm it before launch.
- Products and Solutions hold one item each for now. Both the menus and the overview pages are built to take more without a structural change.
