# MegaBlog

A modern publishing platform built with React, Tailwind CSS, and Appwrite.

## Features

- Rich text authoring with TinyMCE and HTML sanitization via DOMPurify
- Responsive layout with dark and light mode support
- Animation transitions built with GSAP and ScrollTrigger
- Form validation via React Hook Form and Zod
- Client-side error boundaries with route recovery states
- Production edge headers and SPA rewrites for Vercel

## Tech Stack

- React 19, React Router v7
- Redux Toolkit
- Tailwind CSS v4
- GSAP & ScrollTrigger
- Appwrite Cloud
- React Hook Form & Zod
- Vite

## Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm
- Appwrite Cloud project

### Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/divyansBaserra/mega_blog.git
   cd mega_blog
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file based on `.env.sample`:
   ```env
   VITE_APPWRITE_URL="https://cloud.appwrite.io/v1"
   VITE_APPWRITE_PROJECT_ID="your_project_id"
   VITE_APPWRITE_DATABASE_ID="your_database_id"
   VITE_APPWRITE_COLLECTION_ID="your_collection_id"
   VITE_APPWRITE_BUCKET_ID="your_bucket_id"
   ```

4. Run development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Deployment

Configured for deployment on Vercel. Set the five `VITE_APPWRITE_*` environment variables in your Vercel project settings.

## License

MIT
