# Adding content to Biochen

All content is separate from presentation. Pages only render what these files describe.

## Add a topic
Edit `src/data/topics.ts` and add an object to `topics` (slug, title, short, description, accent, monogram, subtopics). Accents: violet, blue, teal, amber, green. The topic page `/topics/<slug>` is generated automatically. Add `href` to a subtopic once its lesson exists; without it the card shows "Planned".

## Add a course
Edit `src/data/courses.ts`. Set `status: 'available'` only when lessons exist in `src/data/lessons.ts`; otherwise keep `'coming-soon'`. Set `level` only if it is decided. Link it from the topic with `courseSlug`.

## Add a lesson
Edit `src/data/lessons.ts`. A lesson has `course`, `slug`, `title`, `summary` and `blocks`. Block types: `h2`, `p`, `list`, `callout`, `workspace`, `quiz`, `assignment`, `resources`. The page `/courses/<course>/lessons/<slug>` is generated automatically.

## Add an article or blog post
Create a Markdown file in `src/content/articles/` (or `src/content/blog/`):

```md
---
title: "Title"
description: "One sentence."
topic: python        # optional topic slug
date: 2026-12-01
draft: false
---
Body in Markdown.
```

## Add a video
Edit `src/data/videos.ts` (the four home-page subjects are listed in `videoSubjects` there). Thumbnails go in `public/thumbs/`; the current ones are original illustrations I generated, replace them with real frames. Provide `embedUrl` (for example a youtube-nocookie.com embed) to enable playback, and a `thumbnail` that really shows the video's content. Put images in `public/`. Images are used only for videos.

## Use the code workspace
In a lesson, add a `workspace` block:

```ts
{ type: 'workspace', workspace: {
  title: 'Try it', editable: true,
  files: [{ name: 'main.py', language: 'python', code: 'print("hi")' }],
  terminal: ['python main.py'],
  output: 'hi',            // shown as "Sample output (not executed)"
  explanation: 'What this does.'
} }
```

Or use `<CodeWorkspace ... />` directly in any `.astro` page. Multiple `files` give a file list/selector.

The workspace does NOT execute code. Run stays disabled until you set `runnerEndpoint` to your own secure execution service. The browser sends `POST { language, file, code }` and expects JSON `{ "output": "..." }`. Build that service with sandboxing, time and memory limits, and no network access; never run learner code in the page or on your web server.

## Connect forms
In `src/data/site.ts` fill `endpoints.newsletter`, `endpoints.contact`, `endpoints.enquiry` with URLs that accept a POST of form data (a form service or your own API). While empty, forms say they are not connected.

## Enable payment later
Plans live in `src/data/plans.ts`. Set `site.checkoutEnabled = true` and `site.checkoutUrl` only when a real payment provider exists. Gate lessons in `src/utils/access.ts`. Set the billing period text in `pricingPeriod` once decided.

## Future product / SaaS pages
`site.platform.products` is intentionally empty. Add real products there and create pages under `src/pages/products/` when they exist.

## Accounts (Sign In / Sign Up)
`/signin` and `/signup` explain that accounts are not open. When you have an auth backend, set `site.auth` in `src/data/site.ts` (enabled + endpoints) and the same pages render real forms.

## Course images
Courses support an optional `image` and `imageAlt` in `src/data/courses.ts`. None are set, by your rule that images belong to video sections.

## Home tiles (specializations)
`homeTiles` in `src/data/topics.ts` lists the coloured tiles in order. Each tile opens `/topics/<slug>` directly, or the page in the topic's `href` (Science Articles → /articles, Special Daily Blogs → /blog). New topic: add it to `topics` and to `homeTiles`; colour comes from its `accent` (palette in `global.css`).

## Video section cards (3 + 3)
`videoSections` in `src/data/videos.ts` lists the six cards. Cover images are in `public/covers/` (original illustrations, replace freely). Each card opens `/videos/subject/<topic>`.

## Practice Center and membership
`/practice` is the paid-section page. The membership plans (`MembershipPlans.astro`) appear only on `/courses`, each course page and `/practice`.
