# Construction Website

A responsive React + Vite website for a construction, interiors, renovation, or landscaping business. The site is built as a single-page portfolio with configurable company details, service sections, media-rich project galleries, direct call links, and WhatsApp contact support.

Live website: https://chosen-constructs.vercel.app/

## Features

- React single-page layout built with Vite
- Animated hero section with portfolio carousel
- Services section for construction, interiors, renovation, and landscape work
- Project gallery with image/video media and lightbox navigation
- Floating WhatsApp button and mobile call bar
- Responsive header, mobile navigation, page loader, custom cursor, and scroll reveal effects
- Theme support and production-ready static build output
- Company/contact/SEO details loaded from ignored local environment variables

## Tech Stack

- React 18
- Vite 5
- Framer Motion
- pnpm via Corepack

## Project Structure

```text
src/
  assets/              Project images, logo, and gallery media
  components/          Page sections and UI components
  config/
    companyInfo.js     Publish-safe company config with env fallbacks
  hooks/               Reusable scroll and swipe hooks
public/
  videos/              Public video files used by project galleries
```

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the local development server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## Company Configuration

Private business details should not be committed to GitHub. This project reads company details from `.env.local`, which is ignored by Git.

1. Copy `.env.example` to `.env.local`.
2. Fill in your real company name, email, phone, WhatsApp number, social links, location, and SEO text.
3. Restart the dev server after changing environment variables.

The source file [src/config/companyInfo.js](src/config/companyInfo.js) contains safe placeholder defaults only. Do not hardcode private phone numbers, email addresses, addresses, or social links there before publishing.

## Media Customization

Replace files in `src/assets/` to update project photos, logo, and gallery images. Replace files in `public/videos/` to update the project videos referenced by the site.

If file names change, update the imports in:

- [src/components/Home.jsx](src/components/Home.jsx)
- [src/components/Projects.jsx](src/components/Projects.jsx)
- [src/components/Header.jsx](src/components/Header.jsx)
- [src/components/PageLoader.jsx](src/components/PageLoader.jsx)

## GitHub Publishing Notes

The `.gitignore` is configured to ignore:

- `node_modules/`
- `dist/`
- local env files such as `.env.local`
- all directories whose names start with `.`

Before pushing, verify that private values are not staged:

```bash
git status --short
git diff --cached
```

## Deployment

Any static hosting provider that supports Vite output can serve this site. Build the project with:

```bash
pnpm build
```

Deploy the generated `dist/` directory.
