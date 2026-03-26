# SD Lab Website

Content-managed Next.js website for **SD Lab (Simulation and Design Lab)**, prepared for a GitHub + Vercel workflow.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- MDX content for news, student projects, and vacancies
- JSON content for people
- Decap CMS for local content editing at `/admin`

## Project structure

```text
app/                  Next.js routes and layouts
components/           Reusable UI and content components
content/              CMS-managed content files
data/                 Structured site and page copy
lib/                  Content loaders, metadata helpers, shared utilities
public/               Static assets, uploads, admin files
```

## Content structure

```text
content/
  news/*.mdx
  people/
    staff/*.json
    phd/*.json
    assistants/*.json
    bachelor/*.json
    former-members/*.json
  student-projects/*.mdx
  vacancies/*.mdx
```

Uploads belong in:

```text
public/uploads/
```

## Local development

Install dependencies:

```bash
npm install
```

Run the app:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` - start the Next.js dev server
- `npm run build` - create a production build
- `npm run start` - run the production server locally
- `npm run lint` - run ESLint
- `npm run typecheck` - run TypeScript without emitting files
- `npm run cms:proxy` - run the local Decap CMS proxy server

## Decap CMS

Admin files live in:

```text
public/admin/index.html
public/admin/config.yml
```

To use the CMS locally, open a second terminal and run:

```bash
npm run cms:proxy
```

Then open [http://localhost:3000/admin](http://localhost:3000/admin).

Notes:

- The current CMS setup is ready for local editing.
- For production CMS editing on Vercel, you still need to configure a Decap-compatible backend and authentication flow, such as Git Gateway.

## Content editing

### Add a news post

Option 1:

- Use Decap CMS at `/admin`

Option 2:

- Create a new file in `content/news/`

Example:

```mdx
---
title: "Sample update"
date: "2026-04-01"
category: "Sample news"
summary: "Short summary used on cards and archive pages."
image: "/uploads/news/sample-news-workshop.svg"
---

Write the body of the post here.
```

News is sorted automatically by `date` in descending order.

### Add or remove a person

Use the `People` collection in Decap CMS and choose the `Group` field before saving.

Files are stored under:

- `content/people/staff/`
- `content/people/phd/`
- `content/people/assistants/`
- `content/people/bachelor/`
- `content/people/former-members/`

Example JSON:

```json
{
  "group": "assistants",
  "name": "Sample Person",
  "role": "Research assistant",
  "bio": "Short profile text.",
  "focus": "Project coordination",
  "sortOrder": 10,
  "image": "/uploads/people/sample-person-support.svg"
}
```

People are grouped by the `group` field and sorted by `sortOrder`.

To remove a person:

- delete the JSON file, or
- remove the entry in Decap CMS

### Upload images

- Put image files inside `public/uploads/`
- Prefer subfolders such as `public/uploads/news/` or `public/uploads/people/`
- Reference images with web paths such as `/uploads/news/my-image.jpg`
- Do not paste external `http://` or `https://` URLs into CMS image fields

## GitHub workflow

Recommended workflow:

1. Push the repository to GitHub.
2. Connect the repository to Vercel.
3. Let Vercel detect it as a Next.js project.
4. Set the production domain or the recommended site URL environment variable.
5. Deploy from the default branch.

## Vercel deployment

The project uses Vercel-friendly defaults:

- standard `next build`
- all deployable assets stored under `public/`
- no local absolute filesystem paths in runtime code
- no custom server required

Recommended environment variable:

- `NEXT_PUBLIC_SITE_URL`
  - Example: `https://sdlab.example.edu`
  - Used for metadata and absolute site URL generation

Vercel also works without that variable because the app falls back to Vercel system URLs or `http://localhost:3000` during local development.

## Validation

Run before pushing:

```bash
npm run lint
npm run typecheck
npm run build
```

## Notes for collaborators

- Page-level copy is stored in `data/page-content.ts` and `data/site.ts`
- Structured content loaders live in `lib/content/`
- CMS-managed content lives in `content/`
- Static visuals and uploads live in `public/`
