/**
 * Gera sprites de nuvem (PNG com alfa) para o parallax em camadas da ponte escuro → claro.
 *
 * Fonte provisória e própria: cada nuvem é um campo de densidade (várias "bolhas" ao longo
 * de um perfil + ruído fractal nas bordas), sombreado com luz de cima. Saem em
 * assets-src/scenes/nuvens/nuvem-gerada-*.png e o `npm run optimize:images` as converte.
 *
 * Para trocar por nuvens geradas por IA (prompt 5 do DIRECTION.md): salve os PNGs em
 * assets-src/scenes/nuvens/ (PNG transparente ou nuvem branca sobre fundo preto)
 * e apague os nuvem-gerada-*.png.
 *
 * Uso: npm run clouds
 */
import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

await mkdir('assets-src/scenes/nuvens', { recursive: true })

// Gerador pseudoaleatório determinístico (o resultado é o mesmo a cada execução).
const rng = (seed) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0
  return seed / 4294967296
}

// Ruído de valor 2D com fbm.
const makeNoise = (rand) => {
  const size = 256
  const perm = new Uint8Array(size * 2)
  const vals = new Float32Array(size)
  for (let i = 0; i < size; i++) {
    perm[i] = i
    vals[i] = rand()
  }
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[perm[i], perm[j]] = [perm[j], perm[i]]
  }
  for (let i = 0; i < size; i++) perm[i + size] = perm[i]
  const lattice = (x, y) => vals[perm[(perm[x & 255] + y) & 511]]
  const fade = (t) => t * t * (3 - 2 * t)
  const noise = (x, y) => {
    const xi = Math.floor(x)
    const yi = Math.floor(y)
    const xf = fade(x - xi)
    const yf = fade(y - yi)
    const a = lattice(xi, yi)
    const b = lattice(xi + 1, yi)
    const c = lattice(xi, yi + 1)
    const d = lattice(xi + 1, yi + 1)
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf
  }
  return (x, y) => {
    let sum = 0
    let amp = 0.5
    let f = 1
    for (let o = 0; o < 5; o++) {
      sum += amp * noise(x * f, y * f)
      amp *= 0.5
      f *= 2.03
    }
    return sum // ~0..1
  }
}

const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/**
 * @param {string} name
 * @param {{ width: number, height: number, seed: number, puffs: number, tall: number }} o
 *   tall: 0..1, quanto o centro sobe (nuvem "volumosa" × "baixa e espalhada").
 */
