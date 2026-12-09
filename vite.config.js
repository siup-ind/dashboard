import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { appConfig, siteDescription } from './src/config/app.js'

export default defineConfig(() => {
  const title = 'Ukir Pecah — Cinderamata & Percetakan'
  const siteUrl = appConfig.siteUrl.trim()
  const canonical = siteUrl ? new URL(`${siteUrl.replace(/\/$/, '')}/`) : null

  return {
    base: './',
    plugins: [react(), tailwind(), {
      name: 'ukir-pecah-metadata',
      transformIndexHtml() {
        const meta = [
          { tag: 'title', children: title },
          { tag: 'meta', attrs: { name: 'description', content: siteDescription } },
          ...Object.entries({ type: 'website', title, description: siteDescription, locale: 'id_ID', site_name: appConfig.businessName })
            .map(([key, content]) => ({ tag: 'meta', attrs: { property: `og:${key}`, content } })),
        ]
        if (canonical) meta.push(
          { tag: 'link', attrs: { rel: 'canonical', href: canonical.href } },
          { tag: 'meta', attrs: { property: 'og:url', content: canonical.href } },
          { tag: 'meta', attrs: { property: 'og:image', content: new URL('assets/hero.webp', canonical).href } },
          { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Plakat kaca, akrilik, dan medali di studio bernuansa navy' } },
        )
        return meta
      },
    }],
  }
})
