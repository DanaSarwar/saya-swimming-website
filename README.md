# Saya Swimming Pool & Fitness

A fast, mobile-first website for **Saya**, a women-only swimming pool, spa and gym in Erbil, Iraq. It is my family's business, and the site is built for its real customers.

**Live site:** https://danasarwar.github.io/saya-swimming-website/

![Desktop view](docs/screenshots/desktop.webp)

![Mobile views: hero, water hygiene, prices](docs/screenshots/mobile.webp)

---

## The problem

In Erbil, fitness centers live almost entirely on Instagram and Snapchat. Prices are rarely published, and details like *how often is the pool water changed?* are buried in old posts or never shared at all. New customers increasingly find places through **Google Maps**, usually on their phones, and then have nowhere to get clear answers.

This site gives them everything in one place:

- **Transparent prices:** day, monthly, 6-month and yearly passes for adults and children, with per-month equivalents
- **A visual tour:** the pools, sauna & steam room, kids' pool and gym, with short video loops and photos
- **Hygiene, in public:** the date of the last full water change, how often it happens, and how the water is cleaned
- **Practical info:** opening hours with a live "Open now" indicator (Erbil time), Google Maps directions, and one-tap WhatsApp with a ready-written first message

## Engineering highlights

| | |
|---|---|
| **Built for phones on mobile data** | ~2.5 KB of JavaScript in total and ~8 KB of gzipped HTML. No UI framework is shipped to the browser. |
| **Responsive images** | 15 source photos (18 MB) are converted at build time to AVIF/WebP in 5 widths. The browser downloads only the size it needs; a 712 KB photo becomes 8–54 KB. |
| **Video without the weight** | 728 MB of raw 4K footage was cut with ffmpeg into 6 short loops of 1–3 MB, including crossfades. Videos load only when scrolled into view, use 720p or 1080p depending on the screen, pause off-screen, and are skipped entirely under *data saver* or *reduce motion*. |
| **Editable by non-developers** | Prices, opening hours, contacts and the water-change date live in a single file, [`src/data/site.ts`](src/data/site.ts). |
| **Ready for Kurdish & Arabic** | All text is in [`src/i18n/en.ts`](src/i18n/en.ts), and layouts use logical CSS properties, so right-to-left languages need translations, not a redesign. |
| **Accessible** | Semantic HTML, keyboard-friendly tabs and menu, visible focus states, 44–48 px touch targets, and full support for reduced motion. |
| **Continuous deployment** | Every push to `main` is built and published to GitHub Pages by [GitHub Actions](.github/workflows/deploy.yml). |

## Tech stack

[Astro](https://astro.build) · TypeScript · plain CSS (design tokens, no CSS framework) · ffmpeg & cwebp for media · GitHub Actions + GitHub Pages

## Project structure

```
src/
├── pages/index.astro      the page: sections in order
├── components/            Header, Hero, FeatureSection, Hygiene, Pricing, Visit, …
├── layouts/               shared <head>, fonts and global styles
├── data/site.ts           prices, hours, contacts, water-change date
├── data/images.ts         photo imports (optimized by Astro at build time)
├── i18n/en.ts             all visible text
├── scripts/main.ts        menu, scroll reveals, lazy video, tabs, "Open now"
└── assets/photos/         source photos
public/videos/             web-ready video loops and poster images
```

## Run it locally

Requires [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321/saya-swimming-website
npm run build    # production build in dist/
```

## Roadmap

**Next up: Kurdish (Sorani) and Arabic.** Most customers in Erbil read Kurdish or Arabic first, so translation is the next major step. The site was built for it from day one: all text lives in one dictionary file, and the layout uses logical CSS properties, so both right-to-left languages need translations, not a redesign. Each language will get its own URL (`/ckb/`, `/ar/`) and a language switcher.

- [ ] Kurdish (Sorani) version, right-to-left
- [ ] Arabic version, right-to-left
- [ ] Custom domain: `sayafitness.krd`
- [ ] A simple admin page so staff can update prices and the water-change date themselves
- [ ] Track WhatsApp enquiries that come from the website

## Background

This project began as a university assignment (module *INS: Internet Sprachen*). I then rebuilt it as a production site for my family's business. I did the photography and videography on site, plus the design, development and deployment.

---

Code by [Dana Sarwar](https://github.com/DanaSarwar).
Photos and videos © Saya Swimming Pool & Fitness. All rights reserved; they are not licensed for reuse.
