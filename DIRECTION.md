# Direção de arte — Portfolio Guilherme Porto (v2)

## Tese visual
Um retrato no escuro, iluminado por uma luz azul que parece vir de uma tela: a pessoa por trás
dos sites, sistemas e automações. A página alterna capítulos escuros (impacto) e claros
(explicação), como a referência, e a luz azul é o fio que costura tudo.

## Skills escolhidas
- Régua: `build-awwwards-quality-sites` no herói e na cena de impacto; `emil-design-eng` no resto.
- Sistema visual: `dark-blue-contrasting-clean`.
- Motion: `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger` (só nas duas ilhas); `staggered-word-reveal`, `animation-on-scroll` (CSS/IO).
- Extras: `number-details` (faixa de números), `masked-reveal` (títulos), `no-ai-design-slop` como gate.

## Herói
- **Mensagem (PT):** "SITES, SISTEMAS E / AUTOMAÇÕES QUE TRABALHAM / PELO SEU NEGÓCIO"
  Apoio: "Do site que traz o cliente ao sistema que tira o trabalho manual da sua operação."
  Botões: **Solicitar orçamento ↗** (pílula branca) · **Projetos** (contorno).
- **Bloco inferior direito (PT):** "FEITO / SOB MEDIDA" + "Sem template e sem gambiarra. Cada projeto parte do seu processo e da sua marca, do zero."
- **EN:** "WEBSITES, SYSTEMS AND / AUTOMATIONS THAT WORK / FOR YOUR BUSINESS" · "BUILT / TO FIT".
- **Asset focal:** retrato gerado por IA (prompt abaixo), sangrando a seção inteira, rosto no centro, o título à esquerda sobre o fundo escuro.
- **Intro (≈1,4 s):** fundo em preto → retrato sobe de opacidade e escala 1.06 → 1 (0,9 s) · título linha a linha por máscara (stagger 0,08) · apoio e botões em fade + 12 px · bloco "FEITO SOB MEDIDA" por último. Nav já está presente.
- **Primeiro frame estático (sem JS / reduced motion):** tudo visível na posição final.

## Tipografia
Uma família: **Urbanist** (geométrica, já self-hosted na v1; ocupa o papel da sans geométrica da referência sem copiar a fonte dela).

| Papel | Fonte | Peso | Tamanho (clamp) | Entrelinha | Tracking |
|---|---|---|---|---|---|
| Display (caixa alta) | Urbanist | 500 | clamp(2.25rem, 5.2vw, 4.75rem) | 0.95 | -0.02em |
| H2 | Urbanist | 500 | clamp(1.75rem, 3.4vw, 3rem) | 1.05 | -0.015em |
| Corpo | Urbanist | 400 | 1rem–1.125rem | 1.55 | 0 |
| Label (pílula "PENSE NISSO") | Urbanist | 600 | 0.75rem | 1 | 0.08em, caixa alta |

## Cor
| Token | Valor | Uso |
|---|---|---|
| `--bg` | `#05070D` | capítulos escuros |
| `--bg-light` | `#F4F6FA` | capítulos claros |
| `--fg` | `#F5F7FA` | texto no escuro |
| `--fg-dark` | `#0B1020` | texto no claro |
| `--muted` | `#8B93A7` | apoio (≥ 4.5:1 no escuro — validar) |
| `--accent` | `#2563EB` | botões, destaques de palavra, linha do processo |
| `--glow` | `#3B9BFF` | luz/brilho nas cenas e no ícone do botão |

