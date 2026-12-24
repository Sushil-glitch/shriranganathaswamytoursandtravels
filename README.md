# Shri Ranganatha Swamy Tours and Travels

Marketing website built with React, Vite, Tailwind CSS, GSAP ScrollTrigger, Motion and Lucide.

## Run it

Needs Node.js 20.19 or newer.

```
npm install
npm run dev        # local development
npm run build      # production files in dist/
npm run preview    # check the production build
```

## Deploy on Vercel

Push the folder to GitHub, import the repository in Vercel and deploy. `vercel.json` already has the settings.

## Before going live

Everything is in `src/config/site.config.js`.

| Setting | What to add |
| --- | --- |
| `business.whatsapp` | Number with country code, digits only. **Without it, enquiries do not go to the business**: WhatsApp asks the visitor to pick a contact. |
| `business.phone` | Turns on the click-to-call buttons |
| `business.address`, `mapQuery`, `hours`, `email` | Contact section, map and Google business data |
| `business.social` | Links replace the "coming soon" text |
| `site.url` | Final domain. Vercel's own domain is used if this is empty |
| `site.destinationsApproved`, `site.fleetApproved` | Set to `true` to remove the "sample" notes |
| `optionalServices` | Set `enabled: false` on any service not offered |
| `testimonials` | Genuine reviews only, with `verified: true` |

## Photos

All photos are stored in `public/photos` and are samples from Unsplash (free for commercial use). Vehicle photos show vehicles that belong to other people, so replace them with the client's own. Put files in `public/photos` and replace the entry in the `photos` list:

```js
innova: { src: '/photos/innova.jpg', alt: 'White Innova Crysta outside our office' },
```

Keep the replacement files under about 300 KB each. The `road` photo has a route drawn over its road (`ROAD_PATH` in `src/lib/paths.js`); if you change that photo, remove the `<svg>` in `src/sections/About.jsx`.

## Structure

```
src/config/site.config.js   all content and business details
src/sections/               one file per page section
src/components/             navbar, footer, loader, map, shared pieces
src/lib/                    WhatsApp message, validation, images, animation setup
scripts/                    SEO tags, sitemap, robots.txt and prerendering at build time
```
