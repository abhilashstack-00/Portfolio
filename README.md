# Abhilash K: portfolio

My personal portfolio site. Built with React, Vite, TypeScript, Tailwind CSS and Motion.

```bash
npm install
npm run dev      # open http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the production build locally
npm run shots    # after changing a screenshot in assets-src/shots/
npm run images   # after changing scripts/og-card.html or scripts/icon.html (Windows, uses Edge)
```

## Where things are

- `src/data/profile.ts`: every fact on the page. Change text here.
- `public/Abhilash_K_Resume.pdf`: my resume, without my phone number.
- `src/index.css`: the day and night themes.
- `seo.ts`: makes `robots.txt`, `sitemap.xml`, `llms.txt` and the JSON-LD block from `profile.ts`.
- `.env`: the site's address (`VITE_SITE_URL`), used for link previews and the sitemap.

## Deploy (Vercel)

1. Push this folder to a GitHub repository.
2. On vercel.com: Add New → Project → import the repository. Vercel detects Vite; keep the defaults (build `npm run build`, output `dist`).
3. If the address Vercel gives you is not the one in `.env`, change `VITE_SITE_URL`, commit and push. Vercel rebuilds on every push.
4. Check `/robots.txt`, `/sitemap.xml` and `/llms.txt` on the live site, and paste the link into WhatsApp to see the preview card.

Layout ideas from [Brittany Chiang](https://brittanychiang.com/) and [Attiq R.](https://www.attiq.design/)
