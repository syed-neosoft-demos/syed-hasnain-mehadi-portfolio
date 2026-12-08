# Syed Hasnain Mehadi — Portfolio

A responsive portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, and Lucide icons.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:3000.

```sh
npm run typecheck
npm run build
npm start
```

## Content

Edit `src/lib/profile.ts` to update the profile, experience, technical expertise, projects, education, and certifications. Page sections live in `src/app/page.tsx`; styling lives in `src/app/globals.css`.

Professional information comes from the detailed profile supplied by Syed Hasnain Mehadi in December 2026 and the [LinkedIn profile](https://www.linkedin.com/in/syed-hasnain-mehadi/). Employment and project date ranges are preserved as supplied, including overlapping entries. Only explicitly supplied project technologies are included. The site does not scrape LinkedIn or sync automatically.

The presentation uses a restrained light theme with emerald accents, readable text, and information-focused layouts. Project dialogs show organization, dates, descriptions, and supplied technologies. Contact actions open LinkedIn or copy the profile link. No backend or environment variables are required.

## Features

- Responsive navigation and section links
- Full career timeline across three employers and five roles
- Technical expertise grouped into four areas
- Eight projects with category filters and detailed overviews
- Both degrees, certifications, and expandable credential IDs
- Native accessible project dialogs with Escape and backdrop dismissal
- LinkedIn contact and clipboard sharing
- Reduced-motion support, keyboard focus styles, and a skip link
- Page and Open Graph metadata, plus a custom SVG favicon

Deploy to any hosting provider that supports Next.js. This repository does not automatically publish the site.
