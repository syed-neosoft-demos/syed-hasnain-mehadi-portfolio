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
npm run check:seo
```

## Content

Edit `src/lib/profile.ts` to update the profile, experience, technical expertise, projects, education, and certifications. Interactive sections live in `src/components/portfolio.tsx`; the server-rendered page and structured profile data are composed in `src/app/page.tsx`. Styling lives in `src/app/globals.css`.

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

The project uses Next.js static export. Deploy the generated `out/` directory on Render or another static host. `npm start` is a Next.js server command and is not used for this export; use `npm run dev` for local development. This repository does not automatically publish changes from a local checkout.

## SEO configuration

The canonical production origin defaults to `https://syed-hasnain-mehadi.onrender.com/`. Set `SITE_URL` in Render's build environment to change it. For local configuration, copy `.env.example` to `.env.local` and edit the values. Because this site is statically exported, environment changes require a rebuild and redeploy.

- Name-focused titles and descriptions identify the role, employer, location, and core skills.
- Canonical URLs, Open Graph URLs, Twitter cards, robots.txt, and sitemap.xml use the same origin.
- A JSON-LD graph describes the website, profile page, and person, including LinkedIn identity, skills, work location, education, and credentials. It is included in the initial homepage HTML, not on the 404 page.
- `robots.txt` permits crawling and advertises the sitemap. The sitemap lists the real homepage; section anchors are not separate pages.
- A 1200×630 PNG sharing card is generated at `/social-card.png`, with a standard file extension that static hosts can serve directly.
- `npm run check:seo` validates the actual exported HTML, image, sitemap, crawler file, identity graph, server-rendered profile content, 404 metadata, domain configuration, and Google verification file.

The Render Blueprint removes the `/*` → `/index.html` SPA rewrite. Next.js generates real files; unknown URLs should return HTTP 404. If an old rewrite was added manually in the Render Dashboard, remove it there as well. The blueprint's `SITE_URL` must match any manually configured build environment value.

### Google Search Console verification

The supplied file is preserved at `public/googleb007e09e91d6b98d.html` and exported to the site root. After deployment, check:

`https://syed-hasnain-mehadi.onrender.com/googleb007e09e91d6b98d.html`

It must return HTTP 200 and `google-site-verification: googleb007e09e91d6b98d.html`, without login or a homepage rewrite. In [Google Search Console](https://search.google.com/search-console), add the exact URL-prefix property `https://syed-hasnain-mehadi.onrender.com/`, select the HTML file method, and click **Verify**. Keep this file deployed after verification.

Then submit `sitemap.xml` in the property's Sitemaps panel and use URL Inspection on the homepage to request indexing. The file's presence alone does not complete ownership verification or submit the site for indexing. [Google's verification instructions](https://support.google.com/webmasters/answer/9008080) describe these account-side steps.

### Bing and optional meta-tag verification

Add the site in [Bing Webmaster Tools](https://www.bing.com/webmasters/) and submit the same sitemap. If you use meta-tag verification, set `BING_SITE_VERIFICATION` to the `msvalidate.01` content value before rebuilding. `GOOGLE_SITE_VERIFICATION` supports Google's alternative HTML meta-tag method; it is optional when using the supplied verification file.

### Moving to another domain

1. Set `SITE_URL` to the new HTTPS origin and update `render.yaml` if you use the Blueprint. Leave `profileSlug = "syed-hasnain-mehadi"` in `src/lib/site.ts` unchanged.
2. Rebuild, run `npm run check:seo` with the same build environment, and deploy. Canonical links, schema URLs, social metadata, robots.txt, and the sitemap will use the new domain.
3. Configure permanent 301/308 redirects **on the old hostname** to the corresponding new URLs. Keep the old domain available for the transition. Changing the canonical setting alone does not redirect visitors or transfer search visibility.
4. Verify the new Search Console and Bing properties, submit the new sitemap, use Search Console's Change of Address tool when applicable, and update your LinkedIn website link. See [Google's site-move guidance](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes).

Search engines decide when to crawl, index, and rank a site. These changes make the portfolio discoverable and understandable; they do not guarantee inclusion, a specific rank, or immediate name-search visibility. Add the portfolio URL to your real professional profiles and keep its content accurate. See [Google's SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide).