## Sequência de seções e narrativa de motion
| # | Seção | Objetivo | Motion | Mídia |
|---|---|---|---|---|
| 1 | Herói | Quem sou e o que faço, em 3 frentes | Intro GSAP (ilha 1) | Retrato IA |
| 2 | Pense nisso (claro) | "Processo manual custa caro e não aparece na planilha." + 2 colunas de texto + CTA | Reveal CSS | — |
| 3 | Cena de impacto (escuro) | "UM SISTEMA BEM FEITO / DEVOLVE HORAS / DO SEU MÊS" com 2 textos laterais e CTA | ScrollTrigger: objeto sobe e acende, textos entram nos cantos (ilha 2) | Cena IA 1 |
| 4 | Números | 45+ projetos · 5 anos · 3 frentes · 100% sob medida | Contagem no scroll (IO + rAF) | — |
| 5 | Transição escuro → claro | Ponte visual | Parallax leve CSS | Cena IA 2 |
| 6 | Serviços | Sites (com SEO) · Sistemas web · Automações e agentes de IA | Reveal em stagger | Ícones Solar |
| 7 | Projetos (claro) | Grade 2×2 + "Ver todos" → `/projetos`; selo Site/Sistema/Automação | Hover: imagem 1.03 | `public/projects/*` |
| 8 | Processo em 6 passos | Diagnóstico · Mapeamento · Desenvolvimento · Apresentação · Testes e ajustes · Entrega e suporte | Linha serpenteando desenhada no scroll (SVG `stroke-dashoffset` via CSS scroll-timeline com fallback IO) | — |
| 9 | Diferenciais (card escuro) | "Por que trabalhar comigo?" 3 colunas: Do zero · Pensado para o seu processo · Estratégia antes do código | Reveal | Cena IA 3 (dividida nas 3 colunas) |
| 10 | FAQ | Prazo, preço, manutenção, tecnologias, o que preciso ter | `<details>` nativo | — |
| 11 | CTA final + rodapé | Fechamento + links legais + dados do responsável | — | — |
| — | Botão flutuante | Logo "GP" + "Solicitar orçamento" fixo no canto inferior direito | Aparece após o herói | — |

## Decisões técnicas
- Scroll: **Lenis** (scroll suave com mouse/trackpad; toque segue nativo; desligado com reduced motion).
  Mudança pedida pelo Guilherme em 02/12/2026 ("parece meio estático, use parallax e animações").
- Three.js/WebGL: não.
- GSAP + ScrollTrigger + Lenis em todas as páginas: ≈ 55 KB gzip de JS (≤ 60 KB).

## Motion (revisão de 02/12/2026)
Sistema único em `src/scripts/motion.ts`, guiado por atributos:
| Onde | Efeito |
|---|---|
| Pré-loader (home, 1ª visita da sessão) | Linha de horizonte azul acende com o carregamento real (fonte + retrato), contador e nome; sai como cortina subindo e dispara a intro do herói. Teto de 3,2 s; failsafe em CSS aos 5 s |
| Herói | Intro com o retrato desfocando → nítido e o nav descendo; no scroll o retrato afunda e cresce, o texto sobe e some |
| Títulos (`data-split`) | Palavra a palavra por máscara, com leve rotação |
| "Pense nisso" (`data-scrub-words`) | Parágrafo escurece palavra a palavra com o scroll, sempre acima de 4,5:1 |
| Serviços, projetos, diferenciais, FAQ (`data-stagger`) | Entrada em sequência por lote |
| Capas de projeto (`data-img-reveal`) | Moldura abre por máscara, imagem desinfla e faz parallax dentro |
| Diferenciais | Fundo da cidade em parallax dentro de cada coluna |
| Ponte escuro → claro | Nuvens em 3 camadas (ver acima) |
| Botões | Magnéticos com mouse |
| Página | Barra azul de progresso de leitura no topo |
Com prefers-reduced-motion: sem pré-loader, sem Lenis, tudo na posição final.

