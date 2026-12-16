# Fairfield Berries

The website for Fairfield Berries, a pick your own berry farm and farm shop at 292 Wakefield-Kohatu Highway, Wai-iti, just south of Wakefield in Tasman. It's plain HTML, CSS and a little JavaScript, with no build step. Open any `.html` file in a browser and it works.

Live address (from launch): https://fairfieldberries.co.nz/

Preview: https://fairfield-berries.pages.dev/ (Cloudflare Pages builds `main` here, and every pushed branch gets its own preview address).

## Pages

| File | Page |
|---|---|
| `index.html` | Home |
| `pick-your-own.html` | Pick Your Own |
| `our-story.html` | Our Story |
| `prices.html` | Prices |
| `farm-shop.html` | Farm Shop |
| `gallery.html` | Gallery (tap a photo to open it bigger) |
| `find-us.html` | Find Us (map, contact form) |
| `faq.html` | FAQ |
| `404.html` | Shown when someone visits a page that doesn't exist |

The Blog page and its post template were removed on 15 December 2026 at the farm's request; `/blog` now redirects to the home page (see `_redirects`). They are still in the git history if the farm ever wants a blog back.

The menu is copied into every page, so **if you change the menu, change it on every page**. The same goes for the footer.

## Styles and scripts

- `styles.css`: the original base styles.
- `site.css`: the Option A look. New sections added in November 2026 (Home button, homepage map, Facebook feed, gallery, blog) are in a labelled block at the bottom.
- `site.js`: the mobile menu, photo carousels, contact form, Facebook feed sizing and the gallery viewer. Each part has a comment above it.
- When you change `site.css`, raise the number in `site.css?v=5` on every page (to `v=6` and so on). Browsers keep old copies of CSS files, and the number makes them fetch the new one.

## SEO: what's in place and why

Every page has:
- **A unique `<title>` and `<meta name="description">`.** These are what Google shows in search results. Keep titles under about 60 characters and descriptions under about 155.
- **A canonical link** (`<link rel="canonical">`), which tells Google the one true address of the page. Canonical links and `sitemap.xml` leave off `.html` (for example `https://fairfieldberries.co.nz/prices`), because Cloudflare Pages redirects `prices.html` to `prices` and Google should be pointed straight at the final address. Links between pages can keep `.html`, so the files still open on your own computer.
- **Open Graph tags** (`og:title`, `og:image` and so on), which control the preview card when someone shares the link on Facebook or in Messenger. The share photo is `public/images/og-fairfield-berries.jpg` (1200 × 630).
- **One `<h1>`**, then `<h2>`s for sections and `<h3>`s inside those. Don't skip levels.
- **Alt text on every photo**, describing what's in it. Decorative artwork has `alt=""`.
- **Structured data** (the `application/ld+json` blocks). The home page and Find Us describe the business (name, address, phone, socials) in a format Google reads directly. Inner pages carry a breadcrumb. The opening hours are in there too (`openingHoursSpecification`), with the date each season starts and ends. Update them in both index.html and find-us.html when the hours change. Christmas Day and New Year's Day closures are in `specialOpeningHoursSpecification`.
- **A skip link** ("Skip to content") for keyboard users. Press Tab on any page to see it.

The site also has `sitemap.xml` (a list of every page for Google) and `robots.txt`.

Photos were resized from phone originals (up to 9 MB each) to at most 2000 px, about 0.3 to 0.9 MB. Fast pages rank better and load better on farm-road mobile signal. Please resize new photos before adding them: 2000 px on the long edge is plenty. The gallery grid uses smaller copies from `public/images/thumbs/` (about 720px), and the cards and carousels use 800px copies from `public/images/800/` through `srcset`. When you add a photo, add a copy to the matching folder too.

## The Facebook feed

The live Facebook feed (Facebook's Page Plugin) was built into the Blog page, which has since been removed. Facebook only sent the Page header and no posts for facebook.com/fairfieldberries, most likely because of an age or country restriction on the Page (Settings > Page setup). The code is in the git history (commit `d3e3a77`) if it's wanted somewhere else later.

## Launch checklist

Already done: every canonical link, share tag, the business details, `sitemap.xml` and `robots.txt` point at `https://fairfieldberries.co.nz/`, and `_headers` keeps the `*.pages.dev` preview copies out of Google.

On launch day:

1. Connect the domain: in Cloudflare, add `fairfieldberries.co.nz` and `www.fairfieldberries.co.nz` as custom domains on the `fairfield-berries` Pages project, with `www` redirecting to the bare domain.
2. Done 15 December 2026 (pull request #11): merged the `josh/launch-switch` pull request. It deleted the `<meta name="robots" content="noindex, nofollow">` line from every page (keeping it on `404.html`).
3. Turn off GitHub Pages for this repository (Settings > Pages), so the old `goodwordcreative.github.io` copy stops being a second version of the site.
4. Send a test message from the Find Us form on the real domain. FormSubmit emails fairfieldberries@gmail.com a one-time "activate" link; click it, and messages flow from then on.
5. Submit the sitemap in Google Search Console, turn on Cloudflare Web Analytics for the Pages project, and update the website link on the Google Business Profile and the Facebook and Instagram pages.

## Working together

Make changes on a branch, push it, and open a pull request. Josh reviews and merges it. Pull `main` before starting each session so you're building on the latest version.
