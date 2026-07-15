# Antigravity Tracker - Activity Tracking Web Application

Antigravity Tracker is a modern, responsive, and minimalist activity tracking application designed with a Notion/Apple Health aesthetic. It allows users to log and review daily activities across key categories (Sport, Work, Study, Leisure, Health) and visually monitor progress toward their daily active goals in real-time.

## Features

1. **Dashboard & Summary Stats**:
   - **Interactive Progress Ring**: Visual SVG circle tracking the percentage of the daily goal achieved today.
   - **Inline Goal Adjustment**: Click the edit button to adjust your daily active minutes goal on the fly.
   - **Highlights Metrics**: Cards showing total active minutes, completed activity count, and top focus category today.
   - **Category Progress Bars**: Color-coded breakdown of active minutes spent in each category.

2. **Activity Logging**:
   - Form to log new activities with fields: **Title**, **Category**, **Duration**, and **Date**.
   - **Visual Category Picker Grid**: Styled icon buttons for quick category selection.
   - **Duration Unit Switcher**: Easily enter durations in either **Minutes** or **Hours** (hours are auto-converted to minutes).
   - **Inputs Validation**: Prevents empty fields, non-positive durations, or overly large values.

3. **Chronological History & Filters**:
   - Activities grouped by date (e.g. *Today*, *Yesterday*, or formatted weekdays/dates).
   - Text search filter to locate specific activities.
   - Horizontal category pill filters (All, Sport, Work, Study, Leisure, Health).
   - **Smooth Delete Animation**: Deleting an activity triggers a smooth slide-out and collapse transition.

4. **Persistence & Custom Hook**:
   - Central state synchronized with LocalStorage, ensuring data is never lost on refresh.
   - Custom `useLocalStorage` hook for clean, reusable persistence logic.

5. **Aesthetics & Theme Switching**:
   - Light & dark themes matching a clean, minimal, high-contrast look.
   - Slate and Indigo accents with smooth transitions between interactive states.
   - Mobile-first responsive design for seamless use on smartphones, tablets, and desktops.

---

## Tech Stack

- **Framework**: React 19 (via Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Persistence**: LocalStorage

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed (v22.x recommended) and a package manager (pnpm, npm, or yarn).

### Installation

1. Clone the repository and navigate into it:
   ```bash
   cd sport_tracker
   ```

2. Install dependencies:
   ```bash
   pnpm install
   # or npm install / yarn install
   ```

### Development & Build Commands

- **Run local development server**:
  ```bash
  pnpm run dev
  ```
  Open `http://localhost:5173` in your browser to view the application.

- **Compile and Build for Production**:
  ```bash
  pnpm run build
  ```
  Generates production-ready files in the `dist/` directory.

- **Preview the production build**:
  ```bash
  pnpm run preview
  ```

---

## Code Architecture

- **`src/types/`**: Enforces strict TypeScript contracts for activities, categories, and custom configs.
- **`src/constants/`**: Holds configuration maps for categories (Tailwind classes, labels, and Lucide icon mappings).
- **`src/hooks/`**: Custom hooks (e.g., `useLocalStorage`) separating persistence logic from view rendering.
- **`src/components/`**:
  - `Dashboard.tsx`: KPI metrics and category breakdown.
  - `ActivityForm.tsx`: Field validations and entry inputs.
  - `ActivityList.tsx`: Filtering, sorting, and chronological lists.
- **`src/App.tsx`**: Roots the page grid and coordinates central react state.
