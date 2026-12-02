/**
 * Lê o manifesto gerado por `npm run optimize:images` (src/data/images.json) e monta
 * `srcset` com as larguras reais de cada arquivo.
 */
import manifest from '../data/images.json'

type Entry = { widths: number[]; width: number; height: number }
const all = manifest as Record<string, Entry>

export type Img = Entry & {
  /** `srcset` para `avif` ou `webp`. */
  srcset: (format: 'avif' | 'webp') => string
  /** Maior versão (fallback do `src`). */
  src: (format: 'avif' | 'webp') => string
  /** URL de uma largura específica (a mais próxima disponível, para cima). */
  at: (width: number, format: 'avif' | 'webp') => string
}

/** `key` é o caminho em public/ sem extensão, ex.: `hero/retrato`. */
export function img(key: string): Img | null {
  const e = all[key]
  if (!e) return null
  return {
    ...e,
    srcset: (f) => e.widths.map((w) => `/${key}-${w}.${f} ${w}w`).join(', '),
    src: (f) => `/${key}-${e.width}.${f}`,
    at: (width, f) => `/${key}-${e.widths.find((w) => w >= width) ?? e.width}.${f}`,
  }
}

/** Todas as entradas sob um prefixo, em ordem (ex.: `scenes/nuvens/`). */
export function imgsUnder(prefix: string): (Img & { key: string })[] {
  return Object.keys(all)
    .filter((k) => k.startsWith(prefix))
    .sort()
    .map((k) => ({ key: k, ...(img(k) as Img) }))
}
