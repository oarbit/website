<div align="center">
  <a href="https://oarbit.systems/roro">
    <picture>
      <source
        media="(prefers-color-scheme: dark)"
        srcset="./assets/logo-dark.svg"
      />
      <img alt="Oarbit logo" src="./assets/logo-light.svg" height="64" />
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

#### Table of contents

- [1. Overview](#-1-overview)
  - [1.1. Project structure](#11-project-structure)
- [2. Development](#-2-development)
  - [2.1. Requirements](#21-requirements)
  - [2.2. Environment setup](#22-environment-setup)
  - [2.3. Run locally](#23-run-locally)
  - [2.4. Build and serve](#24-build-and-serve)
- [4. How to contribute](#-4-how-to-contribute)
- [5. License](#-5-license)

## 🔭 1. Overview

### 1.1. Project structure

```text
.
├── docs/                     <-- project documentation
│   ├── standards/            <-- standards for code and design
│   │   ├── typescript.md
│   │   └── ...
│   └── ...
├── src/
│   ├── main.ts               <-- the entry point
│   ├── global.css
│   └── ...
├── vite.config.ts
└── ...
```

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
> This will load the environment variables stored in [`.env.development`](./.env.development).

2. Navigate to [http://localhost:8080](http://localhost:8080).

<sup>[Back to top ^][table-of-contents]</sup>

### 2.4. Build and serve

1. Set environment variables:

```shell
export VITE_BASE_URL=/
export VITE_DESCRIPTION="Oarbit the on-board assistant."
export VITE_TITLE=Oarbit
```

1. Build using:

```shell
$ pnpm build
```

2. Then serve the website from `dist/`.

<sup>[Back to top ^][table-of-contents]</sup>

## 👏 4. How to contribute

Please read the [**contributing guide**](./CONTRIBUTING.md) to learn about the development process.

<sup>[Back to top ^][table-of-contents]</sup>

## 📄 5. License

Please refer to the [LICENSE](./LICENSE) file.

<sup>[Back to top ^][table-of-contents]</sup>

<!-- links -->

[table-of-contents]: #table-of-contents
