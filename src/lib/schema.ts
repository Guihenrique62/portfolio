import { copy } from '../data/copy'
import { services } from '../data/services'
import { owner, routes, siteUrl, type Lang } from '../data/site'

/** Atendimento online para o Brasil todo (sem cidade). */
export const areaServed = { '@type': 'Country', name: 'Brasil' }

/**
 * O negócio (prestador de serviço autônomo), referenciado pelas páginas de serviço via @id.
 * Cada serviço do catálogo aponta para a sua página no idioma.
 */
export function professionalService(lang: Lang) {
  const t = copy[lang]
  const pages = services[lang]
  return {
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#service`,
    name: 'Guilherme Porto',
    description: t.meta.description,
    url: siteUrl,
    founder: { '@id': `${siteUrl}/#person` },
    logo: `${siteUrl}/brand/logo-gp-512.png`,
    image: `${siteUrl}/brand/logo-gp-512.png`,
    address: { '@type': 'PostalAddress', addressCountry: owner.country },
    areaServed,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.services.label,
      itemListElement: pages.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: s.name, description: s.metaDescription, url: siteUrl + routes[s.route][lang] },
      })),
    },
  }
}
