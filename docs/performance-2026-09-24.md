# Performance baseline, 24 September 2026 (ticket G-05)

The site is not live yet, so PageSpeed Insights could not run against talent2empower.nl. This
is a local baseline: Lighthouse 13 in headless Chromium against the production build (`dist/`),
served with gzip and the cache headers from `public/.htaccess`. Mobile uses Lighthouse's default
throttling (slow 4G, 4× CPU); desktop uses the desktop preset.

| Page | Form factor | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | mobile | 100 | 100 | 100 | 100 | 1.7 s | 0 | 0 ms |
| `/` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |
| `/voor-ouders/` | mobile | 99 | 100 | 100 | 100 | 1.8 s | 0.009 | 0 ms |
| `/voor-ouders/` | desktop | 100 | 100 | 100 | 100 | 0.4 s | 0.003 | 0 ms |

Remaining insights (informational, not failing): one render-blocking stylesheet (the single
Tailwind CSS file, about 15 kB gzipped; the @fontsource CSS for all subsets is included), the font request chain (the two preloaded woff2 files),
and image delivery hints on the home page. The small layout shift on voor-ouders comes from the
Epilogue font swapping in; a metric-matched fallback font (`size-adjust`) would remove it.

## To do after the first deploy

Run [PageSpeed Insights](https://pagespeed.web.dev/) on the live home and voor-ouders pages,
mobile and desktop. Fix anything below 90, most likely server response time on Strato
(compression and caching come from `.htaccess`; check they are active) and image sizes.
