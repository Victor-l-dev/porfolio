# Victor Lemos · Portfolio

Personal portfolio site: selected projects, tech stack, experience and contact.

Built with **Next.js (App Router)**, **TypeScript** and **Tailwind CSS**, statically generated and deployed on **Vercel**.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Updating the content

All text, projects and links live in [`src/data/content.ts`](src/data/content.ts). To add a project:

1. Put its thumbnail in `public/projects/` (4:3, e.g. 1200×900 `.webp`).
2. Add an entry to the `projects` array.

No layout changes needed.

## Structure

```
src/
├── app/
│   ├── layout.tsx    # Metadata, self-hosted Inter font
│   ├── page.tsx      # Single page: hero, projects, stack, experience, contact
│   └── globals.css   # Color tokens (light and dark) and Tailwind theme
├── data/content.ts   # Site content
└── fonts/            # Inter (SIL Open Font License)
public/projects/      # Project thumbnails
```

## Deploy

Import the repository on [vercel.com/new](https://vercel.com/new). Vercel detects Next.js automatically; no environment variables are needed.
