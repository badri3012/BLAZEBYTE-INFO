import pages from './src/seo.json'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

// Build static entry documents for the SPA so crawlers see the correct canonical before JS.
function routeHeads() {
  return {
    name: 'route-heads',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return
      const template = readFileSync(join(dir, 'index.html'), 'utf8')
      for (const [path, [title, description]] of Object.entries(pages)) {
        const url = 'https://www.blazebyte.info' + path
        const safeTitle = title.replaceAll('&', '&amp;')
        const html = template
          .replace(/<title>.*?<\/title>/, '<title>' + safeTitle + '</title>')
          .replace(/(<link rel="canonical" href=")[^"]+"/, '$1' + url + '"')
          .replace(/(<meta (?:name|property)="(?:og:|twitter:)?(title|description|url)" content=")[^"]*"/g,
            (_, prefix, field) => prefix + ({ title: safeTitle, description, url })[field] + '"')
        writeFileSync(join(dir, path === '/' ? 'index.html' : path.slice(1) + '.html'), html)
      }
    }
  }
}
export default defineConfig({ plugins: [react(), routeHeads()] })
