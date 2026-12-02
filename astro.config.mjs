import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://guilherme-porto.dev.br',
  trailingSlash: 'never',
  devToolbar: { enabled: false },
  build: { format: 'directory', inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'pt', locales: { pt: 'pt-BR', en: 'en' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    server: { watch: { ignored: ['**/legacy-v1/**'] } },
  },
})
