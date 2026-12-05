import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * Search-engine files. Set SITE_URL (e.g. in .env.local or your host's env settings)
 * to your live domain and every build adds:
 *   - <link rel="canonical">, og:url, og:image (public/og-image.png) + the JSON-LD "url"
 *   - /sitemap.xml
 *   - /robots.txt pointing at the sitemap
 * Without SITE_URL only a plain robots.txt is emitted.
 */
const seoFiles = (rawUrl = '') => {
  const siteUrl = rawUrl.trim().replace(/\/+$/, '')
  return {
    name: 'seo-files',
    transformIndexHtml(html) {
      if (!siteUrl) return html
      return html
        .replace(
          '<!-- SEO:SITE_URL -->',
          [
            `<link rel="canonical" href="${siteUrl}/" />`,
            `<meta property="og:url" content="${siteUrl}/" />`,
            `<meta property="og:image" content="${siteUrl}/og-image.png" />`,
            '<meta property="og:image:width" content="1200" />',
            '<meta property="og:image:height" content="630" />',
            `<meta name="twitter:image" content="${siteUrl}/og-image.png" />`,
          ].join('\n  '),
        )
        .replace('"@type": "Person",', `"@type": "Person",\n      "url": "${siteUrl}/",`)
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n${siteUrl ? `\nSitemap: ${siteUrl}/sitemap.xml\n` : ''}`,
      })
      if (!siteUrl) return
      const today = new Date().toISOString().slice(0, 10)
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), ''), ...process.env }
  return {
    plugins: [react(), tailwindcss(), seoFiles(env.SITE_URL)],
  }
})
