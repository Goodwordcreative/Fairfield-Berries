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
| `blog.html` | Blog (with the live Facebook feed beside it) |
| `find-us.html` | Find Us (map, contact form) |
| `faq.html` | FAQ |
| `404.html` | Shown when someone visits a page that doesn't exist |
| `blog-post-template.html` | Starting point for a new blog post. Not linked anywhere. |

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

Photos were resized from phone originals (up to 9 MB each) to at most 2000 px, about 0.3 to 0.9 MB. Fast pages rank better and load better on farm-road mobile signal. Please resize new photos before adding them: 2000 px on the long edge is plenty. The gallery uses smaller copies from `public/images/thumbs/`.

## Still to come from Elise

As of 3 December no page says "to be confirmed": Bridget's pages carry Elise's opening hours, prices and story. Still open:
- Whether Specials should be its own page or posts on the Blog

## Adding a blog post

1. Copy `blog-post-template.html` and name the copy `blog-<short-name>.html`, for example `blog-strawberries-are-ready.html`.
2. In the copy, change the `<title>`, the description, the canonical link, the date, the heading and the words. Then delete the line marked `TEMPLATE ONLY`.
3. On `blog.html`, copy the commented-out `<article class="post-card">` example. Fill it in, put it under "Latest posts", and remove the "No posts yet" paragraph.
4. Add a `<url>` line for the post in `sitemap.xml`.

## The Facebook feed

The live feed uses Facebook's Page Plugin (an `<iframe>`), which updates itself whenever the farm posts. **It's switched off for now.** For facebook.com/fairfieldberries, Facebook only sends the Page header and no posts. The same code shows posts for other Pages, so the cause is a setting on the Page itself, most likely an age or country restriction.

Until that's fixed, the blog shows a "Fairfield Berries on Facebook" panel with a link to the page. To switch the feed back on, once Elise has checked Settings > Page setup > Age and Country restrictions on the Facebook page:

1. In `blog.html`, find the comment `LIVE FEED SWITCHED OFF`.
2. Delete the `<div class="social-panel fb-follow">` panel under it.
3. Remove the `<!--` and `-->` around the `<div class="fb-feed">` block.
4. Check it shows posts in a browser. Some browsers and ad blockers hide Facebook, so a link to the page always shows underneath.

## Launch checklist

Already done: every canonical link, share tag, the business details, `sitemap.xml` and `robots.txt` point at `https://fairfieldberries.co.nz/`, and `_headers` keeps the `*.pages.dev` preview copies out of Google.

On launch day:

1. Connect the domain: in Cloudflare, add `fairfieldberries.co.nz` and `www.fairfieldberries.co.nz` as custom domains on the `fairfield-berries` Pages project, with `www` redirecting to the bare domain.
2. Merge the `josh/launch-switch` pull request. It deletes the `<meta name="robots" content="noindex, nofollow">` line from every page (keeping it on `404.html` and `blog-post-template.html`).
3. Turn off GitHub Pages for this repository (Settings > Pages), so the old `goodwordcreative.github.io` copy stops being a second version of the site.
4. Send a test message from the Find Us form on the real domain. FormSubmit emails fairfieldberries@gmail.com a one-time "activate" link; click it, and messages flow from then on.
5. Submit the sitemap in Google Search Console, turn on Cloudflare Web Analytics for the Pages project, and update the website link on the Google Business Profile and the Facebook and Instagram pages.

## Working together

Make changes on a branch, push it, and open a pull request. Josh reviews and merges it. Pull `main` before starting each session so you're building on the latest version.
