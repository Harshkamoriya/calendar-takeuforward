# Celestial Calendar Dashboard

A modern React + TypeScript calendar dashboard with animated monthly memos, milestone pinning, holiday theming, and interactive date range planning.

## What is this project about

This project is a dynamic personal planner experience built as a visually rich calendar dashboard. It blends a responsive monthly calendar with:
- interactive memo cards for monthly notes
- date range selection for tracking project intervals
- milestone pinning for important dates
- holiday and festival highlights with themed colors and icons
- animated UI transitions and particle-style hover effects

The design is meant to feel like a polished productivity app with a celestial / milestone-focused aesthetic.

## Setup and run locally

### 1) Clone the repository from GitHub

```bash
git clone https://github.com/<your-username>/<your-repo-name>.git
cd takeuforward
```

### 2) Open the project in VS Code

- Launch VS Code
- Open folder: `c:\Users\Hp\Desktop\takeuforward`
- Or from terminal:

```bash
code .
```

### 3) Install dependencies

In the VS Code terminal, run:

```bash
npm install
```

### 4) Start the development server

```bash
npm run dev
```

### 5) Open the app in the browser

- Follow the local URL shown in the terminal, such as `http://localhost:5173`
- The app will reload automatically when you change source files

### 6) Optional scripts

- `npm run build` — build the production bundle
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint checks
- `npm run typecheck` — run TypeScript type checking

## Key features and creativity

### Calendar experience
- responsive monthly calendar grid
- previous / next month navigation
- active date selection
- date range planning with visual range highlights
- holiday and festival annotations for 2026
- long-press / double-click milestone pinning

### Monthly memos and notes
- memo item creation
- editable timeline cards
- local persistence using browser `localStorage`
- note highlighting when related date is selected
- delete memo support

### Pinned milestones
- pin important dates as milestones
- custom milestone reason input via modal
- persistent storage of pinned items
- milestone list panel with date labels

### Animated UI and creative polish
- motion transitions using `framer-motion`
- animated month rotation and card entrance effects
- floating particle/stardust interaction in the calendar grid
- glassmorphism surfaces, gradient backgrounds, and hover glows
- responsive hero banner with monthly imagery and animated reveal
- custom utilities for mesh gradients, glass blur, and pinned glow styling

### Festival and holiday theming
- enriched holiday dataset for Indian and global seasonal events
- holiday-specific background gradients, icons, and theme styling
- festival popup / modal flow for milestone pinning
- calendar cells adapt visual style for holidays, selected ranges, and pinned days

## Tech stack

- `React` — UI framework
- `TypeScript` — type-safe components and props
- `Vite` — fast frontend build and development server
- `Tailwind CSS` — utility-first styling
- `Framer Motion` — animations and page transitions
- `Lucide React` — icon library for buttons and UI accents

## Libraries used and why

- `framer-motion` — for smooth animated transitions, hover motion, and modal reveal effects
- `lucide-react` — lightweight icons used across the calendar interface, buttons, and status chips
- `tailwindcss` — fast styling using utility classes and custom layered styles for glassmorphism and gradients
- `@supabase/supabase-js` — dependency is installed but not currently used by the app; it can be used later for backend persistence

## Project structure

- `src/App.tsx` — app entry point
- `src/components/calendar.tsx` — main calendar dashboard logic and layout
- `src/components/calendarGrid.tsx` — calendar grid rendering, date interactions, and hover effects
- `src/components/NotesSection.tsx` — memo list UI and note editing
- `src/components/HeroSection.tsx` — top hero banner with monthly imagery
- `src/index.css` — global styling and custom Tailwind utilities

## Notes

- The project is optimized for modern browsers and desktop/mobile responsive layouts.
- Local storage is used to keep notes and pinned milestones between page loads.
- If you want to add cloud persistence later, `@supabase/supabase-js` is already installed.

---

Enjoy exploring the Celestial Calendar experience and feel free to extend it with reminders, authentication, or backend data sync.