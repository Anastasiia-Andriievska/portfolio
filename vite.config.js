import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { arcana } from './src/data/arcana.js'
import { SITE } from './src/data/site.js'

// Для кожної карти окрема копія index.html зі своєю назвою й картинкою:
// соцмережі не запускають код сайту, тож прев'ю посилання /card/{slug} мають бути вже в HTML.
const cardPages = {
  name: 'card-pages',
  apply: 'build',
  closeBundle() {
    const html = readFileSync('dist/index.html', 'utf8')
    for (const { slug, name } of arcana) {
      const url = `${SITE}/card/${slug}`
      const title = `${name.en}: what does your card say?`
      const text = 'Draw a tarot card of the day or find your card by date of birth.'
      const head = `<title>${title}</title>
    <meta name="description" content="${text}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${text}" />
    <meta property="og:image" content="${SITE}/images/share/${slug}.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />`
      const page = html
        .replace(/<meta\s+(?:name="description"|property="og:|name="twitter:)[^>]*>\s*/g, '')
        .replace(/<title>[^<]*<\/title>/, () => head)
      mkdirSync(`dist/card/${slug}`, { recursive: true })
      writeFileSync(`dist/card/${slug}/index.html`, page)
    }
  },
}

export default defineConfig({
  plugins: [react(), cardPages],
})
