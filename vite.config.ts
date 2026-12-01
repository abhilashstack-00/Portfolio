import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { seoFiles } from './seo.ts'

// Vite builds and serves the site. Three plugins:
// react() understands JSX, tailwindcss() turns class names like "text-ink" into CSS,
// seoFiles() makes robots.txt, sitemap.xml, llms.txt and the JSON-LD block (see seo.ts).
// VITE_SITE_URL comes from the .env file.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.VITE_SITE_URL)],
  }
})
