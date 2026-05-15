# AI Productivity SaaS

A frontend-only AI productivity dashboard built with Next.js 15 App Router, TypeScript, Tailwind CSS, Zustand, Framer Motion, Axios, Lucide React, and next-themes.

## Features
- Modern landing page with premium SaaS styling
- Responsive dashboard layout with sidebar and navbar
- AI Chat interface with local history
- Summarizer, Grammar Fixer, Code Explainer, and Image Generator tools
- Local history stored in `localStorage`
- Dark/light theme toggle
- Reusable components with scalable folder structure

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```
3. Add your API keys to `.env.local`.
4. Start the development server:
   ```bash
   npm run dev
   ```

## Folder structure
- `src/app` — app routes and layouts
- `src/components` — reusable UI components
- `src/hooks` — custom hooks for theme and storage
- `src/store` — Zustand app state
- `src/services` — API helpers and Axios configuration
- `src/types` — TypeScript interfaces
- `src/constants` — navigation items
- `src/utils` — helper functions

## Notes
- This project is frontend-only and uses environment variables for API endpoint configuration.
- No backend or database is included.
- The app is built for clean architecture, scalability, and production-ready styling.