## Procedência das imagens
| Asset | Fonte | Licença | Formato/tamanhos | Alt |
|---|---|---|---|---|
| Retrato do herói | IA a partir de foto do Guilherme (prompt 1); versão final recebida em 02/12/2026 em 2752×1536. O 4:5 do celular é recorte da altura inteira do mesmo arquivo (1229×1536, centrado no rosto) | própria | AVIF/WebP 960/1440/1920/2752 e 4:5 480/828/1229, sem ampliação, AVIF 74 com croma 4:4:4 | "Guilherme Porto, desenvolvedor, em retrato com luz azul" |
| Cena de impacto | IA (prompt 2), fonte 1376×768 | própria | AVIF/WebP 960/1440/1920 (ampliada; mesma observação do retrato) | "Ampulheta de vidro com areia azul luminosa sobre pedra escura" |
| Transição | IA (prompt 3), fonte 2752×1536 | própria | AVIF/WebP 1280/1920/2752 | decorativa (`alt=""`) |
| Diferenciais | IA (prompt 4), fonte 2752×1536 | própria | AVIF/WebP 1280/1920/2752 (carrega só perto da seção) | decorativa (`alt=""`) |
| Nuvens do parallax (sprites) | **Provisórias:** geradas por script próprio (`npm run clouds`, campo de densidade + ruído, sem imagem de terceiros), 02/12/2026. Trocar pelas do prompt 5 | própria | PNG com alfa → AVIF/WebP 360/720/~1100 | decorativa (`alt=""`) |
| Logo "GP" (redesign 17/12/2026) | IA (prompt 7, variação 03, Nano Banana 2.0) como referência; redesenhada em geometria no SVG `assets-src/brand/logo-gp.svg` | própria | símbolo SVG inline na página (azul; branco no botão flutuante), favicon.svg/ico 16/32/48, apple-touch 180, ícones 192/512, kit em `assets-src/brand/logo-kit/` | decorativa ao lado do nome |
| Imagem de compartilhamento (OG) | Montada por `npm run og` a partir do retrato do herói, da logo e da fonte Urbanist | própria | 1200×630 JPEG, PT e EN | "Guilherme Porto — sites, sistemas e automações sob medida" |
| Projetos | prints próprios anonimizados | próprios | já otimizados | nome do projeto + tipo |

Qualidade de codificação (02/12/2026): AVIF 74 com croma 4:4:4 e WebP 88 nas imagens de tela cheia
(retrato desktop, cenas); retrato mobile na mesma qualidade (LCP 2,4 s no 4G lento simulado do Lighthouse).
`srcset` sai do manifesto `src/data/images.json` com as larguras reais de cada arquivo.

> **Não usar:** `assets-src/scenes/cloud-soft.png` e `cloud-voluminous.png` são cópias idênticas (mesmo SHA-256) dos arquivos servidos por jorgewebpro.com, conferido em 02/12/2026. Não entram no build: a técnica (nuvens em camadas com velocidades diferentes) é a mesma, os arquivos não.

---

## Prompts de imagem

### 1 · Retrato do herói (com o seu rosto)

**Como usar:** numa ferramenta que aceite foto de referência do rosto (ChatGPT/GPT-Image, Gemini
"Nano Banana", Midjourney com `--oref`, Flux Kontext, Leonardo Character Reference). Envie 2–3
fotos suas nítidas, de frente, com luz uniforme e sem filtro. Gere em 16:9 (desktop) e depois
peça a mesma cena em 4:5 (mobile).

**O que muda em relação ao Jorge:** os óculos esportivos espelhados viram os **seus óculos de
grau** com um reflexo azul de interface nas lentes (a ideia de "quem está olhando para a tela");
a jaqueta puffer vira uma **jaqueta técnica preta com gola alta e zíper**; a luz vem de trás
e do lado esquerdo, como a de um monitor. Enquadramento, contraluz azul, fundo escuro e
rosto central ficam fiéis.

```
Use the attached photos as the identity reference. Keep my exact facial features,
skin tone, hairline, beard and face shape. Do not beautify, slim or change ethnicity.

Cinematic editorial portrait, 16:9 landscape, shot on an 85mm lens at f/2,
eye level, subject centered, head and upper chest in frame, top of the hair close
to the top edge, shoulders cut by the bottom edge.

Subject: a Brazilian software developer in his mid-twenties, serious and confident
expression, looking straight into the camera, mouth closed.
Wearing black rectangular prescription glasses; the lenses show a faint cool-blue
reflection of a code editor / dashboard interface, eyes still clearly visible
through the lenses.
Wearing a matte black technical jacket with a tall zipped collar covering the neck.

Lighting: dark scene, strong electric-blue rim light from behind and slightly
left (#2F7BFF), as if from a large screen; soft dim key light on the face from
the front-right, keeping skin natural; subtle blue light spill on the hair edges
and shoulders.
Background: deep navy to black gradient (#05070D to #0A1A3A) with a soft blue
glow behind the head, no objects, no text, no logos.
Mood: premium tech, nocturnal, focused. Fine film grain, high detail on skin and
fabric, no plastic skin, no HDR halo.

Composition: keep the left third of the frame darker and empty enough for a
white headline; keep the lower right corner dark for a small text block.
```

**Negativo (se a ferramenta aceitar):** `sunglasses, sport goggles, puffer jacket, smile,
tilted head, text, watermark, logo, extra fingers, distorted glasses, warped lenses, oversaturated`

