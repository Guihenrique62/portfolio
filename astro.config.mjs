import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'
import { routes, siteUrl } from './src/data/site.ts'

// Pares PT ↔ EN no sitemap a partir da tabela de rotas (os caminhos traduzidos não batem
// por prefixo, então o modo i18n do @astrojs/sitemap não os encontra).
const abs = (path) => siteUrl + (path === '/' ? '' : path)
const pairOf = (url) => {
  const path = new URL(url).pathname.replace(/\/$/, '') || '/'
  return Object.values(routes).find((r) => r.pt === path || r.en === path)
}

export default defineConfig({
  site: siteUrl,
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      serialize(item) {
        const r = pairOf(item.url)
        if (r)
          item.links = [
            { lang: 'pt-BR', url: abs(r.pt) },
            { lang: 'en', url: abs(r.en) },
            { lang: 'x-default', url: abs(r.pt) },
          ]
        return item
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: { watch: { ignored: ['**/legacy-v1/**'] } },
  },
})
