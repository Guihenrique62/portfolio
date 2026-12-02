# Briefing — Portfolio Guilherme Porto (v2)

> Criado em 02/12/2026 · slug `portfolio` · status: **aprovado em 02/12/2026**
> Legenda: (U) decisão do usuário · (E) decisão do estúdio/Claude
> Backup da v1: `E:\projetos\Pessoal\portfolio-backup-2026-12-02` (clone do `main` em `b4e2096`).

## Projeto
- **O que é:** portfolio de Guilherme Porto, que cria sites, sistemas web e automações (incl. agentes de IA) sob medida. (U)
- **Público:** donos de pequenas e médias empresas e profissionais que precisam vender mais pelo digital ou tirar trabalho manual da operação. (E)
- **Ação principal (uma):** "Solicitar orçamento" → WhatsApp com mensagem pronta. (U)
- **Real ou portfólio:** real, substitui o site em produção (guilherme-porto.dev.br). (U)
- **Prazo:** não informado.

## Referências
| Referência | O que levar (alto nível) | O que evitar |
|---|---|---|
| jorgewebpro.com | Página escura com luz azul; retrato grande e centralizado no herói com título em caixa alta à esquerda e bloco de apoio embaixo à direita; nav em pílula; bloco "pense nisso" claro com texto em duas colunas; cena de impacto com objeto sobre pedestal e luz azul; faixa de números; transição escuro → claro; grade 2×2 de projetos; processo em 6 passos com linha serpenteando; seção de diferenciais em card escuro com 3 colunas de imagem; botão flutuante de orçamento. (U: "seja fiel") | Copiar textos, imagens, logo, código ou a cena literal (carteira com dinheiro, nuvens, Terra vista do espaço). Tudo isso ganha equivalente próprio. (E, regra do estúdio) |

## Formato
- **Tipo:** landing de conversão + página `/projetos` + páginas legais. (E)
- **Trilha:** Híbrida — base leve, GSAP só na intro do herói e na cena de impacto. (U)
- **Stack:** Astro + Tailwind v4 + TypeScript, reescrito **no repo atual** (mantém git, Vercel e domínio). (U)
- **Idiomas:** PT + EN com rotas próprias (`/`, `/en`, `/projetos`, `/en/projects`) e `hreflang`. (U)

## Direção visual
- **Sistema visual (skill):** `dark-blue-contrasting-clean` como base, com capítulos claros. (E)
- **Modo:** escuro com capítulos claros. (E, segue a referência)
- **Tipografia:** uma família geométrica — Urbanist (já self-hosted na v1). (E)
- **Cor:** azul elétrico da marca atual sobre preto-azulado. (U)

## Imagens e mídia
- **Fonte:** retrato do herói gerado por IA a partir de foto do Guilherme (ele gera); cenas geradas por IA com prompts do estúdio; prints anonimizados dos projetos já em `public/projects/`. (U)
- **Tratamento do herói:** fotografia editorial cinematográfica, rosto centralizado, contraluz azul. (U)
- **Prova social:** números verificáveis (45+ projetos, 5 anos) + projetos reais. Depoimentos ficam **fora** desta versão (são reais, mas a seção não foi escolhida). (U)
- **Ícones:** Solar via Iconify. (E)
- **Inventário de assets recebidos:**
  - `public/projects/*` (7 projetos) → grade de projetos → próprios/anonimizados. **[PENDENTE]** confirmar quais são sistemas/automações e quais são conceito (ex.: Spider-Man, Webmotors Premium).
  - Retrato do herói → **[PENDENTE]** Guilherme gera com o prompt do `DIRECTION.md`.
  - Cenas (impacto, transição, diferenciais) → **[PENDENTE]** geração com os prompts do `DIRECTION.md`.

## Motion e interação
- **Intensidade:** média — intro coreografada do herói + uma cena de scroll; o resto são reveals. (E, pela trilha Híbrida)
- **Scroll:** ~~nativo~~ → Lenis, com parallax e motion no site todo (U, 02/12/2026: "parece meio estático"). Pré-loader na home (U).
- **3D/WebGL:** não. (E)
- **Cursor:** hover refinado nos cards e botões. (E)

## Conteúdo
- **Seções (em ordem):** Herói · Pense nisso · Cena de impacto · Números · Serviços (Sites/Sistemas/Automações) · Projetos · Processo em 6 passos · Diferenciais · FAQ · CTA final · Rodapé. (U + E)
- **Copy:** o estúdio escreve rascunho próprio em PT e EN; Guilherme revisa. (E)
- **Formulário/integração:** nenhum formulário; WhatsApp `wa.me` com mensagem pronta + botão flutuante. (U)
- **SEO/analytics:** metas, OG, sitemap, schema.org (Person + ProfessionalService) como na v1; Vercel Analytics (sem cookies). (U)

## Legal e LGPD
- **Responsável:** Guilherme Henrique Porto, pessoa física/autônomo, Goiânia-GO (de `src/data/legal.ts` da v1).
- **CNPJ:** [PENDENTE — informar se houver; sem CNPJ o rodapé mostra nome, cidade e contato]
- **Endereço físico:** [PENDENTE — cidade/UF basta para pessoa física? confirmar]
- **E-mail de contato:** o mesmo da v1 (`links.email`).
- **Encarregado (DPO):** o próprio Guilherme (pessoa física). [confirmar]
- **Venda online:** não, só contato → sem `/reembolso`.
- **Páginas legais:** `/privacidade` · `/termos` (reaproveitar textos da v1, revisar a data).
- **Rastreamento:** Vercel Analytics, sem cookies → sem banner bloqueante; a política informa o uso.
- **Fornecedores que tratam dados:** Vercel → hospedagem e analytics agregado → EUA · WhatsApp/Meta → conversa iniciada pelo visitante → EUA.

### Inventário de dados
| Dado | Onde é coletado | Finalidade | Base legal | Retenção | Compartilhado com |
|---|---|---|---|---|---|
| Métricas agregadas de visita (sem cookie, sem IP armazenado) | Vercel Analytics | Saber quais páginas funcionam | Legítimo interesse | Política da Vercel | Vercel |
| Logs técnicos de acesso (IP, user agent) | Hospedagem | Segurança e funcionamento | Legítimo interesse | Política da Vercel | Vercel |
| Nome, telefone e mensagem | WhatsApp, só se o visitante iniciar conversa | Responder o pedido de orçamento | Procedimentos preliminares de contrato | Enquanto durar a negociação [confirmar] | Meta (WhatsApp) |

## Performance e entrega
- **Orçamentos:** padrão do estúdio para Híbrida — JS inicial ≤ 60 KB gzip (GSAP só nas duas ilhas), LCP ≤ 2,0 s, CLS ≤ 0,05, Lighthouse mobile ≥ 90/95/100.
- **Retrato do herói:** ≤ 200 KB em AVIF, `fetchpriority="high"`, recorte próprio para mobile.
- **Dispositivo prioritário:** igual (desktop e mobile).
- **Hospedagem:** Vercel (como hoje).
