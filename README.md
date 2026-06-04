# 🚀 LearnOS — Next-Gen Student Dashboard

A futuristic, animated learning dashboard built with Next.js 14 (App Router), Supabase, Tailwind CSS, and Framer Motion.

## ✨ Features

- **Dark-mode Bento Grid** layout with deep backgrounds and glowing accents
- **Live Supabase data** — courses are fetched server-side via React Server Components
- **Framer Motion** staggered page loads, spring-physics hover states, and sidebar layout animations
- **Fully responsive** — Bento grid on desktop, 2-col on tablet, stacked on mobile with bottom nav
- **Zero layout shifts** — all animations use `transform` and `opacity` only
- **Skeleton loading** via `loading.tsx` and `<Suspense>` boundaries

## 🏗️ Architecture

### Server / Client Split

- `app/page.tsx` — **Server Component**. Fetches course data directly from Supabase on the server. No API routes needed.
- `components/BentoGrid.tsx` — **Client Component** (`'use client'`). Receives server-fetched data as props and handles Framer Motion animations.
- `components/Sidebar.tsx` — **Client Component** for interactive nav state and layout animations.
- `components/CourseCard.tsx`, `HeroTile.tsx`, etc. — **Client Components** for hover interactions and animated progress bars.

This pattern keeps data fetching on the server (fast, secure, no waterfall) while enabling rich client-side animations.

### Database

Courses are stored in a Supabase PostgreSQL table with Row Level Security enabled. The server component fetches from Supabase directly using the service key (never exposed to the browser).

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework, RSC, routing |
| Supabase | PostgreSQL database + auth-ready BaaS |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animations, spring physics, layoutId |
| Lucide React | Icon system |
| TypeScript | Type safety throughout |

## 🚀 Getting Started

1. Clone the repo
2. Install dependencies: `npm install`
3. Copy `.env.example` to `.env.local` and fill in your Supabase credentials
4. Run the dev server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

## 🔒 Environment Variables

See `.env.example` for required variables:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## 📊 Database Schema

```sql
CREATE TABLE courses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0,
  icon_name TEXT NOT NULL,
  instructor TEXT NOT NULL DEFAULT 'Unknown',
  color TEXT NOT NULL DEFAULT '#6366f1',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## 🎨 Design Decisions

- **Typography**: Syne (display/headings) + DM Sans (body) — avoids generic Inter
- **Color**: Near-black backgrounds (`#050508`) with indigo/purple/cyan accents to create depth
- **Motion**: Spring physics (`stiffness: 300, damping: 20`) for natural, non-linear feel
- **Noise textures**: CSS-generated SVG noise overlays add tactile depth without performance cost
- **Gradient meshes**: Per-card radial gradients differentiate each course without heavy assets

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout with metadata
│   ├── page.tsx         # Server Component — fetches Supabase data
│   ├── loading.tsx      # Skeleton loading UI
│   └── globals.css      # CSS variables + custom fonts
├── components/
│   ├── BentoGrid.tsx    # Client grid with stagger animations
│   ├── Sidebar.tsx      # Collapsible nav with layoutId
│   ├── HeroTile.tsx     # Greeting + streak tile
│   ├── CourseCard.tsx   # Supabase-powered course cards
│   ├── ActivityTile.tsx # Contribution graph
│   └── StatsBar.tsx     # Weekly stats
├── lib/
│   └── supabase.ts      # Supabase client
└── types/
    └── index.ts         # TypeScript interfaces
```
