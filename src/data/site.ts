export type Lang = 'pt' | 'en'

export const siteUrl = 'https://guilherme-porto.dev.br'

export const links = {
  whatsapp: 'https://wa.me/5562984220193',
  email: 'guilhermeportosantos1@gmail.com',
  phone: '+55 (62) 98422-0193',
  phoneHref: '+5562984220193',
  instagram: 'https://instagram.com/guilhermeporto.dev',
  linkedin: 'https://linkedin.com/in/guihenriqueporto',
  tiktok: 'https://tiktok.com/@guilhermeporto.dev',
  github: 'https://github.com/Guihenrique62',
}

/**
 * Responsável pelo site (LGPD, art. 9º, III). Pessoa física / autônomo.
 * Atendimento online para o Brasil todo: o site não mostra cidade.
 */
export const owner = {
  name: 'Guilherme Henrique Porto',
  country: 'BR',
}

/** Rotas por idioma; a chave é a página, o valor é o caminho. Toda página existe nos dois idiomas. */
export const routes = {
  home: { pt: '/', en: '/en' },
  projects: { pt: '/projetos', en: '/en/projects' },
  privacy: { pt: '/privacidade', en: '/en/privacy' },
  terms: { pt: '/termos', en: '/en/terms' },
  sites: { pt: '/criacao-de-sites', en: '/en/website-development' },
  systems: { pt: '/desenvolvimento-de-sistemas', en: '/en/web-apps' },
  automation: { pt: '/automacao-com-ia', en: '/en/ai-automation' },
} as const

export type RouteKey = keyof typeof routes

export function whatsappHref(message: string) {
  return `${links.whatsapp}?text=${encodeURIComponent(message)}`
}
