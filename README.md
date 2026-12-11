# abdulrahman aruna · portfolio

The source for [raymanwaytt.github.io/analytical_eng_portfolio](https://raymanwaytt.github.io/analytical_eng_portfolio/).

It's a static [Astro](https://astro.build) site. Every page is plain HTML at build time, so search engines and link previews see the actual words. One small script adds the moving parts: the name marquee, magnetic buttons, a project preview that follows the cursor, the role filter, the list and grid views on /work, counters, scroll reveals, page transitions, clickable pipeline diagrams, a chart lightbox and the Lagos clock in the footer. Switch JavaScript off and everything still reads fine, and it all calms down if your system asks for reduced motion. The font (Inter Tight) is self-hosted through Fontsource, so nothing loads from a third party. The tool icons in the stack strip come from the earlier version of this portfolio; drop a photo at `public/ray.jpg` and it replaces the monogram plates on the home and about pages.

## Run it

Node 22.23 or later.

```bash
npm install
npm run dev       # http://localhost:4321/analytical_eng_portfolio/
npm run build     # writes dist/
npm run preview   # serves dist/ at the same path
```

The site lives under `/analytical_eng_portfolio/` because that's the repo name on GitHub Pages. `site` and `base` are set in `astro.config.mjs`. Internal links go through `url()` in `src/lib/site.ts`, so if the site ever moves to its own domain, change `site`, set `base` to `/`, and update the sitemap line in `public/robots.txt`.

## Where things are

```
src/content/work/     one .mdx file per case study (file name = URL slug)
src/content.config.ts the fields every case study needs
src/lib/site.ts       name, email, links, description: change them once here
src/lib/work.ts       ordering, plus the short "earlier and smaller" list on /work
src/pages/            /, /work, /work/<slug>, /about, /cv
src/pages/og/         builds the 1200×630 link-preview image for every page
src/styles/global.css all the styling, one file
public/img/work/      charts used in the case studies
```

## Add a case study

1. Copy one of the files in `src/content/work/` to `src/content/work/<slug>.mdx`. The slug becomes `/work/<slug>/`.
2. Fill in the front matter. `result` is the one line shown on the home page, `data` is `synthetic`, `public` or `own`, and `order` decides where it sits (lower comes first). Set `featured: false` to keep it off the home page.
3. Write the body under `## The problem`, `## The data`, `## Approach`, `## What it found` and `## Stack`. Plain Markdown tables work; for numeric columns, use the HTML table pattern in the existing files with `class="n"` on the cells, and wrap tables of four or more columns in `<div class="table-wrap wide">`.
4. Put charts in `public/img/work/<slug>/` and use the `Figure` component, with real alt text that says what the chart shows:

   ```mdx
   import Figure from "../../components/Figure.astro";

   <Figure src="img/work/<slug>/chart.png" width={1200} height={630}
     alt="What the chart shows, in a sentence."
     caption="<b>Short title.</b> One line on why it matters." />
   ```

5. `npm run build`. The page, its link-preview image and its sitemap entry are all generated.

If the data is made up, say so in `dataNote`. The site labels it, but the words should too.

## Add the photo

Save a portrait as `public/ray.jpg` (4:5, roughly 1200×1500, under 300 KB) and rebuild. The About page checks for the file at build time and swaps the "at a glance" panel for the photo. No code to change. To use a different file name, change `ray.jpg` in `src/pages/about.astro`.

## Deploying

`.github/workflows/deploy.yml` builds on every push, so a broken branch shows up early, and deploys to GitHub Pages only from `main`. Pages has to be set to deploy from GitHub Actions in the repo settings.

## Notes

- `.env*` files are ignored, and `astro.config.mjs` points Vite at an empty `config/env/` folder so the build never reads one. An old `.env.local` is still tracked from the previous version of the site; it isn't used by this build.
- Project numbers on the site are copied from each project's own README. When a project changes, update its case study here too.
