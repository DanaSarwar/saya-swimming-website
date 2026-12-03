// @ts-check
import { defineConfig } from 'astro/config';

// While the site lives on GitHub Pages it is served from
// https://danasarwar.github.io/saya-swimming-website/
// When sayafitness.krd is connected, change `site` to that domain and `base` to '/'.
export default defineConfig({
  site: 'https://danasarwar.github.io',
  base: '/saya-swimming-website',
  // Kurdish used to live at /ckb/; keep links that were already shared working
  redirects: { '/ckb': '/saya-swimming-website/' },
  image: {
    // Astro generates every photo in several widths; the browser
    // downloads only the size that fits the visitor's screen.
    breakpoints: [480, 768, 1080, 1440, 1920],
    responsiveStyles: false,
  },
});
