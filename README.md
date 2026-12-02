# Portfólio — Guilherme Porto (v2)

Portfólio de **Guilherme Porto**: sites, sistemas web e automações sob medida. Landing escura com
capítulos claros, retrato em contraluz azul no herói e motion híbrido (GSAP só no herói e na cena
de impacto). Direção e decisões em [`BRIEF.md`](./BRIEF.md) e [`DIRECTION.md`](./DIRECTION.md).

**Produção:** [guilherme-porto.dev.br](https://guilherme-porto.dev.br/) · **EN:** `/en`

## Stack

- [Astro 7](https://astro.build/) (HTML estático, scripts por componente) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`; tokens em `src/styles/tokens.css`
- [GSAP](https://gsap.com/) + ScrollTrigger e [Lenis](https://lenis.darkroom.engineering/) (≈ 55 KB gzip no total); motion em `src/scripts/motion.ts`
- Urbanist variável self-hosted (`public/fonts/`), ícones Solar via Iconify resolvidos no build
- `@astrojs/sitemap`, Vercel Analytics (sem cookies)

## Rodando

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # astro check + build em dist/
npm run preview    # serve o build
```

| Script | O que faz |
|---|---|
| `npm run optimize:images` | Gera AVIF/WebP a partir de `assets-src/` (lista em `scripts/images.config.mjs`) e o manifesto `src/data/images.json` com as larguras reais, de onde saem os `srcset` |
| `npm run brand` | Gera favicon, ícones do app e a logo da página a partir de `assets-src/brand/logo-gp.*` |
| `npm run og` | Gera as imagens de compartilhamento `og-image.jpg` (PT) e `og-image-en.jpg` (EN) com o retrato, a logo e a fonte do site (usa o Chrome) |
| `npm run clouds` | Gera as nuvens provisórias do parallax em `assets-src/scenes/nuvens/` |
| `npm run fonts` | Copia a Urbanist variável do Fontsource para `public/fonts/` |

## Rotas

`/` · `/en` · `/projetos` · `/en/projects` · `/privacidade` · `/termos` · `/en/privacy` · `/en/terms`

## Conteúdo

- Textos PT/EN: `src/data/copy.ts` (destaque azul com `{{trecho}}`).
- Projetos: `src/data/projects.json` (+ `src/data/projects.ts` define a grade da home e quais são conceito).
- Textos legais: `src/data/legal.json`. Contatos e responsável: `src/data/site.ts`.

## Trocar as imagens geradas por IA

Os prompts estão no `DIRECTION.md`.

Salve o arquivo bruto (`.jpg`, `.png` ou `.webp`) com o nome abaixo e rode
`npm run optimize:images`. O script usa o arquivo final quando ele existe e gera AVIF/WebP em
`public/`; cada seção troca sozinha a luz provisória em CSS pela imagem no próximo build.

| Imagem | Salvar como |
|---|---|
| Retrato desktop (16:9) | `assets-src/hero/retrato-16x9` |
| Retrato mobile (4:5) | `assets-src/hero/retrato-4x5` |
| Cena de impacto (ampulheta) | `assets-src/scenes/ampulheta` |
| Transição escuro → claro | `assets-src/scenes/transicao` |
| Diferenciais (cidade, 3:1) | `assets-src/scenes/cidade` |
| Nuvens do parallax (uma por arquivo, PNG transparente ou fundo preto) | `assets-src/scenes/nuvens/*.png` (apague os `nuvem-gerada-*.png`) |

Para ficar nítido em Full HD, exporte as imagens com pelo menos 1920 px de largura (4:5 do
celular: 1080×1350). Fontes menores são ampliadas no pipeline, o que não cria detalhe.

## Medição (build local, 02/12/2026)

Lighthouse mobile `/` (com pré-loader): Performance 96–97 · Acessibilidade 100 · Boas práticas 96 · SEO 100 · FCP 1,4 s · LCP 2,5 s · CLS 0 · 287 KiB.
O LCP é o retrato 4:5 em qualidade alta (55 KiB no celular) sob o 4G lento simulado.
Boas práticas perde só pelo 404 do script do Vercel Analytics, que só existe em produção.

## v1

A versão anterior (React + Vite) saiu do repositório: está no histórico do git (commit
`b4e2096`, o último antes do redesenho) e no backup `E:\projetos\Pessoal\portfolio-backup-2026-12-02`.
