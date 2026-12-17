/**
 * Versões de alto contraste de uma variação de logo gerada sobre fundo escuro: preta no
 * branco e branca no preto, mais uma folha de comparação com a original e tamanhos pequenos.
 *
 * Como funciona: a forma é tudo que se afasta do fundo escuro. O alfa sai do canal mais forte
 * de cada pixel (o azul e o branco do texto acendem, o fundo #05070D fica em zero), então a
 * borda suavizada da imagem original é preservada.
 *
 * Uso: node scripts/logo-mono.mjs 03
 *   lê   assets-src/brand/redesign/03.(png|jpg|webp)
 *   grava 03-preto.png, 03-branco.png e 03-comparacao.png na mesma pasta
 */
import { existsSync } from 'node:fs'
import sharp from 'sharp'

const DIR = 'assets-src/brand/redesign'
const id = String(process.argv[2] ?? '').padStart(2, '0')
const src = ['png', 'jpg', 'jpeg', 'webp'].map((e) => `${DIR}/${id}.${e}`).find(existsSync)
if (!src) {
  console.error(`Não achei ${DIR}/${id}.png|jpg|webp`)
  process.exit(1)
}

const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width: W, height: H, channels: C } = info

// Alfa: 0 no fundo (canal máximo ≈ 15) e 1 na forma (azul ≈ 231, texto ≈ 250).
const LO = 22
const HI = 200
const alpha = Buffer.alloc(W * H)
for (let i = 0; i < W * H; i++) {
  const m = Math.max(data[i * C], data[i * C + 1], data[i * C + 2])
  alpha[i] = Math.round(Math.min(1, Math.max(0, (m - LO) / (HI - LO))) * 255)
}

/** Forma numa cor sólida sobre um fundo sólido. */
async function mono(fg, bg) {
  const rgb = Buffer.alloc(W * H * 3)
  for (let i = 0; i < W * H; i++) {
    const a = alpha[i] / 255
    for (let k = 0; k < 3; k++) rgb[i * 3 + k] = Math.round(fg[k] * a + bg[k] * (1 - a))
  }
  return sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer()
}

const preto = await mono([0, 0, 0], [255, 255, 255])
const branco = await mono([255, 255, 255], [0, 0, 0])
await sharp(preto).toFile(`${DIR}/${id}-preto.png`)
await sharp(branco).toFile(`${DIR}/${id}-branco.png`)

// Recorte só do símbolo (sem o nome embaixo), para testar em tamanhos de ícone.
// Faixa do símbolo: linhas com forma acima do primeiro vão vazio largo.
const rowHas = (y) => {
  for (let x = 0; x < W; x++) if (alpha[y * W + x] > 128) return true
  return false
}
let top = 0
while (top < H && !rowHas(top)) top++
let bottom = top
let gap = 0
for (let y = top; y < H; y++) {
  if (rowHas(y)) {
    bottom = y
    gap = 0
  } else if (++gap > H * 0.03) break
}
let left = W
let right = 0
for (let y = top; y <= bottom; y++)
  for (let x = 0; x < W; x++)
    if (alpha[y * W + x] > 128) {
      left = Math.min(left, x)
      right = Math.max(right, x)
    }
const side = Math.max(right - left, bottom - top) + 2
const crop = {
  left: Math.max(0, Math.round((left + right - side) / 2)),
  top: Math.max(0, Math.round((top + bottom - side) / 2)),
  width: Math.min(side, W),
  height: Math.min(side, H),
}

// Folha de comparação: original · preto · branco, e o símbolo em 64, 32 e 16 px.
const panel = 640
const pad = 24
const label = 44
const iconRow = 150
const sheetW = pad * 4 + panel * 3
const sheetH = pad * 3 + label + panel + iconRow
const panels = [
  { name: 'Original', buf: await sharp(src).png().toBuffer(), bg: '#05070D', fg: '#F5F7FA' },
  { name: 'Preto (alto contraste)', buf: preto, bg: '#FFFFFF', fg: '#000000' },
  { name: 'Branco (alto contraste)', buf: branco, bg: '#000000', fg: '#FFFFFF' },
]
const layers = []
for (const [i, p] of panels.entries()) {
  const x = pad + i * (panel + pad)
  layers.push({
    input: Buffer.from(
      `<svg xmlns="http://www.w3.org/2000/svg" width="${panel}" height="${label}"><text x="0" y="30" font-family="Segoe UI, Arial, sans-serif" font-size="24" font-weight="600" fill="#e6ebf5">${id} · ${p.name}</text></svg>`,
    ),
    left: x,
    top: pad,
  })
  layers.push({ input: await sharp(p.buf).resize(panel, panel).png().toBuffer(), left: x, top: pad + label })
  // faixa de ícones pequenos, no fundo da própria versão
  const sym = await sharp(p.buf).extract(crop).png().toBuffer()
  const rowY = pad * 2 + label + panel
  layers.push({
    input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${panel}" height="${iconRow}"><rect width="100%" height="100%" rx="16" fill="${p.bg}"/></svg>`),
    left: x,
    top: rowY,
  })
  let ix = x + 32
  for (const s of [64, 32, 16]) {
    layers.push({ input: await sharp(sym).resize(s, s).png().toBuffer(), left: ix, top: rowY + Math.round((iconRow - s) / 2) - 10 })
    layers.push({
      input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="24"><text x="0" y="16" font-family="Segoe UI, Arial, sans-serif" font-size="14" fill="${p.fg}" opacity="0.7">${s} px</text></svg>`),
      left: ix,
      top: rowY + iconRow - 34,
    })
    ix += s + 72
  }
}
await sharp({ create: { width: sheetW, height: sheetH, channels: 3, background: '#1a2238' } })
  .composite(layers)
  .png()
  .toFile(`${DIR}/${id}-comparacao.png`)

console.log(`✓ ${DIR}/${id}-preto.png, ${id}-branco.png e ${id}-comparacao.png (símbolo em x ${crop.left}, y ${crop.top}, ${crop.width} px)`)
