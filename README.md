# Somya Maheshwari's Portfolio

A cinematic, JSON-driven Next.js workspace.

## Tech Stack
- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Zod (Data Validation)

## Architecture
The entire portfolio is driven by the `data/` folder. Adding a new project, skill, or timeline event simply requires adding a JSON entry. A build script automatically validates the schemas.

## Scripts
- `npm run dev` - Start development server
- `npm run validate:data` - Validates all JSON files against Zod schemas
- `npm run check` - Runs linter, validation, and build
