/**
 * Gera as imagens de compartilhamento (Open Graph, 1200×630) em português e inglês:
 * public/og-image.jpg e public/og-image-en.jpg (JPEG: abaixo de 300 KB, limite da prévia do WhatsApp).
 *
 * Monta um HTML com o retrato do herói, a logo e a fonte do site e fotografa com o Chrome
 * em modo headless (mesma renderização do navegador, sem depender de fontes instaladas).
 *
 * Uso: npm run og   (precisa do Google Chrome instalado; caminho em CHROME_PATH se não for o padrão)
 */
import sharp from 'sharp'
import { execFileSync } from 'node:child_process'
import { existsSync, statSync } from 'node:fs'
import { mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const chrome =
  process.env.CHROME_PATH ??
  [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
  ].find(existsSync)
if (!chrome) throw new Error('Chrome não encontrado: defina CHROME_PATH')

const file = (p) => pathToFileURL(resolve(p)).href
const font = file('public/fonts/urbanist-latin-wght-normal.woff2')
const logo = file('public/brand/logo-gp-512.png')
const photo = file('assets-src/hero/retrato-16x9.jpg')

const variants = [
  { out: 'public/og-image.jpg', lang: 'pt-BR', role: ['Sites, sistemas', 'e automações'], tag: 'sob medida, do zero' },
  { out: 'public/og-image-en.jpg', lang: 'en', role: ['Websites, systems', 'and automations'], tag: 'custom-built, from scratch' },
]

const html = (v) => `<!doctype html>
<html lang="${v.lang}"><head><meta charset="utf-8">
<style>
  @font-face { font-family: Urbanist; src: url('${font}') format('woff2'); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; background: #05070d; }
  body { position: relative; font-family: Urbanist, sans-serif; color: #f5f7fa; }
  .photo { position: absolute; top: -30px; right: -250px; height: 700px; }
  .scrim { position: absolute; inset: 0;
    background: linear-gradient(90deg, #05070d 0%, #05070d 34%, rgb(5 7 13 / 0.82) 46%, rgb(5 7 13 / 0) 66%),
                linear-gradient(0deg, rgb(5 7 13 / 0.6) 0%, rgb(5 7 13 / 0) 30%); }
  .content { position: absolute; inset: 64px 0 60px 72px; display: flex; flex-direction: column; justify-content: space-between; width: 600px; }
  .brand { display: flex; align-items: center; gap: 18px; font-size: 22px; font-weight: 600; letter-spacing: 0.02em; }
  .brand img { width: 64px; height: 64px; }
  h1 { font-size: 72px; font-weight: 500; line-height: 0.98; letter-spacing: -0.02em; text-transform: uppercase; }
  h1 span { display: block; }
  h1 .hl { color: #3b9bff; }
  .tag { margin-top: 22px; font-size: 26px; font-weight: 400; color: rgb(245 247 250 / 0.72); }
  .foot { display: flex; align-items: center; gap: 16px; font-size: 20px; letter-spacing: 0.08em; text-transform: uppercase; color: rgb(245 247 250 / 0.6); }
  .foot i { width: 56px; height: 2px; background: linear-gradient(90deg, #2563eb, #3b9bff); box-shadow: 0 0 12px rgb(59 155 255 / 0.8); }
</style></head>
<body>
  <img class="photo" src="${photo}" alt="">
  <div class="scrim"></div>
  <div class="content">
    <div class="brand"><img src="${logo}" alt="">Guilherme Porto</div>
    <div>
      <h1><span>${v.role[0]}</span><span class="hl">${v.role[1]}</span></h1>
      <p class="tag">${v.tag}</p>
    </div>
    <div class="foot"><i></i>guilherme-porto.dev.br</div>
  </div>
</body></html>`

const dir = await mkdtemp(join(tmpdir(), 'og-'))
try {
  for (const v of variants) {
    const page = join(dir, 'og.html')
    const shot = join(dir, 'og.png')
    await writeFile(page, html(v))
    execFileSync(chrome, [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--allow-file-access-from-files',
      '--window-size=1200,630',
      '--virtual-time-budget=3000',
      `--screenshot=${shot}`,
      pathToFileURL(page).href,
    ], { stdio: 'ignore' })
    await sharp(shot).resize(1200, 630, { fit: 'cover', position: 'top' }).jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: '4:4:4' }).toFile(v.out)
    const { size } = statSync(v.out)
    console.log(`${v.out} — ${(size / 1024).toFixed(0)} KiB`)
  }
} finally {
  await rm(dir, { recursive: true, force: true })
}
