# weepingwillowwhisperer.ai

This is the static site for https://weepingwillowwhisperer.ai.
It is HTML, CSS, one small script, images and PDFs.
There is nothing to install and nothing to build.

This file describes `feature/founders-letters`. `main` is still the Vite + React app.

## What is where

- `src/index.html` is the home page. `src/style.css` holds the layout and `src/tokens.css` holds the brand colours and fonts.
- `src/app.js` is the theme switch (Daylight, Dusk, Mist). It stores the choice as `willow-theme` when the browser allows it. Daylight leaves the arrival and Whisper bands on Dusk; Dusk and Mist apply to the whole page.
- `src/journal/` holds the journal index, Essay No. 01, Letter No. 02, and the Founder's Letters index. Those pages use CSS in the HTML file. They do not load `tokens.css`, `style.css`, or `app.js`.
- `src/samples/` holds free 2-page sample PDFs. The home page links two per pillar. Eleven more Academy samples sit in `src/samples/academy/guides/` and are not linked from any page.
- `src/assets/` holds the logos and the three Whisper posters.
- `src/404.html`, `src/robots.txt`, `src/sitemap.xml` and the icons sit at the top of `src/`.

Everything inside `src/` is served as-is at the root of the site, so `src/journal/index.html` is `/journal/`.

## Journal

- `/journal/` lists Letter No. 02, then Essay No. 01, then a link to Founder's Letters.
- `/journal/nobody-asks-the-willow/` is Essay No. 01. The home page links here.
- `/journal/founder-letter/` is Letter No. 02, "Recognized, not reinvented." The page's structured data uses `datePublished` `2026-12-10`.
- `/journal/founders-letters/` is the letters index. It lists Letter No. 02.

`src/sitemap.xml` lists the home page and those four journal URLs. `src/robots.txt` allows all crawlers and points at that sitemap.

The home page footer links to `/journal/`. The home page itself links Essay No. 01 only.

## Free samples

The home page shelf (`#samples`) links ten PDFs, two per pillar:

- Nest: `src/samples/nest/WIL-NES-TKT-008-SAMPLE-asking.pdf`, `WIL-NES-GDE-006-SAMPLE-the-low-energy-house.pdf`
- Academy: `src/samples/academy/WIL-ACA-TRK-004-SAMPLE-the-low-capacity-semester.pdf`, `WIL-ACA-TKT-005-SAMPLE-email-scripts-for-students.pdf`
- Wayfinder: `src/samples/wayfinder/WIL-WYF-GDE-007-SAMPLE-the-waiting.pdf`, `WIL-WYF-GDE-009-SAMPLE-expected-to-stay.pdf`
- Workshop: `src/samples/workshop/WIL-WRK-GDE-001-SAMPLE-prompting-for-people-who-already-think.pdf`, `WIL-WRK-GDE-003-SAMPLE-writing-in-two-voices.pdf`
- Studio: `src/samples/studio/WIL-STD-WBK-001-SAMPLE-what-you-actually-offer.pdf`, `WIL-STD-GDE-003-SAMPLE-pricing-without-apology.pdf`

`src/samples/academy/guides/` holds eleven more two-page samples. A file there is public at `/samples/academy/guides/<filename>` once `src/` is deployed. No HTML page links them, and they are absent from the sitemap.

- `after-burnout-re-entry-checklist-sample.pdf`
- `ask-safely-script-pack-sample.pdf`
- `assignment-unpacker-sample.pdf`
- `dense-reading-decoder-sample.pdf`
- `exam-week-soft-landing-sample.pdf`
- `extension-request-scripts-sample.pdf`
- `first-five-minutes-kit-sample.pdf`
- `late-start-plan-sample.pdf`
- `low-sensory-study-planner-sample.pdf`
- `missed-week-catch-up-map-sample.pdf`
- `thesis-momentum-map-sample.pdf`

## Founder's Letters signup

Letter No. 02 and `/journal/founders-letters/` each embed:

```
https://PUBLICATION.substack.com/embed
```

`PUBLICATION` is a placeholder in both files (`src/journal/founder-letter/index.html` and `src/journal/founders-letters/index.html`). Replace it with the real Substack subdomain in both files before uploading this branch. The commit that added the iframe is `ab80e25` ("set PUBLICATION before merge").

## How it deploys

The site lives on Vercel, in the project `willow-landing` (team `weepingwillow`).
The Vercel project is **not** connected to this GitHub repository: pushing here does not change weepingwillowwhisperer.ai.
It goes live by uploading this folder with the Vercel command line tool, from the repository root:

```
vercel          # makes a preview link to check first
vercel --prod   # publishes to weepingwillowwhisperer.ai
```

`vercel.json` tells Vercel to skip any build step and serve the `src/` folder.

### What was live on 14 December 2026

Checked with HTTP GET against weepingwillowwhisperer.ai:

- `src/index.html` matches the live home page.
- Essay No. 01 and Letter No. 02 are live. The live letter has no signup iframe.
- All eleven files in `src/samples/academy/guides/` are live, at the same byte sizes as in this branch. The home page does not link them.
- `/journal/founders-letters/` returns 404. The live journal has no link to it, and the live sitemap omits it.
- This branch adds that page, the journal link, the sitemap line, and the signup iframe on the letter.

Uploading this branch publishes the placeholder iframe and the letters index together.

## willowwhisperer.com (Netlify)

On this branch, `netlify.toml` publishes `src/` with an empty build command.

`main` still has the React config: build command `npm run build`, publish directory `dist`, and an SPA rewrite to `/index.html`. Netlify follows `main`, so willowwhisperer.com keeps serving the React app until this branch is merged.

## History

These files were imported on 6 December 2026 from production deployment `dpl_CXNFnXFSLwyiA65oEdRr8ZMSBvvH`. That import was checked file by file against Vercel's fingerprint.

Commits on 10 December 2026 added Letter No. 02, the eleven Academy guide samples, the Founder's Letters index, and the Substack placeholder. A later Vercel upload published the letter and the guide PDFs. It did not publish the letters index or the placeholder iframe. See the check above.

The React app remains on `main`. `release/academy-samples` is a separate branch and is not described here.
