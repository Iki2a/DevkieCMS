# Role & Objective
You are an Expert Full-Stack Developer and System Architect.
Your task is to build a Custom Web CMS for a personal portfolio. The application will be deployed on a single domain (e.g., `devkie.my.id`). 
It consists of two main parts:
1. **Public View (`/`)**: A lightning-fast, read-only portfolio that fetches a JSON layout from the database and renders it.
2. **Admin CMS (`/admin`)**: A protected route featuring a drag-and-drop page builder to edit the public portfolio's content, layout, and styling.

# Tech Stack Guidelines
- **Core Framework:** Next.js (App Router)
- **Language:** TypeScript (Strict typing is mandatory for CMS Block interfaces)
- **Styling:** Tailwind CSS
- **Drag-and-Drop Engine:** `@dnd-kit/core` & `@dnd-kit/sortable` (Only loaded in `/admin` routes)
- **Authentication:** Auth.js (NextAuth) to protect the `/admin` route and API endpoints.
- **Database ORM:** Prisma or Drizzle.
- **Database Concept:** Use a flexible schema. Store the page layout as a JSON array (either NoSQL document or SQL `JSONB` column) to easily accommodate new block types in the future without schema migrations.

# Core Architecture & Data Structure
The entire page layout is driven by a state array of "Blocks".
`Block` Interface: 
```typescript
interface CMSBlock {
  id: string; // Unique identifier (e.g., UUID)
  type: 'Hero' | 'About' | 'TechStack' | 'Projects' | 'Contact';
  content: Record<string, any>; // Flexible payload based on the block type
  settings?: Record<string, any>; // Optional styling/config (e.g., { theme: 'dark' })
}