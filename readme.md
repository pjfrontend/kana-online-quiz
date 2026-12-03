# Kana Online Quiz (かな • KANA STUDIO)

An interactive Japanese Kana (Hiragana & Katakana) flashcard and quiz application designed to test and refine character recognition speed. Built with React 18, Material UI (MUI), TypeScript, and Vite.

---

## 📸 Overview

* **Script Selection**: Toggle between Hiragana (`あいうえお`) and Katakana (`アイウエオ`).
* **Interactive Quiz Stage**: Practice character recognition with real-time feedback and session scoring.
* **Kana Review Chart**: View the complete grid of characters with romaji pronunciations in an organized grid layout.
* **Modern Theme**: Custom Material UI design featuring an Editorial Washi & Vermilion aesthetic.

---

## 🛠️ Tech Stack

* **Framework**: [React 18](https://react.dev/)
* **Build Tool**: [Vite](https://vitejs.dev/)
* **UI & Styling**: [Material UI (MUI v5)](https://mui.com/) & [Emotion](https://emotion.sh/)
* **Routing**: [React Router v6](https://reactrouter.com/) (HashRouter for GitHub Pages deployment)
* **Language**: [TypeScript 5+](https://www.typescriptlang.org/)
* **Testing**: [Vitest](https://vitest.dev/) & [React Testing Library](https://testing-library.com/)
* **Code Quality**: [ESLint](https://eslint.org/) & [Prettier](https://prettier.io/)

---

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* [pnpm](https://pnpm.io/) (or `npm`/`yarn`)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/pjfrontend/kana-online-quiz.git
cd kana-online-quiz

```


2. Install dependencies:
```bash
pnpm install

```



### Development

Run the local Vite development server:

```bash
pnpm dev

```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📜 Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Starts the local development server |
| `pnpm build` | Runs TypeScript typechecks (`tsc --noEmit`) and builds for production |
| `pnpm preview` | Previews the production build locally |
| `pnpm test` | Runs the Vitest test suite |
| `pnpm test:watch` | Starts Vitest in watch mode |
| `pnpm coverage` | Generates unit test coverage reports |
| `pnpm lint` | Lints and auto-fixes JavaScript/TypeScript/JSX files |
| `pnpm format` | Formats codebase using Prettier |
| `pnpm deploy` | Builds and deploys the site to GitHub Pages |

---

## 🧪 Testing & Quality

Tests are located in `src/test/` and cover context providers, custom hooks, utilities, and components.

To run the full test suite and inspect coverage:

```bash
pnpm coverage

```

---

## 🌐 Deployment

The project is configured for single-command deployment to GitHub Pages via `gh-pages`:

```bash
pnpm deploy

```

The live app will be hosted at `[https://pjfrontend.github.io/kana-online-quiz/](https://pjfrontend.github.io/kana-online-quiz/)`.

---

## 📄 License

This project is open source and available under the [MIT License](https://www.google.com/search?q=LICENSE).
