// Copia o woff2 variável da Urbanist (subset latin) do @fontsource para
// public/fonts/ com nome estável, para preload e cache imutável na Vercel.
// Rodar após atualizar a fonte: `npm run fonts`.
import { copyFileSync, mkdirSync } from 'node:fs'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'public/fonts')
mkdirSync(out, { recursive: true })

const file = 'urbanist-latin-wght-normal.woff2'
copyFileSync(resolve(root, 'node_modules/@fontsource-variable/urbanist/files', file), resolve(out, file))
console.log(`public/fonts/${file}`)
