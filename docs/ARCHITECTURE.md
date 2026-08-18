# Architecture Overview

This document describes the high-level architecture of Somya's portfolio.

## Core Paradigm

The portfolio is built on a **JSON-first architecture**. 
- **Data (Truth):** All content lives in JSON files inside a `data/` directory.
- **UI (View):** The website is just a visual layer that reads and renders the JSON.

This means future updates (adding a project, a blog post, a new skill) will *only* require editing JSON files, not touching React or UI code.

## Information Architecture

The content is structured around 5 core pillars in the sidebar:

1. **Overview**: Entry Point, Meet The Human, Current Focus
2. **Create**: Builds (Projects), Sparks (Ideas), Sandbox (Experiments)
3. **Grow**: Skill Tree, Library (Learning/Books), Writing (Blogs)
4. **Journey**: Evolution (Timeline), Milestones (Achievements)
5. **Connect**: Navigate (Search), Let's Connect (Contact)

## Data Layer
Content is stored in focused JSON files under `data/`:

- `profile.json`
- `projects.json`
- `timeline.json`
- `ideas.json`
- `experiments.json`
- `skills.json`
- `achievements.json`
- `learning.json`
- `books.json`
- `blogs.json`
- `communities.json`
- `quotes.json`
- `favorites.json`
- `faqs.json`
- `socials.json`

Content items use stable `id` values. Cross-file relationships use `relatedIds`, which should point only to real content IDs. Tags such as `AI`, `project`, or `python` belong in tag fields, not `relatedIds`.

All data files are strictly typed and validated against Zod schemas defined in `schemas/data-schemas.mjs`. 
Data integrity can be verified by running `npm run validate:data` which uses `scripts/validate-data.mjs`.

## Search Architecture
The portfolio includes a global search index powered by `lib/search-index.ts`. It flattens all JSON data into a unified, searchable index, making it easy to build global command palettes or search bars.

## Tech Stack
- **Framework:** Next.js App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Components:** Selective shadcn/ui primitives with custom portfolio components
- **Animation:** Motion / Framer Motion
- **Icons:** Lucide React
- **Theme:** next-themes planned for light/dark mode
- **Validation:** Zod planned for JSON schema checks
