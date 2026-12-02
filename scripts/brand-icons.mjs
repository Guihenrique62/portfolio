/**
 * Gera os ícones da marca a partir de assets-src/brand/logo-gp.(png|jpg|webp).
 *
 * 1. Recorta os cantos brancos fora do quadrado arredondado (preenchimento a partir das
 *    bordas, então o branco das letras fica intacto) → PNG com alfa.
 * 2. Favicon: favicon.ico (16/32/48, PNG dentro do ICO), favicon-32.png, favicon-16.png.
 * 3. apple-touch-icon.png 180 px (sem transparência: o iOS arredonda sozinho).
 * 4. icon-192.png / icon-512.png para o manifesto.
 * 5. Versões para a página: public/brand/logo-gp-{96,160}.{avif,webp} e logo-gp-512.png (schema/OG).
 *
 * Uso: npm run brand
 */
import sharp from 'sharp'
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'

const source = ['png', 'jpg', 'jpeg', 'webp'].map((e) => `assets-src/brand/logo-gp.${e}`).find(existsSync)
if (!source) throw new Error('Salve a logo em assets-src/brand/logo-gp.png (ou .jpg/.webp)')

// 1 · Cantos transparentes
const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H } = info
const whitish = (p) => data[p * 3] > 200 && data[p * 3 + 1] > 200 && data[p * 3 + 2] > 200
const bg = new Uint8Array(W * H)
const stack = []
const seed = (x, y) => {
  const p = y * W + x
  if (!bg[p] && whitish(p)) {
    bg[p] = 1
    stack.push(p)
  }
}
for (let x = 0; x < W; x++) seed(x, 0), seed(x, H - 1)
for (let y = 0; y < H; y++) seed(0, y), seed(W - 1, y)
while (stack.length) {
  const p = stack.pop()
  const x = p % W
  const y = (p - x) / W
  if (x > 0) seed(x - 1, y)
  if (x < W - 1) seed(x + 1, y)
  if (y > 0) seed(x, y - 1)
  if (y < H - 1) seed(x, y + 1)
}
// Máscara suavizada (antisserrilhado) e cor "desmisturada" do branco na borda.
const mask = await sharp(Buffer.from(bg.map((b) => (b ? 0 : 255))), { raw: { width: W, height: H, channels: 1 } })
  .blur(1.2)
  .extractChannel(0)
  .raw()
  .toBuffer()
if (mask.length !== W * H) throw new Error(`máscara com tamanho inesperado: ${mask.length}`)
const rgba = Buffer.alloc(W * H * 4)
for (let p = 0; p < W * H; p++) {
  const a = mask[p] / 255
  for (let c = 0; c < 3; c++) {
    const v = data[p * 3 + c]
    rgba[p * 4 + c] = a > 0.02 && a < 0.98 ? Math.max(0, Math.min(255, Math.round((v - 255 * (1 - a)) / a))) : v
  }
  rgba[p * 4 + 3] = mask[p]
}
const alphaPng = await sharp(rgba, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer()
await writeFile('assets-src/brand/logo-gp-alpha.png', alphaPng)

const png = (size) =>
  sharp(alphaPng)
    .resize(size, size, { kernel: 'lanczos3' })
    // Em tamanhos pequenos, um pouco de nitidez mantém o GP legível.
    .sharpen(size <= 48 ? { sigma: 0.5 } : undefined)
    .png({ compressionLevel: 9 })
    .toBuffer()

// 2 · Favicon (ICO com PNGs dentro — aceito por todos os navegadores atuais)
const icoSizes = [16, 32, 48]
const pngs = await Promise.all(icoSizes.map(png))
const header = Buffer.alloc(6 + 16 * pngs.length)
header.writeUInt16LE(0, 0)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(pngs.length, 4)
let offset = header.length
pngs.forEach((b, i) => {
  const e = 6 + i * 16
  header.writeUInt8(icoSizes[i] % 256, e)
  header.writeUInt8(icoSizes[i] % 256, e + 1)
  header.writeUInt8(0, e + 2)
  header.writeUInt8(0, e + 3)
  header.writeUInt16LE(1, e + 4)
  header.writeUInt16LE(32, e + 6)
  header.writeUInt32LE(b.length, e + 8)
  header.writeUInt32LE(offset, e + 12)
  offset += b.length
})
await writeFile('public/favicon.ico', Buffer.concat([header, ...pngs]))
await writeFile('public/favicon-16.png', pngs[0])
await writeFile('public/favicon-32.png', pngs[1])

// 3 · Apple: fundo cheio na cor da borda do ícone (sem cantos transparentes)
await sharp(alphaPng).resize(180, 180, { kernel: 'lanczos3' }).flatten({ background: '#000f9e' }).png().toFile('public/apple-touch-icon.png')

// 4 · Manifesto
await writeFile('public/icon-192.png', await png(192))
await writeFile('public/icon-512.png', await png(512))

// 5 · Página
await mkdir('public/brand', { recursive: true })
for (const size of [96, 160]) {
  await sharp(alphaPng).resize(size, size, { kernel: 'lanczos3' }).avif({ quality: 70, chromaSubsampling: '4:4:4' }).toFile(`public/brand/logo-gp-${size}.avif`)
  await sharp(alphaPng).resize(size, size, { kernel: 'lanczos3' }).webp({ quality: 88, smartSubsample: true }).toFile(`public/brand/logo-gp-${size}.webp`)
}
await writeFile('public/brand/logo-gp-512.png', await png(512))
console.log('ícones gerados: favicon.ico (16/32/48), favicon-16/32.png, apple-touch-icon.png, icon-192/512.png, public/brand/*')
