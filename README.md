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

Edit `src/lib/profile.ts` to update the profile and project list. Page sections live in `src/app/page.tsx`; styling lives in `src/app/globals.css`.

Professional information was taken from the publicly indexed [LinkedIn profile](https://www.linkedin.com/in/syed-hasnain-mehadi/) on December 8, 2026. LinkedIn does not expose the full profile publicly. Employment dates, private contact information, and project implementation details have not been added. The toolkit section identifies the technologies used to build this portfolio.

Project illustrations are original decorative interface studies, not screenshots of client applications. Project dialogs link to LinkedIn. Contact actions open LinkedIn or copy the profile link. No backend or environment variables are required.

## Features

- Responsive navigation and section links
- Project category filters and expandable archive
- Native accessible project dialogs with Escape and backdrop dismissal
- LinkedIn contact and clipboard sharing
- Reduced-motion support, keyboard focus styles, and a skip link
- Page and Open Graph metadata, plus a custom SVG favicon

Deploy to any hosting provider that supports Next.js. This repository does not automatically publish the site.
