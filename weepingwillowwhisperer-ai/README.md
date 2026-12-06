# weepingwillowwhisperer.ai

This is the source of the live site at https://weepingwillowwhisperer.ai.
It is a plain static site: HTML, CSS, one small script, images and PDFs.
There is nothing to install and nothing to build.

## What is where

- `src/index.html` is the home page. `src/style.css` holds the layout and `src/tokens.css` holds the brand colours and fonts.
- `src/app.js` is the one small script (the theme switch).
- `src/journal/` holds the journal and its essays.
- `src/samples/` holds the free 2-page sample PDFs, one folder per pillar.
- `src/assets/` holds the logos and the Whisper posters.
- `src/404.html`, `src/robots.txt`, `src/sitemap.xml` and the icons sit at the top of `src/`.

This folder is separate from the React site at the top of the repository, which Netlify publishes to willowwhisperer.com.

Everything inside `src/` is served as-is at the root of the site, so `src/journal/index.html` is `/journal/`.

## How it deploys

The site lives on Vercel, in the project `willow-landing` (team `weepingwillow`).
It is **not** connected to this GitHub repository: pushing here does not change the live site.
It goes live by uploading this folder with the Vercel command line tool, from **this folder** (`weepingwillowwhisperer-ai/`), not the repository root:

```
vercel          # makes a preview link to check first
vercel --prod   # publishes to weepingwillowwhisperer.ai
```

`vercel.json` tells Vercel to skip any build step and serve the `src/` folder.
That matches the project's current settings, so it changes nothing about how the site behaves.

## History

These files were imported on 6 December 2026 from the live production deployment
(`dpl_CXNFnXFSLwyiA65oEdRr8ZMSBvvH`). Each of the 37 files was checked against
Vercel's own fingerprint for it, so they are byte-for-byte what is live.