async function cloud(name, { width: W, height: H, seed, puffs, tall }) {
  const rand = rng(seed)
  const fbm = makeNoise(rand)
  const base = H * 0.8 // linha da base
  const blobs = []
  // Bolhas grandes formam o corpo em domo; muitas pequenas desenham o contorno "couve-flor".
  for (let i = 0; i < puffs * 3; i++) {
    const t = rand()
    const dome = Math.sin(Math.PI * t) ** 1.3
    const r = H * (0.075 + 0.15 * dome * (0.5 + tall * 0.5)) * (0.7 + rand() * 0.6)
    const top = base - H * (0.12 + 0.5 * dome * (0.35 + tall * 0.65))
    const cx = W * (0.08 + 0.84 * t)
    // Mantém a bolha inteira dentro do quadro (o halo do metabola vai até ~1,4 r).
    const cy = Math.max(r * 1.5, top + (base - top) * rand() ** 1.6)
    if (r < H * 0.06) continue // evita pontinhos soltos
    blobs.push({ cx, cy, r })
  }

  // Campo de metabolas: soma suave, sem a borda de esfera do max().
  const field = (x, y) => {
    let sum = 0
    for (const b of blobs) {
      const dx = (x - b.cx) / b.r
      const dy = (y - b.cy) / b.r
      const q = dx * dx + dy * dy
      if (q < 9) sum += Math.exp(-q * 1.1)
    }
    // Base achatada e esfumada.
    return sum * smooth(base + H * 0.1, base - H * 0.08, y)
  }
  const ns = 4.5 / H // escala do ruído
  const warp = H * 0.05
  const density = (x, y) => {
    // Distorção de domínio: o contorno fica orgânico, sem círculos visíveis.
    const wx = x + (fbm(x * ns + 17, y * ns) - 0.5) * warp * 2
    const wy = y + (fbm(x * ns, y * ns + 31) - 0.5) * warp * 2
    const d = field(wx, wy) - 0.55
    const n = fbm(x * ns * 2.2, y * ns * 2.2) - 0.5
    // O ruído só mexe perto da borda; fora da nuvem não cria fiapos.
    return d + n * 0.35 * smooth(-0.45, 0.0, d)
  }

  const out = Buffer.alloc(W * H * 4)
  const k = Math.max(4, Math.round(H * 0.03)) // passo para estimar a luz de cima
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const d = density(x, y)
      const alpha = smooth(-0.02, 0.22, d)
      if (alpha <= 0) continue
      // Luz vem de cima: onde a densidade logo acima é menor, é superfície iluminada.
      const lit = smooth(-0.02, 0.3, d - density(x, y - k))
      const core = smooth(0.2, 1.2, d) // miolo um pouco mais sombreado
      const low = smooth(base - H * 0.3, base + H * 0.08, y) // base mais azulada
      const shade = Math.max(0, Math.min(1, 0.84 + 0.16 * lit - 0.05 * core - 0.16 * low))
      const o = (y * W + x) * 4
      // Branco puro no topo → azul-acinzentado claro nas sombras.
      out[o] = Math.round(255 - (1 - shade) * 330)
      out[o + 1] = Math.round(255 - (1 - shade) * 250)
      out[o + 2] = Math.round(255 - (1 - shade) * 120)
      out[o + 3] = Math.round(alpha * 255)
    }
  }
  // Remove ilhas soltas: mantém só os pedaços com pelo menos 4% da área do maior.
  {
    const seen = new Int32Array(W * H).fill(-1)
    const sizes = []
    const stack = []
    for (let p = 0; p < W * H; p++) {
      if (seen[p] !== -1 || out[p * 4 + 3] < 8) continue
      const id = sizes.length
      let n = 0
      seen[p] = id
      stack.push(p)
      while (stack.length) {
        const q = stack.pop()
        n++
        const x = q % W
        const y = (q - x) / W
        for (const r of [x > 0 ? q - 1 : -1, x < W - 1 ? q + 1 : -1, y > 0 ? q - W : -1, y < H - 1 ? q + W : -1]) {
          if (r < 0 || seen[r] !== -1 || out[r * 4 + 3] < 8) continue
          seen[r] = id
          stack.push(r)
        }
      }
      sizes.push(n)
    }
    const min = Math.max(...sizes) * 0.04
    for (let p = 0; p < W * H; p++) if (seen[p] >= 0 && sizes[seen[p]] < min) out[p * 4 + 3] = 0
    // Restos de alfa muito baixo fora de qualquer pedaço também somem.
    for (let p = 0; p < W * H; p++) if (seen[p] === -1) out[p * 4 + 3] = 0
  }
  const file = `assets-src/scenes/nuvens/${name}.png`
  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .blur(0.6)
    .trim({ threshold: 1 }) // corta a margem transparente
    .png()
    .toFile(file)
  console.log(file, `${W}×${H}`)
}

// Duas famílias, como numa cena real: nuvens baixas e espalhadas e nuvens volumosas.
await cloud('nuvem-gerada-1', { width: 1400, height: 560, seed: 11, puffs: 9, tall: 0.35 })
await cloud('nuvem-gerada-2', { width: 1400, height: 620, seed: 29, puffs: 7, tall: 1 })
await cloud('nuvem-gerada-3', { width: 1200, height: 460, seed: 47, puffs: 10, tall: 0.15 })
await cloud('nuvem-gerada-4', { width: 1300, height: 600, seed: 83, puffs: 8, tall: 0.75 })
