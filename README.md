# Christian Lehner's personal website

A simple static personal website (landing page, CV, and a Markdown blog) built with [Astro](https://astro.build).

## 🚀 Commands

| Command           | Action                                       |
| :---------------- | :------------------------------------------- |
| `npm install`     | Install dependencies                         |
| `npm run dev`     | Start local dev server at `localhost:4321`   |
| `npm run build`   | Build the production site to `./dist/`       |
| `npm run preview` | Preview the production build locally         |

## 📁 Project structure

```
├── public/               # Static assets served as-is (fonts, images, favicon)
├── src/
│   ├── components/       # Header, Footer, CV, LandingPage, Post, ... (Astro components)
│   ├── content/posts/    # Blog posts (Markdown)
│   ├── layouts/          # BaseLayout.astro (HTML shell + SEO meta tags)
│   ├── pages/            # File-based routes (index, blog, 404, [...path])
│   ├── styles/           # Global stylesheet (design tokens + all component styles)
│   ├── consts.ts         # Site metadata (title, description, author)
│   └── content.config.ts # Blog post schema (frontmatter validation)
└── astro.config.mjs      # Astro configuration
```

## ✍️ Writing a blog post

Add a Markdown file to `src/content/posts/` with this frontmatter:

```yaml
---
path: "/blog/my-new-post"
date: "2026-02-20"
title: "My new blog post"
isPublished: true
tags:
  - TypeScript
---
```

## 🚢 Deploy

The build output in `./dist/` is plain static HTML — deploy it to GitHub Pages, Netlify, Cloudflare Pages, or any static host.
