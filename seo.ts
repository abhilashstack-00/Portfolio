// SEO files, made from the same facts as the page (src/data/profile.ts), so they
// can never say something different from the site.
//
// At build time (npm run build) this adds to dist/:
//   robots.txt   - tells search engines they may read everything, and where the sitemap is
//   sitemap.xml  - the list of pages (just one here)
//   llms.txt     - a plain-text summary of me for AI tools, which read text far better than a React app
// and puts a JSON-LD "Person" block in index.html: structured facts (name, links, skills)
// that Google reads for its knowledge panels.
// While you run npm run dev, the same three files are served at /robots.txt etc. so you can check them.

import type { Plugin } from 'vite'
import { about, achievements, contact, experience, profile, projects, skills } from './src/data/profile.ts'

export function seoFiles(siteUrl: string): Plugin {
  if (!/^https:\/\/[^/]+$/.test(siteUrl)) {
    throw new Error(`VITE_SITE_URL in .env must look like https://example.com (no slash at the end). Got: "${siteUrl}"`)
  }

  const files: Record<string, { type: string; body: () => string }> = {
    'robots.txt': { type: 'text/plain', body: () => robots(siteUrl) },
    'sitemap.xml': { type: 'application/xml', body: () => sitemap(siteUrl) },
    'llms.txt': { type: 'text/plain', body: () => llms(siteUrl) },
  }

  return {
    name: 'seo-files',

    // npm run dev: answer requests for the three files.
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = files[(req.url ?? '').slice(1)]
        if (!file) return next()
        res.setHeader('Content-Type', `${file.type}; charset=utf-8`)
        res.end(file.body())
      })
    },

    // npm run build: write the three files into dist/.
    generateBundle() {
      for (const [fileName, file] of Object.entries(files)) {
        this.emitFile({ type: 'asset', fileName, source: file.body() })
      }
    },

    // Both: add the JSON-LD block to the <head> of index.html.
    transformIndexHtml() {
      return [
        {
          tag: 'script',
          attrs: { type: 'application/ld+json' },
          children: JSON.stringify(person(siteUrl)),
          injectTo: 'head',
        },
      ]
    },
  }
}

function robots(siteUrl: string) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`
}

function sitemap(siteUrl: string) {
  const today = new Date().toISOString().slice(0, 10)
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`
}

// schema.org Person: https://schema.org/Person
function person(siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    alternateName: profile.shortName,
    url: `${siteUrl}/`,
    image: `${siteUrl}/og.png`,
    email: `mailto:${profile.email}`,
    jobTitle: profile.role,
    description: profile.intro,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Hyderabad',
      addressRegion: 'Telangana',
      addressCountry: 'IN',
    },
    affiliation: {
      '@type': 'EducationalOrganization',
      name: 'Guru Nanak Institutions Technical Campus',
    },
    knowsAbout: skills.flatMap((s) => s.items),
    sameAs: [profile.links.github, profile.links.linkedin],
  }
}

// llms.txt format: https://llmstxt.org (a title, a one-line summary in a quote, then sections).
function llms(siteUrl: string) {
  const lines: string[] = []
  const add = (...l: string[]) => lines.push(...l)

  add(`# ${profile.name} (${profile.shortName})`, '', `> ${profile.intro} ${profile.status}.`, '')
  add(
    `- Website: ${siteUrl}/`,
    `- Email: ${profile.email}`,
    `- GitHub: ${profile.links.github}`,
    `- LinkedIn: ${profile.links.linkedin}`,
    `- Resume (PDF): ${siteUrl}${profile.links.resume}`,
    '',
  )

  add('## About', '', ...about.map((parts) => parts.join('')).flatMap((p) => [p, '']))

  add('## Experience', '')
  for (const e of experience) add(`- ${e.when}: ${e.title}, ${e.place}. ${e.text}`)
  add('')

  add('## Projects', '')
  for (const p of projects) {
    add(`### ${p.name}`, '', p.text, '')
    if (p.hardest) add(`Hardest problem: ${p.hardest}`, '')
    add(`Built with: ${p.tags.join(', ')}`, '', `- Live: ${p.live}`, `- Code: ${p.code}`, '')
  }

  add('## Skills', '')
  for (const s of skills) add(`- ${s.group}: ${s.items.join(', ')}`)
  add('')

  add('## Achievements', '')
  for (const a of achievements) add(`- ${a.title} (${a.when}): ${a.text}`)
  add('')

  add('## Contact', '', contact.text, '', `Email: ${profile.email}`, '')

  return lines.join('\n')
}
