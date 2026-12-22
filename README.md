<div align="center">
  <a href="https://oarbit.systems">
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcset="./assets/logo-dark.svg"
      />
      <img alt="Oarbit Systems logo" src="./assets/logo-light.svg" height="96" />
    </picture>
  </a>
</div>

<h1 align="center">
    Website
</h1>

<p align="center">
    The website for Oarbit Systems.
</p>

<div align="center">
    <a href="https://oarbit.systems" target="_blank">https://oarbit.systems</a>
</div>

---

### Table of contents

- [1. Overview](#-1-overview)
  - [1.1. Project structure](#11-project-structure)
  - [1.2. Architecture](#12-architecture)
- [2. Development](#-2-development)
  - [2.1. Requirements](#21-requirements)
  - [2.2. Environment setup](#22-environment-setup)
  - [2.3. Run locally](#23-run-locally)
  - [2.4. Checks](#24-checks)
  - [2.5. Build and serve](#25-build-and-serve)
- [3. How to contribute](#-3-how-to-contribute)
- [4. License](#-4-license)

## 🔭 1. Overview

A static single page application: a handful of separate pages for the product, the intelligence behind it and how to get in touch, plus the brand kit. The brand kit is the one page read as a reference rather than a route, so it is a single page with in-page anchors.

### 1.1. Project structure

```text
.
├── assets/                   <-- only what this README needs, nothing the site uses
│   ├── logo-dark.svg
│   └── logo-light.svg
├── docs/
│   └── standards/            <-- the conventions this repository is held to
│       ├── css.md
│       ├── markdown.md
│       ├── template.md
│       ├── typescript.md
│       └── ...
├── public/                   <-- served as it is; everything the pages reference
│   ├── blueprint/            <-- the company mark
│   ├── logos/                <-- Oarbit logo, for light backgrounds
│   ├── logos-on-dark/        <-- Oarbit logo, reversed and mono white
│   ├── roro/                 <-- Roro logo, for light backgrounds
│   ├── roro-on-dark/         <-- Roro logo, reversed and mono white
│   └── favicon.svg           <-- the blueprint, reversing with the colour scheme
├── src/                      <-- page-layered: a directory per page, plus platform
│   ├── brand/                <-- /brand, the brand kit, linked from the footer only
│   │   ├── components/       <-- the sections of the kit and the panels in them
│   │   ├── index.ts
│   │   └── Page.tsx
│   ├── contact/              <-- /contact, the waiting list and how to reach us
│   ├── home/                 <-- /
│   ├── notFound/             <-- everything else
│   ├── oarbit/               <-- /products/oarbit, the on-board assistant
│   ├── platform/             <-- everything more than one page uses
│   │   ├── components/       <-- one unit per component, each with its CSS module
│   │   │   ├── Button/
│   │   │   ├── ColorSchemeMenu/ <-- system, light or dark
│   │   │   ├── Glyph/        <-- the one icon set, named rather than imported loose
│   │   │   ├── Header/       <-- masthead, dropdowns and the colour scheme
│   │   │   ├── Logo/         <-- the company, product and model marks
│   │   │   ├── SiteLayout/   <-- the shell every route renders into
│   │   │   └── ...
│   │   ├── constants/        <-- the brand tokens, routes, navigation and menus
│   │   │   ├── ColorTokens.ts
│   │   │   ├── MenuSections.ts
│   │   │   ├── RoutePaths.ts
│   │   │   └── ...
│   │   ├── containers/
│   │   │   └── App/          <-- the store, the router and the tokens
│   │   ├── enums/            <-- BrandEnum, ColorSchemeEnum, GlyphEnum
│   │   ├── hooks/
│   │   │   ├── usePageMeta/
│   │   │   └── useStore/
│   │   ├── providers/
│   │   │   └── StoreProvider/
│   │   ├── slices/           <-- the store, one slice per concern
│   │   │   ├── createApplicationSlice/
│   │   │   ├── createLayoutSlice/
│   │   │   └── createThemeSlice/
│   │   ├── types/
│   │   └── utilities/        <-- createStore, createLogger, the token builders
│   ├── products/             <-- /products, the overview
│   ├── roro/                 <-- /solutions/roro, the model inside Oarbit
│   ├── solutions/            <-- /solutions, the overview
│   ├── global.css            <-- the reset and element defaults, nothing else
│   ├── main.ts               <-- the entry point
│   └── ...
├── index.html
├── vite.config.ts
└── ...
```

Each page is a directory under `src/` holding its own `Page.tsx`, and anything more than one page needs lives in `src/platform/`. The shape is set out in the [TypeScript standard](./docs/standards/typescript.md#structure).

### 1.2. Architecture

The brand kit is a page of this site rather than a separate document, and there is no checked-in `tokens.css`: the tokens live in `src/platform/constants`, every page is drawn with them, and the brand page offers the same values to copy as a `tokens.css` and a `tokens.json`.

The artwork lives in `public/`, so the pages reference it by address and a reader can take any file straight from the site. Nothing globs `public/`, so a new SVG has to be listed in `AssetGroups.ts` as well as dropped in the directory.

State is a [Zustand](https://zustand.docs.pmnd.rs) store, composed from one slice per concern in `src/platform/slices` and held in context rather than in a module, so a test can have one of its own. `SiteLayout` is the component that reads it; everything below takes props.

Three marks, and which one to use follows the subject: Oarbit Systems is the blueprint, Oarbit the product is the Oarbit logo, and Roro is the Roro logo. Icons are [Lucide](https://lucide.dev), through `react-icons`, named once in `Glyph` so the set stays one set.

Routes are declared once, in `RoutePaths.ts`. The build reads the same constant and writes an `index.html` for each one, so a static host answers `/products/oarbit` with a real page rather than a 404.

<sup>[Back to top ^][table-of-contents]</sup>

## 🛠 2. Development

### 2.1. Requirements

- [Node v26+](https://nodejs.org/en/)
- [pnpm v10.3.0+](https://pnpm.io/installation)

### 2.2. Environment setup

1. Install the dependencies:

```shell
$ pnpm install
```

> [!NOTE]
> This will also run husky and install git hooks.

<sup>[Back to top ^][table-of-contents]</sup>

### 2.3. Run locally

1. Simply run:

```shell
$ pnpm dev
```

> [!NOTE]
> This will load the environment variables stored in [`.env.development`](./.env.development). See [`.env.example`](./.env.example) for what each one does.

2. Navigate to [http://localhost:8080](http://localhost:8080).

<sup>[Back to top ^][table-of-contents]</sup>

### 2.4. Checks

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `pnpm typecheck`  | Type checks the project.         |
| `pnpm lint`       | Lints the repository.            |
| `pnpm format`     | Formats the repository.          |
| `pnpm test`       | Runs the unit tests once.        |
| `pnpm test:watch` | Runs the unit tests and watches. |

<sup>[Back to top ^][table-of-contents]</sup>

### 2.5. Build and serve

1. Set environment variables:

```shell
export VITE_BASE_URL=/
export VITE_DESCRIPTION="Oarbit the on-board assistant."
export VITE_TITLE=Oarbit
```

> [!NOTE]
> `VITE_BASE_URL` sets both the asset paths and the router's basename, so a deployment under a sub-path needs `/<repo-name>/` rather than `/`.

2. Build using:

```shell
$ pnpm build
```

3. Then serve the website from `dist/`.

<sup>[Back to top ^][table-of-contents]</sup>

## 👏 3. How to contribute

Please read the [**contributing guide**](./CONTRIBUTING.md) to learn about the development process.

<sup>[Back to top ^][table-of-contents]</sup>

## 📄 4. License

Please refer to the [LICENSE](./LICENSE) file.

<sup>[Back to top ^][table-of-contents]</sup>

<!-- links -->

[table-of-contents]: #table-of-contents
