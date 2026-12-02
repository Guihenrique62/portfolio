/**
 * Gera AVIF/WebP a partir de assets-src/ (lista em scripts/images.config.mjs) e grava o
 * manifesto src/data/images.json com as larguras e dimensões REAIS de cada imagem, que os
 * componentes usam para montar `srcset` (src/lib/img.ts). Assim o descritor `w` nunca
 * mente quando a fonte é menor que a largura pedida.
 *
 * Nitidez: AVIF com croma 4:4:4 (sem borrar a cor nas bordas) e qualidade alta; redução
 * com Lanczos. Com `upscale: true`, amplia até a largura pedida (Lanczos + nitidez leve):
 * melhor que deixar o navegador esticar, mas não cria detalhe — o ideal é a fonte já ter
 * a largura final.
 */
import sharp from 'sharp'
import { mkdir, readdir, stat, unlink, writeFile } from 'node:fs/promises'
import { basename, dirname, join } from 'node:path'
import { images } from './images.config.mjs'

const defaultQuality = { avif: 68, webp: 84 }
const manifest = {}
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Objeto claro sobre fundo preto → RGBA: alfa pela luminância e cor "despremultiplicada". */
async function keyByLuma(source) {
  const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const out = Buffer.alloc(info.width * info.height * 4)
  for (let p = 0, o = 0; p < data.length; p += 3, o += 4) {
    const [r, g, b] = [data[p], data[p + 1], data[p + 2]]
    const a = Math.min(1, Math.max(0, (0.2126 * r + 0.7152 * g + 0.0722 * b - 10) / 225))
    out[o] = a ? Math.min(255, r / a) : 0
    out[o + 1] = a ? Math.min(255, g / a) : 0
    out[o + 2] = a ? Math.min(255, b / a) : 0
    out[o + 3] = Math.round(a * 255)
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
}

for (const { source: file, out, widths, square = false, upscale = false, lumaKey = false, quality = {} } of images) {
  const dir = dirname(out)
  const base = basename(out)
  await mkdir(dir, { recursive: true })
  const q = { ...defaultQuality, ...quality }
  const meta0 = await sharp(file).metadata()
  const source = lumaKey && !meta0.hasAlpha ? await keyByLuma(file) : file
  const { width: srcW, height: srcH } = meta0

  // Larguras finais: sem ampliar (a não ser com `upscale`) e sem repetir.
  const finals = [...new Set(widths.map((w) => (upscale ? w : Math.min(w, srcW))))].sort((a, b) => a - b)
  const largest = finals.at(-1)

  // Apaga saídas antigas desta imagem que saíram do conjunto (ex.: um -1600 que era 1376).
  const keep = new Set(finals.flatMap((w) => [`${base}-${w}.avif`, `${base}-${w}.webp`]))
  // Também apaga a cópia sem sufixo que versões antigas geravam (o `src` agora usa a maior largura).
  const stale = new RegExp(`^${escape(base)}(-\\d+)?\\.(avif|webp)$`)
  for (const f of await readdir(dir)) if (stale.test(f) && !keep.has(f)) await unlink(join(dir, f))

  for (const width of finals) {
    for (const format of ['avif', 'webp']) {
      {
        const file = `${out}-${width}.${format}`
        let img = sharp(source).resize(width, square ? width : null, { withoutEnlargement: !upscale, kernel: 'lanczos3' })
        if (width > srcW) img = img.sharpen({ sigma: 0.6 })
        img =
          format === 'avif'
            ? img.avif({ quality: q.avif, chromaSubsampling: '4:4:4', effort: 6 })
            : img.webp({ quality: q.webp, smartSubsample: true, effort: 5 })
        await img.toFile(file)
        const { size } = await stat(file)
        console.log(`${file} — ${(size / 1024).toFixed(1)} KiB`)
      }
    }
  }

  manifest[out.replace(/^public\//, '')] = {
    widths: finals,
    width: largest,
    height: square ? largest : Math.round((largest * srcH) / srcW),
  }
}

await writeFile('src/data/images.json', JSON.stringify(manifest, null, 2) + '\n')
console.log(`manifesto: src/data/images.json (${Object.keys(manifest).length} imagens)`)
