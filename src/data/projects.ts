import data from './projects.json'
import type { Lang } from './site'

export type ProjectCategory = 'landing' | 'site' | 'sistema' | 'saas' | 'agente' | 'manutencao'

export interface Project {
  number: string
  name: string
  category: ProjectCategory
  featured: boolean
  description: string
  modalDescription?: string
  image?: string
  imageAlt?: string
  imageWidth?: number
  imageHeight?: number
  url?: string
}

/** Projetos marcados como conceito (sem cliente real por trás). */
const concepts = new Set(['Webmotors Premium', 'Pelé — O Rei'])

/** Ordem da grade 2×2 da home: dois sites de clientes e dois projetos autorais. */
const homeOrder = ['Clima Lar', 'Pelé — O Rei', 'Cozinha Bussmeyer', 'Webmotors Premium']

export function getProjects(lang: Lang) {
  return (data[lang] as Project[]).map((p) => ({ ...p, concept: concepts.has(p.name) }))
}

export function getHomeProjects(lang: Lang) {
  const all = getProjects(lang)
  return homeOrder.map((n) => all.find((p) => p.name === n)!).filter(Boolean)
}

export type ProjectView = ReturnType<typeof getProjects>[number]