**Versão mobile (4:5):** mesma instrução, troque a primeira linha de composição por
`4:5 portrait, subject centered, face in the upper half, lower 35% dark for text`.

### 2 · Cena de impacto ("devolve horas do seu mês")
```
Product-style still life, 16:9. A tall glass hourglass standing on a rough dark
volcanic rock pedestal, centered in the lower half of the frame. The sand inside is
glowing electric blue (#3B9BFF), falling in a thin luminous stream. Black background
fading to deep blue haze at the bottom, faint thin horizontal light line across the
middle. Strong top-down cool light on the glass, crisp reflections, subtle blue
particles in the air around it. Upper half of the frame empty and dark for a
centered headline. Photorealistic, studio lighting, no text, no logos.
```

### 3 · Transição escuro → claro
```
Ultra-wide 21:9 image, vertical gradient from DARK AT THE TOP to LIGHT AT THE BOTTOM.
Top 40%: deep near-black navy night sky (#05070D), almost flat at the very top edge,
with fine glowing blue particles drifting like data.
Middle: a soft electric-blue glow (#3B9BFF) on the horizon.
Bottom 45%: a dense sea of soft blue-white volumetric clouds seen from slightly
above, rising toward the viewer and fading into an almost flat pale color (#F4F6FA)
at the very bottom edge.
Calm, airy, cinematic, no objects, no text, no horizon line of land or water.
Important: dark top, light bottom; the top edge must blend into a dark section and
the bottom edge into a light section.
```

### 4 · Diferenciais (três colunas)
```
Ultra-wide 3:1 image designed to be split into three vertical panels. Night aerial
view of a modern city seen from very high above, at the bottom of the frame,
streets drawn as thin glowing blue light lines connecting like a circuit/network.
Upper two thirds pure black fading into deep navy. Cinematic, cold blue palette,
high detail, no text, no logos, no recognizable landmark.
```

### 5 · Nuvens soltas para o parallax (3 a 4 arquivos)
Gere **uma nuvem por imagem**. Se a ferramenta exportar PNG transparente (ChatGPT/GPT-Image
aceita "transparent background"), use. Se não, peça fundo **preto puro**: o pipeline tira o
fundo pela luminância. Salve em `assets-src/scenes/nuvens/` (qualquer nome `.png`), apague os
`nuvem-gerada-*.png` e rode `npm run optimize:images`.

```
A single isolated fluffy cumulus cloud, seen from the side at eye level, centered,
with generous empty margin on all sides. Soft volumetric shape with rounded billowing
tops and a flatter, slightly blue-gray base. Lit from above by cool daylight: bright
pure white tops, gentle pale-blue shadows (#B9CBE6) underneath. Realistic but clean,
soft edges, no wisps cut by the frame.
Background: fully transparent (PNG with alpha). If transparency is not supported,
pure flat black background (#000000) with no glow, no stars, no gradient.
No sky, no ground, no sun, no other clouds, no text. 2048 px wide.
```
Variações (troque a primeira linha): `a long low flat cloud, 3:1` · `a tall voluminous
cloud, 4:3` · `a small round puff, 2:1`.

### 6 · Logo (ícone "GP", 1:1) — substituída pelo prompt 7 em 17/12/2026
**Referência de estilo (alto nível, sem copiar):** ícone de app em quadrado arredondado, fundo
azul royal profundo com faixas de luz sedosas, monograma branco angular em que a primeira letra
é maior que a segunda. Letras, encaixe e composição do GP são próprios. Revisado em 02/12/2026
a pedido do Guilherme (não gostou do fundo branco).

**Desenho do GP:** o **G é a letra grande** (altura toda do monograma); o **P é menor**
(≈ 60% da altura), encaixado na abertura do G, com a haste do P descendo até a base do G.
Cortes retos a 45° nas pontas, sem curvas: o G é um "C" quadrado com a barra entrando.

