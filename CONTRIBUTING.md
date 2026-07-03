# Contributing to Amazon Clone

Thank you for your interest in contributing! 🎉
All contributions are welcome — bug fixes, feature improvements, documentation updates, and more.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Development Setup](#development-setup)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Coding Standards](#coding-standards)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

---

## 🤝 Code of Conduct

By participating in this project, you agree to maintain a respectful and constructive environment. Be kind, patient, and collaborative.

---

## 🚀 How to Contribute

1. **Fork** the repository on GitHub
2. **Clone** your fork locally:
   ```bash
   git clone https://github.com/YOUR-USERNAME/Amazon-Clone.git
   cd Amazon-Clone
   ```
3. **Create a new branch** for your feature or fix:
   ```bash
   git checkout -b feature/your-feature-name
   # or for a bug fix:
   git checkout -b fix/bug-description
   ```
4. **Make your changes** — follow the coding standards below
5. **Test** your changes by opening `index.html` in a browser
6. **Commit** your changes with a clear message:
   ```bash
   git add .
   git commit -m "feat: add responsive mobile menu"
   ```
7. **Push** to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```
8. **Open a Pull Request** on the original repository

---

## 🛠️ Development Setup

No special tools required:

- A modern web browser (Chrome, Firefox, Edge, Safari)
- A code editor — [VS Code](https://code.visualstudio.com/) is recommended
- Optional: **Live Server** VS Code extension for auto-reload

---

## 📝 Pull Request Guidelines

- **Keep PRs focused** — one feature or fix per PR
- **Write a clear title and description** explaining what you changed and why
- **Reference any related issues**: `Closes #12`
- **Test across browsers** if possible (Chrome + Firefox at minimum)
- **Do not include unrelated changes** (whitespace cleanups in unrelated files, etc.)

### Commit Message Format

Use [Conventional Commits](https://www.conventionalcommits.org/):

| Type | Use for |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `docs` | Documentation changes |
| `style` | CSS/visual changes (no logic) |
| `refactor` | Code restructuring (no bug fix/feature) |
| `chore` | Build process or tooling changes |

**Examples:**
```
feat: add product carousel to hero section
fix: correct box-sizing typo in style.css
docs: update README with deployment instructions
style: improve card hover animation timing
```

---

## 🎨 Coding Standards

### HTML
- Use **semantic HTML5 elements** (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)
- Add **`id` attributes** to all interactive elements
- Include **ARIA labels** for accessibility (`aria-label`, `aria-hidden`)
- Keep indentation at **4 spaces**

### CSS
- Use **`box-sizing: border-box`** (already set globally)
- Always include **units** on numeric values (`rem`, `px`, `%`)
- Keep **responsive breakpoints** at 900px and 580px
- Prefer **CSS variables** for repeated values
- Group styles by component with comment headers

### JavaScript
- Use `'use strict';` at the top of JS files
- Use **`const`/`let`** — never `var`
- Add **JSDoc comments** to all functions
- Use **event delegation** where possible
- Always check for `null` before accessing DOM elements

---

## 🐛 Reporting Bugs

Open a [GitHub Issue](https://github.com/Mohammad-Asfin/Amazon-Clone/issues/new) and include:

- **Description** of the bug
- **Steps to reproduce** it
- **Expected behavior** vs **actual behavior**
- **Browser & OS** you are using
- A **screenshot** if helpful

---

## 💡 Suggesting Features

Open a [GitHub Issue](https://github.com/Mohammad-Asfin/Amazon-Clone/issues/new) with:

- A clear **title** (e.g., "Feature: Add dark mode toggle")
- **Why** this feature would be useful
- A rough **description** of how it might work

---

Thank you for making this project better! 🚀
