/**
 * Lista declarativa de imagens otimizadas pelo scripts/optimize-images.mjs.
 *
 * - `source`: arquivo original (assets-src/ ou public/).
 * - `out`: caminho base de saída sem extensão; cada largura vira
 *   `<out>-<w>.avif` e `<out>-<w>.webp` (o `src` de fallback usa a maior largura).
 * - `widths`: larguras desejadas em px. Sem `upscale`, as maiores que a fonte viram a
 *   largura da própria fonte (o manifesto registra a largura real).
 * - `upscale`: amplia até a largura pedida (Lanczos + nitidez leve). Use só enquanto a
 *   fonte for menor que o necessário.
 * - `square`: força recorte quadrado (foto de perfil).
 * - `lumaKey`: se a fonte não tiver canal alfa, gera o alfa pela luminância (objeto claro
 *   sobre fundo preto, ex.: nuvem gerada por IA).
 * - `quality`: sobrescreve a qualidade padrão (avif 68 / webp 84).
 */
import { existsSync, readdirSync } from 'node:fs'
import { basename, extname } from 'node:path'

/** Usa o arquivo final se existir (qualquer extensão da lista); senão, o provisório. */
const pick = (base, fallback) =>
  ['.jpg', '.jpeg', '.png', '.webp'].map((ext) => base + ext).find(existsSync) ?? fallback

// Imagens grandes de tela cheia: qualidade alta para não perder nitidez nem criar faixas
// nos degradês escuros.
const sharpQ = { avif: 74, webp: 88 }

// Cenas geradas por IA: entram no build só quando o arquivo existe em assets-src/scenes/.
const scenes = [
  { name: 'ampulheta', widths: [960, 1440, 1920], upscale: true }, // cena de impacto (fonte 1376 px)
  { name: 'transicao', widths: [1280, 1920, 2752] }, // ponte escuro → claro
  { name: 'cidade', widths: [1920, 2752] }, // fundo das colunas de diferenciais (300% de largura)
]
  .map(({ name, ...rest }) => ({ source: pick(`assets-src/scenes/${name}`, null), out: `public/scenes/${name}`, quality: sharpQ, ...rest }))
  .filter((s) => s.source)

// Sprites de nuvem do parallax em camadas: todo PNG com alfa em assets-src/scenes/nuvens/.
const cloudDir = 'assets-src/scenes/nuvens'
const clouds = existsSync(cloudDir)
  ? readdirSync(cloudDir)
      .filter((f) => ['.png', '.webp'].includes(extname(f).toLowerCase()))
      .sort()
      .map((f) => ({
        source: `${cloudDir}/${f}`,
        out: `public/scenes/nuvens/${basename(f, extname(f))}`,
        widths: [360, 720, 1400],
        lumaKey: true, // nuvem branca sobre fundo preto, sem alfa: o alfa sai da luminância
        quality: { avif: 70, webp: 86 },
      }))
  : []

export const images = [
  // Retrato do herói: assets-src/hero/retrato-16x9.* e retrato-4x5.*; sem eles, usa o provisório.
  // Desktop 16:9 sangrando a viewport, até a resolução nativa (2752 px, para telas 2×);
  // mobile 4:5 recortado do mesmo arquivo na altura inteira (1229×1536, ~3× de 390 px).
  // Sem ampliação: as fontes já têm a largura final.
  { source: pick('assets-src/hero/retrato-16x9', 'assets-src/hero/retrato-provisorio-16x9.jpg'), out: 'public/hero/retrato', widths: [960, 1440, 1920, 2752], quality: sharpQ },
  { source: pick('assets-src/hero/retrato-4x5', 'assets-src/hero/retrato-provisorio-4x5.jpg'), out: 'public/hero/retrato-mobile', widths: [480, 828, 1229], quality: sharpQ },
  ...scenes,
  ...clouds,
  // Capas dos projetos — 633×371 no layout (2× = 1266).
  { source: 'assets-src/projects/arquivo-de-livros.png', out: 'public/projects/arquivo-de-livros', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/webmotors.png', out: 'public/projects/webmotors', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/marcena.png', out: 'public/projects/marcena', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/clima-lar.png', out: 'public/projects/clima-lar', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/spider-man.png', out: 'public/projects/spider-man', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/lumina-detail.png', out: 'public/projects/lumina-detail', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/tidewell.png', out: 'public/projects/tidewell', widths: [480, 640, 960, 1266] },
  { source: 'assets-src/projects/pele-o-rei.webp', out: 'public/projects/pele-o-rei', widths: [480, 640, 960, 1266] },
  {
    source: 'assets-src/projects/cozinha-bussmeyer.png',
    out: 'public/projects/cozinha-bussmeyer',
    widths: [480, 640, 960, 1266],
  },
  // Miniaturas redondas da seção "Pense nisso" (40px, 2×).
  { source: 'assets-src/projects/clima-lar.png', out: 'public/projects/thumb/clima-lar', widths: [80], square: true },
  { source: 'assets-src/projects/cozinha-bussmeyer.png', out: 'public/projects/thumb/cozinha-bussmeyer', widths: [80], square: true },
  { source: 'assets-src/projects/marcena.png', out: 'public/projects/thumb/marcena', widths: [80], square: true },
  { source: 'assets-src/projects/lumina-detail.png', out: 'public/projects/thumb/lumina-detail', widths: [80], square: true },
]
