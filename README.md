<p align="center">
  <img src="./public/logo-blue.png" width="56" alt="CMS logo" />
</p>

<h3 align="center">CMS</h3>

<p align="center">
  Web publishing app built with React and Appwrite that keeps drafts working offline.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-18181B?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Redux_Toolkit-2.x-18181B?style=flat-square&logo=redux&logoColor=A855F7" alt="Redux Toolkit" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-18181B?style=flat-square&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Appwrite-Cloud-18181B?style=flat-square&logo=appwrite&logoColor=FD366E" alt="Appwrite" />
  <img src="https://img.shields.io/badge/Vite-7-18181B?style=flat-square&logo=vite&logoColor=FFD62E" alt="Vite 7" />
</p>

<p align="center">
  <a href="#features">Features</a> &middot;
  <a href="#architecture">Architecture</a> &middot;
  <a href="#quick-start">Quick Start</a> &middot;
  <a href="#deployment">Deployment</a>
</p>

---

## Overview

CMS is a web publishing application for writing, managing, and reading articles. It separates backend API calls, form validation, and error handling so drafting and reading stay predictable even when cloud services pause or requests fail.

---

## Features

- **Article Authoring**: Create, edit, preview, and delete posts with TinyMCE rich text formatting and cover image uploads.
- **Workspace Dashboard**: Search publications, filter by category or status, toggle between grid and table views, and inspect sync status.
- **Offline & Paused Backend Fallback**: Checks Appwrite `/health` on startup with a 5-second timeout and falls back to browser `localStorage` and Guest mode if the backend is unavailable.
- **Input Validation & HTML Safety**: Validates all forms and environment config with Zod and React Hook Form, and cleans rendered HTML with DOMPurify.
- **Race-Safe Requests**: Cancels stale fetches on quick route changes, locks duplicate form or delete submits, handles HTTP `429` responses, and re-checks active sessions on tab focus.
- **Error Recovery**: Uses React error boundaries and a fallback screen instead of crashing to a blank page.

---

## Architecture

```text
Browser UI (React 19 + React Router v7)
   ├── Forms & Validation ──▶ React Hook Form + Zod Schemas (src/schemas/)
   ├── State & Route Guard ─▶ Redux Toolkit + AuthLayout (src/store/, src/components/)
   ├── Rich Text Output ────▶ DOMPurify.sanitize() + html-react-parser (src/pages/Post.jsx)
   └── Service Layer ───────▶ Appwrite Auth & Databases/Storage (src/appwrite/)
                                 └── Fallback on failure ─▶ Browser localStorage
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router v7 |
| State Management | Redux Toolkit |
| Styling & Motion | Tailwind CSS v4, GSAP |
| Rich Text & Sanitization | TinyMCE, DOMPurify, html-react-parser |
| Backend & Storage | Appwrite Cloud (Auth, Databases, Storage) |
| Validation | React Hook Form, Zod |
| Testing & Tooling | Vitest, Vite, ESLint |

---

## Project Structure

```text
src/
├── appwrite/       # Appwrite auth, database, and storage wrappers
├── components/     # Header, Footer, PostForm, Dashboard, ErrorPage, UI primitives
├── conf/           # Zod-validated environment config
├── context/        # Toast and backend health status providers
├── hooks/          # GSAP page animations and document title hooks
├── pages/          # Route views (Home, Post, EditPost, Support, About, Features)
├── schemas/        # Zod schemas for login, signup, posts, and support
├── store/          # Redux store and auth slice
└── utils/          # Rate-limit (429) and request error formatting helpers
```

---

## Quick Start

### Prerequisites

- Node.js 18 or newer
- npm or pnpm
- An Appwrite Cloud project

### 1. Clone and install

```bash
git clone https://github.com/divyansBaserra/CMS_webapp.git
cd CMS_webapp
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root (see `.env.sample`):

```env
VITE_APPWRITE_URL="https://cloud.appwrite.io/v1"
VITE_APPWRITE_PROJECT_ID="your_project_id"
VITE_APPWRITE_DATABASE_ID="your_database_id"
VITE_APPWRITE_COLLECTION_ID="your_collection_id"
VITE_APPWRITE_BUCKET_ID="your_bucket_id"
```

### 3. Run locally

```bash
npm run dev
```

Open `http://localhost:5173`.

### 4. Verify lint, tests, and build

```bash
npm run lint
npm test
npm run build
```

---

## Deployment

Pre-configured for single-page application hosting on Vercel via `vercel.json`:

1. Import the repository in Vercel.
2. Add the five `VITE_APPWRITE_*` variables in Project Settings.
3. Deploy.
