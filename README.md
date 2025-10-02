# E-Commerce React App

This project is a **React + TypeScript + Vite** setup for building a modern e-commerce application. It includes fast HMR, ESLint integration, and recommended development practices.

## Features

- **React + TypeScript** for type-safe UI development  
- **Vite** for fast build and development  
- **ESLint** configured for type-aware and stylistic linting  
- Optional React-specific linting via `eslint-plugin-react-x` and `eslint-plugin-react-dom`  
- Ready for production deployment

## Available Plugins

Two official React plugins for Vite are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react) – uses Babel for Fast Refresh  
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) – uses SWC for Fast Refresh  

> Note: The React Compiler is **not enabled** in this template due to performance considerations. See [React Compiler Docs](https://react.dev/learn/react-compiler/installation) to enable it.

## ESLint Configuration

For production applications, we recommend enabling **type-aware lint rules**. Example configuration:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.recommendedTypeChecked, // Recommended type-checked rules
      tseslint.configs.strictTypeChecked,      // Optional stricter rules
      tseslint.configs.stylisticTypeChecked,   // Optional stylistic rules
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
])
