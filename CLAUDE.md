# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.


## Project Overview

Pocket Heist is a task management application with an espionage-themed interface. It's built with Next.js, React 19, TypeScript, and Tailwind CSS. The app features role-based routing with public pages (login, signup) and a protected dashboard for managing heists (tasks).

## Commands

### Development
```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm start            # Start production server
```

### Testing & Linting
```bash
npm test             # Run all tests (Vitest)
npm test -- Navbar   # Run tests matching pattern
npm run lint         # Run ESLint
```

## Architecture

### Routing Structure
- **App Router (Next.js 16)** with route groups organizing pages into logical sections:
  - `(public)`: Unauthenticated pages (splash, login, signup, preview)
  - `(dashboard)`: Protected pages with Navbar (heists list, create, details)
  - Each group has its own layout.tsx that wraps its children

### Component Organization
- **components/**: Reusable React components
  - Each component has its own directory with component file, index export, and optional CSS module
  - Example: `Navbar/` contains `Navbar.tsx`, `Navbar.module.css`, `index.ts`
  - CSS Modules use local scoping to avoid naming conflicts
  - Client components requiring interactivity (useState, event handlers) must have `"use client"` directive
  - Server components by default (no directive needed)

### Styling
- **Tailwind CSS v4** with custom theme colors defined in `@theme` block in globals.css
  - Theme colors: primary (#C27AFF), secondary (#FB64B6), dark (#030712), success (#05DF72), error (#FF6467)
  - Additional colors: light (#0A101D), lighter (#101828), heading (white), body (#99A1AF)
  - Inter font family for consistent typography
- **globals.css**: Defines theme variables and utility classes
  - Layout: `.page-content`, `.center-content`
  - Forms: `.form-title`, `.auth-form`, `.auth-link`
  - Buttons: `.btn` (primary button with hover transition)
- Components use both Tailwind utilities and CSS modules for scoped styles
- CSS variables accessed via `var(--color-primary)` for theme consistency

### Testing
- **Vitest** with jsdom environment for DOM testing
- **React Testing Library** for component testing
- **@testing-library/user-event** for simulating user interactions (clicks, typing)
- Tests located in `tests/components/` mirroring component structure
- Setup file: `vitest.setup.ts` imports `@testing-library/jest-dom/vitest` for matchers
- Use `vi.fn()` for mock functions in tests

### Path Aliases
- TypeScript configured with `@/*` alias mapping to root directory
- Example: `import { Navbar } from "@/components/Navbar"`

## Key Patterns

### Page Structure
- Pages are Server Components by default (Next.js 16)
- Use directory-based routing: `/app/(public)/login/page.tsx` creates `/login` route
- Each page directory can have a `layout.tsx` that wraps child pages in that segment
- Add `"use client"` directive at the top of pages that need state or interactivity (forms, event handlers)

### Component Exports
- Components use barrel exports in `index.ts` for clean imports
- Layout in `(dashboard)` imports Navbar at the top of layout tree

### Form Pages
- Login, signup, and create heist pages use `.form-title` class for consistent header styling
- Pages use `.center-content` for vertical centering and `.page-content` for horizontal centering/max-width
- Use `.auth-form` class for form container (includes gap, max-width, margin-top)
- Use `.auth-link` class for navigation links between auth pages
- Form inputs: Use `Input` component for text/email, `PasswordInput` for passwords with visibility toggle
- Submit buttons: Use `.btn` class for consistent styling

## Development Notes

- TypeScript strict mode enabled for type safety
- ESLint uses Next.js core web vitals and TypeScript recommended rules
- The `/` route (home page) serves as a splash/routing page with navigation logic noted in comments
- Currently a client-side application; no backend API implementation yet
- Icons use `lucide-react` library (e.g., Eye, EyeOff for password toggles)
- React 19 specific: Use `&apos;` instead of `'` in JSX to avoid unescaped entity warnings
- Use `npm run lint` before committing to catch style issues early
- TypeScript checking: `npx tsc --noEmit` to verify types without building
