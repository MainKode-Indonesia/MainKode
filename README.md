<div align="center">

# MAIN<span style="color:#22d3ee">KODE.</span>

**Ideas into Real Code.**  
*Developer Portfolio, Creative Engineering & Project Showcase — Part of the [Nafeka Ecosystem](https://nafeka.my.id/).*

[![Astro](https://img.shields.io/badge/Astro-7.4.1-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A522.0.0-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

[Live Website](https://mainkode.nafeka.my.id/) · [GitHub Organization](https://github.com/MainKode-Indonesia) · [Nafeka Ecosystem](https://nafeka.my.id/)

</div>

---

## Overview

**MainKode** is a fast, dark-themed developer portfolio and project showcase built with **Astro**, **Tailwind CSS v4**, and **TypeScript**. Designed with a clean architectural aesthetic, it highlights digital products, technical explorations, and full project details powered by an optional **Directus CMS** integration with an automatic local data fallback.

---

## Key Features

- **Architectural Project Cards** — Custom cropped browser-preview frames, project numbering, concise summaries, status indicators, and compact technology stack tags.
- **Interactive Project Catalog (`/projects`)** — Real-time client-side filtering by **category** and **development status** (`Completed` / `In Development`) with live counters and empty-state recovery.
- **Dedicated Project Detail Pages (`/project/[slug]`)** — Static-generated showcase pages featuring visual preview frames, project specifications, live demo / source links, and related project recommendations.
- **Directus CMS + Resilient Local Fallback** — Fetches published projects dynamically from Directus when configured, and seamlessly falls back to local typed data in `src/data/projects.ts` if CMS credentials are unset or unreachable.
- **Studio Approach & Stack (`/about`)** — Presents MainKode's core workflow (**Build · Explore · Create**), technology stack, and connection to the Nafeka ecosystem.
- **SEO & Accessibility Ready** — Canonical URLs, Open Graph / Twitter metadata, automated XML sitemap via `@astrojs/sitemap`, semantic landmarks, keyboard `focus-visible` states, and `prefers-reduced-motion` support.

---

## Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | [Astro 7](https://astro.build/) | Static site generation & component routing |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first styling via `@tailwindcss/vite` |
| **Language** | [TypeScript](https://www.typescriptlang.org/) | Strict type safety & content schemas |
| **CMS (Optional)** | [Directus](https://directus.io/) | Headless content API with local fallback |
| **SEO** | `@astrojs/sitemap` | Automatic sitemap generation (`robots.txt` + OG tags) |
| **Quality** | `@astrojs/check` | Template, script, and type diagnostics |

---

## Routes & Architecture

```text
├── public/                 # Static assets (favicon, og-image.png, robots.txt)
├── src/
│   ├── components/         # UI building blocks (Hero, Navbar, Footer, ProjectCard, FeaturedProjects)
│   ├── data/
│   │   └── projects.ts     # Project TypeScript interface & local fallback catalog
│   ├── layouts/
│   │   └── BaseLayout.astro# Global HTML shell, SEO meta tags, canonical & OG headers
│   ├── lib/
│   │   └── directus.ts     # Directus API client with graceful fallback handling
│   ├── pages/
│   │   ├── index.astro     # Homepage (Hero + Featured Projects)
│   │   ├── about.astro     # Studio philosophy (Build, Explore, Create) & tech stack
│   │   ├── contact.astro   # Contact details & mailto message composer
│   │   ├── projects/
│   │   │   └── index.astro # Filterable project directory
│   │   └── project/
│   │       └── [slug].astro# Static-generated project detail pages
│   └── styles/
│       └── global.css      # Tailwind v4 entry, grid patterns & reduced-motion rules
├── .env.example            # Environment variable template
├── astro.config.mjs        # Astro, Vite, Tailwind & sitemap configuration
└── package.json            # Dependencies and npm scripts
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22.0.0` (tested on `v22.23.x`)
- **npm** (included with Node.js)

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment (Optional)

Copy `.env.example` to `.env` if you want to connect a live Directus CMS instance:

```bash
cp .env.example .env
```

```env
DIRECTUS_URL=https://your-directus-instance.example.com
DIRECTUS_TOKEN=your_static_access_token
```

> **Note:** If `DIRECTUS_URL` or `DIRECTUS_TOKEN` is omitted, the app automatically loads the built-in catalog from `src/data/projects.ts` with zero extra setup.

### 3. Start the Development Server

```bash
npm run dev
```

The site will be available at **`http://localhost:3000`**.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Astro dev server on `0.0.0.0:3000` |
| `npm run build` | Builds the production static site and sitemap into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally on port `3000` |
| `npm run start` | Alias for `npm run preview` |
| `npm run lint` | Runs `astro check` across `.astro` and `.ts` files |

---

## Directus Collection Schema

When using Directus (`src/lib/directus.ts`), the integration queries the `mainkode_projects` collection filtered by `status = published` with the following fields:

| Field | Type | Description |
| :--- | :--- | :--- |
| `title` | `string` | Project display title |
| `slug` | `string` | URL slug used for `/project/[slug]` |
| `category` | `string \| null` | Project category (defaults to `Web Development`) |
| `description` | `string \| null` | Concise project overview |
| `technologies` | `string[] \| null` | List of technologies rendered as stack tags |
| `featured` | `boolean \| null` | Whether to show on the homepage |
| `status` | `'draft' \| 'published'` | CMS publication state |
| `development_status` | `'development' \| 'completed' \| null` | Displayed build lifecycle status |
| `live_url` | `string \| null` | Optional live demo URL |
| `github_url` | `string \| null` | Optional repository URL |

---

## Nafeka Ecosystem

MainKode is part of a connected set of digital platforms under **Nafeka**:

- **[Nafeka](https://nafeka.my.id/)** — Brand hub and digital services presence
- **[MainKode](https://mainkode.nafeka.my.id/)** — Developer portfolio and project showcase
- **[KataKode](https://blog.nafeka.my.id/)** — Technical writing and publishing platform

---

## Contact & Contributing

Contributions, feedback, and collaboration inquiries are always welcome:

- **Email:** [mainkode4@gmail.com](mailto:mainkode4@gmail.com)
- **GitHub:** [@MainKode-Indonesia](https://github.com/MainKode-Indonesia)

Please run `npm run lint` and `npm run build` before submitting changes.

---

<div align="center">

**MainKode** — *Always learning. Always building.*

</div>