```
App icon logo, 1:1 square. A rounded square tile (squircle, soft corner radius about
22%) fills the whole frame edge to edge.
Tile background: deep royal electric blue, rich and saturated, from dark ultramarine
(#0B1C6B) in the corners to vivid cobalt (#1D3FD1) and electric blue (#2563EB), with
two or three silky diagonal light streaks sweeping from the lower left to the upper
right, like light reflecting on folded satin or curved glass, bright cyan-white
(#9CCBFF) at their brightest. A thin glossy highlight along the top edge of the tile,
as if it were polished glass.
Centered on the tile: a bold white monogram of the letters "G" and "P", occupying
about 55% of the tile width, with comfortable padding.
Letter design: geometric, angular, made only of straight strokes with 45-degree cut
ends (no round curves), slightly italic, forward slant of about 10 degrees.
The "G" is the dominant letter: it is TALL and spans the full height of the monogram,
built like a squared C with a short horizontal bar entering from the right.
The "P" is SMALLER, about 60% of the G's height, tucked into the right side of the G,
its bowl sitting at the G's bar and its stem dropping down to the G's baseline, so the
two letters lock together as one compact mark.
Thick, even strokes; solid pure white (#FFFFFF) with a very subtle cool-blue inner
shade on the lower facets. Crisp, clean, vector-like edges.
Readable at 16x16 pixels. No other letters, no words, no tagline, no outer border,
no mockup, no drop shadow outside the tile, no background outside the tile.
```

**Negativo (se a ferramenta aceitar):** `J, S, extra letters, words, tagline, round letters,
thin lines, white background, outer frame, phone mockup, hand, perspective, 3D extrusion,
watermark, blurry edges, noisy texture`

**Versões que valem gerar na mesma conversa (mantendo o desenho):**
- Só o monograma (para o menu e o rodapé do site): `same GP monogram only, solid white, on a
  fully transparent background, no tile` (ou fundo `#05070D`, que eu recorto).
- Favicon chapado: `same icon, but flat: solid #2563EB tile without light streaks, white
  monogram` — os brilhos viram borrão em 16 px.

**Opcional — cena "na mão" (para uma seção como a de objetivo):**
```
Product photo, 1:1. A hand seen from the side holds the same GP app-icon tile between
thumb and index finger, as if it were a small thick piece of glowing acrylic glass
(about 3 cm, rounded square, beveled glossy edges). The tile emits a soft electric-blue
glow (#3B9BFF) that lights the fingertips with blue rim light. Background: clean light
gray (#E9ECF2) studio seamless, soft shadows. Shallow depth of field, sharp focus on
the tile, realistic skin, no rings, no text besides the GP mark.
```

**Depois de gerar:** salve em `assets-src/brand/` (`logo-gp.png` = ícone, `logo-gp-mono.png` =
só o monograma, `logo-gp-flat.png` = favicon chapado) e me avise. Eu vetorizo o monograma
em SVG, gero `favicon.svg`, `favicon.ico` 32 px e `apple-touch-icon` 180 px, e coloco a marca no
menu, no botão flutuante (no lugar do "GP" em texto) e no rodapé.

### 7 · Logo (redesign de 17/12/2026, variação 03 escolhida)
Oito direções geradas à mão no Nano Banana 2.0; prompts completos e ids em
`assets-src/brand/redesign/prompts.mjs`. O Guilherme escolheu a **03 · P no espaço negativo do G**.
A imagem gerada (`assets-src/brand/redesign/03.jpg`) serviu de referência: o símbolo foi
redesenhado em geometria exata (disco, anel, haste e barra, todos múltiplos de um módulo de 61
unidades) em `assets-src/brand/logo-gp.svg`, que é a fonte de tudo (`npm run brand`).

```
Logo design for "Guilherme Porto", an independent Brazilian developer who builds custom websites, web systems and AI automations for small businesses. Square 1:1 image. Brand palette: near-black navy #05070D, electric blue #2563EB, glowing blue #3B9BFF, off-white #F5F7FA. Show ONE logo only, perfectly centered on a flat solid #05070D background with generous empty margin on all sides. Clean flat vector logo: crisp edges, no 3D render, no mockup, no paper, no device, no background texture, no watermark. Spell every letter exactly as written and add no other text.

Design: a bold geometric capital "G" in solid electric blue #2563EB whose inner negative space forms a lowercase "p". A clever negative-space logo using only the blue and the dark background, clearly readable as both G and p.
```

**Versões:** azul `#2563EB` (padrão, fundo escuro), branca (sobre azul ou foto) e preta (fundo
claro, impressão). A logo completa leva "GUILHERME PORTO" em Urbanist 600, caixa alta.
