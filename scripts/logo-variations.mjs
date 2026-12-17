/**
 * Monta a grade das variações de logo (assets-src/brand/redesign/prompts.mjs) com o id e o
 * nome de cada uma embaixo, para comparar e pedir ajustes pelo número.
 *
 * As imagens são geradas à mão (Nano Banana 2.0) e salvas na pasta como NN.png, NN.jpg ou
 * NN.webp (01, 02, …). As que faltarem aparecem como célula vazia com o id.
 *
 * Uso: node scripts/logo-variations.mjs   → assets-src/brand/redesign/grade.png
 */
import { existsSync } from 'node:fs'
import sharp from 'sharp'
import { variations } from '../assets-src/brand/redesign/prompts.mjs'

const DIR = 'assets-src/brand/redesign'
const find = (id) =>
  ['png', 'jpg', 'jpeg', 'webp'].map((ext) => `${DIR}/${String(id).padStart(2, '0')}.${ext}`).find(existsSync)

const cell = 512
const gap = 16
const label = 56
const cols = 4
const rows = Math.ceil(variations.length / cols)
const W = cols * cell + (cols + 1) * gap
const H = rows * (cell + label) + (rows + 1) * gap

const layers = []
const missing = []
for (const [i, v] of variations.entries()) {
  const x = gap + (i % cols) * (cell + gap)
  const y = gap + Math.floor(i / cols) * (cell + label + gap)
  const src = find(v.id)
  if (src) layers.push({ input: await sharp(src).resize(cell, cell, { fit: 'cover' }).png().toBuffer(), left: x, top: y })
  else missing.push(v.id)
  const name = v.name.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${cell}" height="${label}">
    <rect width="100%" height="100%" fill="#0b1020"/>
    <rect x="12" y="10" width="64" height="36" rx="8" fill="#2563EB"/>
    <text x="44" y="35" font-family="Segoe UI, Arial, sans-serif" font-size="22" font-weight="700" fill="#fff" text-anchor="middle">${String(v.id).padStart(2, '0')}</text>
    <text x="92" y="35" font-family="Segoe UI, Arial, sans-serif" font-size="20" fill="#c9d3e6">${name}</text>
  </svg>`
  layers.push({ input: Buffer.from(svg), left: x, top: y + cell })
}

const out = `${DIR}/grade.png`
await sharp({ create: { width: W, height: H, channels: 3, background: '#1a2238' } }).composite(layers).png().toFile(out)
console.log(`✓ ${out} (${W}×${H})`)
if (missing.length) console.log(`Faltam as imagens: ${missing.map((n) => String(n).padStart(2, '0')).join(', ')}`)
