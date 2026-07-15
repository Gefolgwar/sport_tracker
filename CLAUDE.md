# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Start local development server**: `pnpm run dev`
- **Build production assets**: `pnpm run build`
- **Preview production build**: `pnpm run preview`

## Architecture & Code Structure

The project is a lightweight, modern React Single Page Application (SPA) designed for tracking daily activities.

- **Central State**: Managed in `src/App.tsx`, maintaining lists of activities, theme preference, and daily goals. State updates propagate to child components via props and callback handlers.
- **Data Persistence**: Handled via `src/hooks/useLocalStorage.ts` which automatically synchronizes React state with local browser storage.
- **Styling**: Tailwind CSS v4. Styles are loaded in `src/index.css` via `@import "tailwindcss"` and integrated in Vite using the `@tailwindcss/vite` compiler plugin.
- **Component Decomposition**:
  - `src/components/Dashboard.tsx`: Displays summary statistics, visual progress rings (SVG), and category-specific progress bars.
  - `src/components/ActivityForm.tsx`: Collects and validates inputs for title, category, duration, and date.
  - `src/components/ActivityList.tsx`: Groups and renders logged activities chronologically by date.
- **Type Definitions**: Declared in `src/types/index.ts` (e.g., `Activity`, `Category`, and `CategoryConfig`).
- **Icons**: Shared across elements via `lucide-react`.

## Code Guidelines

- **TypeScript**: Always use strict typing. Avoid using `any`.
- **Styling**: Adhere to the Notion / Apple Health minimalist design. Use the Slate color ramp with Indigo accents for primary actions.
- **State management**: Use the custom `useLocalStorage` hook to synchronize state rather than accessing `window.localStorage` directly in component files.
