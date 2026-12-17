import { readFile, writeFile } from 'node:fs/promises'

const index = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const title = 'Page not found — Willow'
const description = 'This path isn’t here. Return to Willow.'

// Keep Vite's generated script and stylesheet URLs, but replace the entire home head block.
const notFound = index.replace(
  /<!-- page metadata -->[\s\S]*?<!-- \/page metadata -->/,
  `<title>${title}</title>
    <meta name="robots" content="noindex" />
    <meta name="description" content="${description}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />`,
)

if (notFound === index) {
  throw new Error('Missing page metadata markers in dist/index.html')
}

await writeFile(new URL('../dist/404.html', import.meta.url), notFound)
