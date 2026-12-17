/**
 * 8 direções para o redesign da logo de Guilherme Porto (guilherme-porto.dev.br), para gerar
 * manualmente no Nano Banana 2.0 (Gemini), uma imagem por prompt, em 1:1.
 * Cada id é estável: é por ele que o Guilherme pede ajustes ("quero a 05 com…").
 *
 * Fluxo: salve cada imagem gerada como NN.png (ou .jpg/.webp) nesta pasta e rode
 * `node scripts/logo-variations.mjs` para montar a grade com os ids.
 *
 * Contexto da marca, tirado do repo (BRIEF.md, DIRECTION.md, tokens.css):
 * - Quem: Guilherme Porto, desenvolvedor autônomo no Brasil; faz sites, sistemas web e
 *   automações com agentes de IA, sob medida, para pequenas e médias empresas.
 * - Tese visual do site: um retrato no escuro iluminado por uma luz azul de tela.
 * - Cores: fundo #05070D (preto-azulado), azul #2563EB, brilho #3B9BFF, branco #F5F7FA.
 * - Tipografia do site: Urbanist (sans geométrica).
 * - Logo atual: monograma "Gp" branco, itálico e pesado, num quadrado arredondado com
 *   gradiente azul metálico (app icon).
 */

export const base = `Logo design for "Guilherme Porto", an independent Brazilian developer who builds custom websites, web systems and AI automations for small businesses. Square 1:1 image. Brand palette: near-black navy #05070D, electric blue #2563EB, glowing blue #3B9BFF, off-white #F5F7FA. Show ONE logo only, perfectly centered on a flat solid #05070D background with generous empty margin on all sides. Clean flat vector logo: crisp edges, no 3D render, no mockup, no paper, no device, no background texture, no watermark. Spell every letter exactly as written and add no other text.`

export const variations = [
  { id: 1, name: 'Monograma de linha contínua', detail: `Design: a monogram of the letters "G" and "P" drawn as ONE continuous geometric line of even stroke weight with rounded caps, the G flowing into the P. Off-white line with one short segment in glowing blue #3B9BFF. Minimal and modern, still readable at 16 px.` },
  { id: 2, name: 'G e P com haste compartilhada', detail: `Design: a ligature monogram "GP" where the capital G and the capital P share one vertical stem. Heavy geometric sans-serif letterforms in solid electric blue #2563EB, flat, no gradient. Tight and balanced, like a premium tech brand mark.` },
  { id: 3, name: 'P no espaço negativo do G', detail: `Design: a bold geometric capital "G" in solid electric blue #2563EB whose inner negative space forms a lowercase "p". A clever negative-space logo using only the blue and the dark background, clearly readable as both G and p.` },
  { id: 4, name: 'Código: <gp/>', detail: `Design: the lowercase letters "gp" inside code angle brackets, written exactly as "<gp/>". Geometric, monospace-inspired letterforms. The brackets and the slash in glowing blue #3B9BFF, the letters "gp" in off-white #F5F7FA. Balanced spacing.` },
  { id: 5, name: 'Linha de horizonte de luz', detail: `Design: the monogram "GP" in a light-weight geometric sans-serif, off-white #F5F7FA, crossed at the baseline by one thin horizontal line of electric blue light with a soft glow (#3B9BFF), like the horizon line of a screen at night. Elegant, minimal, cinematic.` },
  { id: 6, name: 'Matriz de LED', detail: `Design: the letters "GP" built from round dots on a 5x7 dot-matrix grid, like an LED display panel. Lit dots in glowing blue #3B9BFF with a faint glow; unlit dots of the grid barely visible in dark blue. Precise, perfectly aligned grid.` },
  { id: 7, name: 'Wordmark minúsculo com ponto', detail: `Design: the wordmark "guilherme porto" in lowercase on one line, clean geometric sans-serif similar to Urbanist, medium weight, off-white #F5F7FA. The dot of the letter "i" is replaced by a small solid square in glowing blue #3B9BFF. Tight, modern kerning.` },
  { id: 8, name: 'Evolução do ícone atual', detail: `Design: a modern app icon — a rounded square (squircle) filled with a smooth flat gradient from electric blue #2563EB to glowing blue #3B9BFF, containing a bold italic monogram "Gp" (capital G, lowercase p) in solid white with clean angular cuts on the letter ends. Refined and flat: no glossy streaks, no metallic reflections.` },
].map((v) => ({ ...v, prompt: `${base}\n\n${v.detail}` }))
