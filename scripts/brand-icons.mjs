/**
 * Gera tudo da marca a partir do símbolo vetorial assets-src/brand/logo-gp.svg.
 *
 * Site (public/):
 *   favicon.svg, favicon.ico (16/32/48), favicon-16/32.png  → símbolo azul, fundo transparente
 *   apple-touch-icon.png (180) e icon-192/512.png             → símbolo azul sobre o fundo do site
 *   brand/logo-gp-512.png                                     → schema.org (logo)
 *
 * Kit (assets-src/brand/logo-kit/<azul|branco|preto>/):
 *   simbolo.svg e simbolo-<tamanho>.png    símbolo sozinho, fundo transparente
 *   icone-<tamanho>.png                    símbolo num quadrado com fundo (foto de perfil, app)
 *   logo-completa-<largura>.png            símbolo + "GUILHERME PORTO" (Urbanist), fundo transparente
 *
 * A logo completa é fotografada com o Chrome (mesmo caminho do `npm run og`) para usar a fonte do site.
 *
 * Uso: npm run brand
 */
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const SOURCE = 'assets-src/brand/logo-gp.svg'
const KIT = 'assets-src/brand/logo-kit'
const SITE_BG = '#05070D'
const master = readFileSync(SOURCE, 'utf8')

const versions = {
  azul: { fill: '#2563EB', text: '#F5F7FA', tile: SITE_BG },
  branco: { fill: '#FFFFFF', text: '#FFFFFF', tile: '#2563EB' },
  preto: { fill: '#000000', text: '#000000', tile: '#FFFFFF' },
}

/** O mesmo SVG com outra cor de preenchimento e sem o comentário. */
const recolor = (fill) => master.replace(/fill="#[0-9A-Fa-f]{6}"/, `fill="${fill}"`).replace(/\s*<!--.*?-->/s, '')

/** Símbolo em PNG transparente. Rasteriza com folga e reduz, para bordas limpas em qualquer tamanho. */
const symbolPng = (svg, size) =>
  sharp(Buffer.from(svg), { density: Math.max(72, Math.ceil((72 * size * 4) / 413)) })
    .resize(size, size, { kernel: 'lanczos3' })
    .png({ compressionLevel: 9 })
    .toBuffer()

/** Símbolo centrado num quadrado de fundo sólido; `pad` é a margem em fração do lado. */
async function tilePng(svg, size, bg, pad = 0.2) {
  const inner = Math.round(size * (1 - 2 * pad))
  return sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: await symbolPng(svg, inner), gravity: 'centre' }])
    .flatten({ background: bg })
    .png({ compressionLevel: 9 })
    .toBuffer()
}

/** ICO com PNGs dentro (aceito por todos os navegadores atuais). */
function icoFrom(pngs, sizes) {
  const header = Buffer.alloc(6 + 16 * pngs.length)
  header.writeUInt16LE(0, 0)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(pngs.length, 4)
  let offset = header.length
  pngs.forEach((b, i) => {
    const e = 6 + i * 16
    header.writeUInt8(sizes[i] % 256, e)
    header.writeUInt8(sizes[i] % 256, e + 1)
    header.writeUInt16LE(1, e + 4)
    header.writeUInt16LE(32, e + 6)
    header.writeUInt32LE(b.length, e + 8)
    header.writeUInt32LE(offset, e + 12)
    offset += b.length
  })
  return Buffer.concat([header, ...pngs])
}

// ── Site ───────────────────────────────────────────────────────────────────────
const blue = recolor(versions.azul.fill)
const icoSizes = [16, 32, 48]
const icoPngs = await Promise.all(icoSizes.map((s) => symbolPng(blue, s)))
const ico = icoFrom(icoPngs, icoSizes)
await writeFile('public/favicon.svg', blue)
await writeFile('public/favicon.ico', ico)
await writeFile('public/favicon-16.png', icoPngs[0])
await writeFile('public/favicon-32.png', icoPngs[1])
await writeFile('public/apple-touch-icon.png', await tilePng(blue, 180, SITE_BG, 0.18))
await writeFile('public/icon-192.png', await tilePng(blue, 192, SITE_BG, 0.18))
await writeFile('public/icon-512.png', await tilePng(blue, 512, SITE_BG, 0.18))
await mkdir('public/brand', { recursive: true })
await writeFile('public/brand/logo-gp-512.png', await symbolPng(blue, 512))

// ── Kit ────────────────────────────────────────────────────────────────────────
const chrome =
  process.env.CHROME_PATH ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ].find(existsSync)
const font = pathToFileURL(resolve('public/fonts/urbanist-latin-wght-normal.woff2')).href

/** Logo completa (símbolo em cima, nome embaixo) em 2048 px de largura, fundo transparente. */
async function lockupMaster(v, dir) {
  const page = join(dir, 'lockup.html')
  const shot = join(dir, 'lockup.png')
  await writeFile(
    page,
    `<!doctype html><html><head><meta charset="utf-8"><style>
      @font-face { font-family: Urbanist; src: url('${font}') format('woff2'); font-weight: 100 900; }
      * { margin: 0; }
      html, body { width: 1100px; height: 1100px; background: transparent; }
      body { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 70px; }
      svg { width: 520px; height: 520px; }
      p { font: 600 92px/1 Urbanist, sans-serif; letter-spacing: 0.04em; color: ${v.text}; white-space: nowrap; }
    </style></head><body>${recolor(v.fill)}<p>GUILHERME PORTO</p></body></html>`,
  )
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=2',
      '--default-background-color=00000000',
      '--allow-file-access-from-files',
      '--window-size=1100,1100',
      '--virtual-time-budget=3000',
      `--screenshot=${shot}`,
      pathToFileURL(page).href,
    ],
    { stdio: 'ignore' },
  )
  const trimmed = await sharp(shot).trim({ threshold: 1 }).png().toBuffer()
  return sharp(trimmed).resize({ width: 2048, kernel: 'lanczos3' }).png().toBuffer()
}

const symbolSizes = [16, 32, 48, 64, 128, 180, 192, 256, 512, 1024, 2048]
const tileSizes = [180, 192, 512, 1024]
const lockupWidths = [256, 512, 1024, 2048]
const tmp = chrome ? await mkdtemp(join(tmpdir(), 'brand-')) : null
try {
  for (const [name, v] of Object.entries(versions)) {
    const dir = `${KIT}/${name}`
    await mkdir(dir, { recursive: true })
    const svg = recolor(v.fill)
    await writeFile(`${dir}/simbolo.svg`, svg)
    for (const s of symbolSizes) await writeFile(`${dir}/simbolo-${s}.png`, await symbolPng(svg, s))
    for (const s of tileSizes) await writeFile(`${dir}/icone-${s}.png`, await tilePng(svg, s, v.tile))
    if (tmp) {
      const lockup = await lockupMaster(v, tmp)
      for (const w of lockupWidths) {
        const png = await sharp(lockup).resize({ width: w, kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer()
        await writeFile(`${dir}/logo-completa-${w}.png`, png)
      }
    }
  }
} finally {
  if (tmp) await rm(tmp, { recursive: true, force: true })
}
await writeFile(`${KIT}/azul/favicon.ico`, ico)
if (!chrome) console.warn('Chrome não encontrado (defina CHROME_PATH): a logo completa não foi gerada.')
console.log(`marca gerada: public/ (favicons, ícones, brand/logo-gp-512.png) e ${KIT}/{azul,branco,preto}/`)
