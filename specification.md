# Specification

## 1. Purpose and Scope

This project is a numerology-powered brand name generator that uses AI to propose names, checks domain availability, and stores results for later sharing.

## 2. Feature Summary

- AI-driven brand name generation based on user preferences.
- Numerology calculations based on founders' birthdates.
- Domain availability checks.
- Persisted results for retrieval and shareable links.
- High-end, animated UI/UX with a themed design system.

## 3. Technology Stack (Exact Versions)

All versions below are resolved from pnpm-lock.yaml and represent the exact versions currently in use.

### 3.1 Runtime and Framework

- Node.js: v20 or higher required (runtime requirement).
- Next.js: 16.2.4
- React: 19.2.4
- React DOM: 19.2.4

### 3.2 Data and Integrations

- MongoDB Node.js Driver: 6.21.0
- Google Gemini API: used via HTTP (API key required).
- GoDaddy Developer API: used via HTTP (API key and secret required).

### 3.3 UI and Styling

- Tailwind CSS: 4.2.4
- PostCSS (via tooling): 8.5.13
- @tailwindcss/postcss: 4.2.4
- postcss-import: 16.1.1
- lucide-react (icons): 1.14.0
- Vanilla CSS (global and component styles).

### 3.4 Tooling and Types

- TypeScript: 5.9.3
- Biome (lint + format): 2.2.0
- @types/node: 20.19.39
- @types/react: 19.2.14
- @types/react-dom: 19.2.3

### 3.5 Package Manager

- pnpm: lockfileVersion 9.0 (pnpm is recommended; npm/yarn also supported).

## 4. Requirements

### 4.1 System Requirements

- Node.js v20 or higher.
- A package manager (pnpm recommended).

### 4.2 External Services

- MongoDB connection string (for persistence).
- Google Gemini API key.
- GoDaddy Developer API key and secret.
- Outbound HTTPS access to external APIs.

## 5. Environment Configuration

Create a .env.local file in the repository root with the following keys:

- GEMINI_API_KEY
- GODADDY_API_KEY
- GODADDY_API_SECRET
- MONGODB_URI

## 6. Build and Run (Step by Step)

1. Install dependencies: `pnpm install`
2. Start development: `pnpm dev` (runs on http://localhost:3000)
3. Production build: `pnpm build`
4. Start production server: `pnpm start`

## 7. Project Structure (High Level)

- app/: Next.js App Router pages and API routes.
- components/: Reusable UI components and form steps.
- lib/: Domain logic (numerology, AI prompt building, persistence, domain checks).
- types/: Shared TypeScript definitions.
- public/: Static assets.
