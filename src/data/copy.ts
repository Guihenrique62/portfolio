import type { Lang } from './site'

/**
 * Todo o texto do site em PT e EN.
 * Destaque em azul: envolva a palavra com {{ }} (ex.: 'ligada {{ao visual}}').
 * Quebras de linha controladas: arrays de linhas.
 */
export const copy = {
  pt: {
    htmlLang: 'pt-BR',
    meta: {
      title: 'Criação de Sites, Sistemas e Automações | Guilherme Porto',
      description:
        'Desenvolvedor de sites, sistemas web e automações com IA, com atendimento em todo o Brasil. Sites profissionais para autônomos e empresas, feitos do zero e prontos para o Google.',
    },
    a11y: { skip: 'Pular para o conteúdo', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', nav: 'Navegação principal', lang: 'Mudar idioma' },
    ogImageAlt: 'Guilherme Porto — sites, sistemas e automações sob medida',
    notFound: {
      metaTitle: 'Página não encontrada — Guilherme Porto',
      metaDescription: 'O endereço acessado não existe neste site.',
      title: ['Página não', '{{encontrada}}'],
      lead: 'O endereço pode ter mudado ou foi digitado com algum erro. Os caminhos abaixo levam ao que está no ar.',
      home: 'Voltar ao início',
      projects: 'Ver projetos',
    },
    nav: [
      { id: 'inicio', label: 'Início' },
      { id: 'servicos', label: 'Serviços' },
      { id: 'projetos', label: 'Projetos' },
      { id: 'processo', label: 'Processo' },
      { id: 'diferenciais', label: 'Diferenciais' },
    ],
    cta: 'Solicitar orçamento',
    whatsappMessage: 'Olá, Guilherme! Quero solicitar um orçamento.',
    hero: {
      title: ['Sites, sistemas e', 'automações que trabalham', 'pelo seu negócio'],
      lead: 'Do site que traz o cliente ao sistema que tira o trabalho manual da sua operação.',
      secondary: 'Projetos',
      sideTitle: ['Feito', 'sob medida'],
      sideText: 'Sem template e sem gambiarra. Cada projeto parte do seu processo e da sua marca, do zero.',
      photoAlt: 'Guilherme Porto, desenvolvedor, de óculos, em retrato com luz azul ao fundo',
    },
    think: {
      label: 'Pense nisso',
      title: ['Processo manual', 'custa caro e não', 'aparece {{na planilha.}}'],
      proof: '+45 projetos entregues',
      p1: 'Você pode ter um ótimo serviço e uma equipe dedicada. Mas se o cliente não te encontra, se o site não passa confiança ou se metade do dia vai em planilha, copia e cola e mensagem repetida, o negócio cresce menos do que poderia.',
      p2: 'Meu trabalho é cuidar das duas pontas: um site que traz o cliente pronto para comprar, e sistemas e automações que deixam a operação dar conta dele.',
    },
    impact: {
      title: ['Um sistema bem feito', 'devolve horas', 'do seu mês'],
      left: 'Tarefas repetitivas viram rotina automática, rodando no horário certo e sem esquecer nada.',
      right: ['Menos retrabalho.', 'Mais tempo para vender e atender.'],
    },
    stats: [
      { value: 45, prefix: '+', suffix: '', label: 'Projetos entregues' },
      { value: 5, prefix: '+', suffix: '', label: 'Anos de experiência' },
      { value: 3, prefix: '', suffix: '', label: 'Frentes: sites, sistemas e automações' },
      { value: 100, prefix: '', suffix: '%', label: 'Projetos feitos sob medida' },
    ],
    services: {
      label: 'Serviços',
      title: ['Do site à operação,', '{{tudo conversa.}}'],
      lead: 'Três frentes com um responsável só. O site atrai, o sistema organiza e a automação faz o trabalho repetitivo.',
      ask: 'Pedir orçamento',
      items: [
        {
          key: 'sites',
          icon: 'solar:monitor-smartphone-bold-duotone',
          title: 'Sites e landing pages',
          text: 'Sites institucionais e landing pages feitos do zero, rápidos no celular e com SEO configurado para o Google, e as IAs, encontrarem você.',
          tags: ['SEO', 'Performance', 'Conversão'],
        },
        {
          key: 'sistemas',
          icon: 'solar:widget-5-bold-duotone',
          title: 'Sistemas web',
          text: 'Painéis, plataformas e sistemas internos que reúnem estoque, pedidos, clientes e finanças num lugar só, acessíveis de qualquer lugar.',
          tags: ['Painéis', 'SaaS', 'Integrações'],
        },
        {
          key: 'automacoes',
          icon: 'solar:cpu-bolt-bold-duotone',
          title: 'Automações e agentes de IA',
          text: 'Robôs que leem, preenchem, conferem e avisam por você: integrações entre sistemas, rotinas agendadas e agentes de IA que atendem e organizam.',
          tags: ['RPA', 'APIs', 'Agentes de IA'],
        },
      ],
    },
    projects: {
      title: ['Projetos reais,', 'do {{site ao sistema.}}'],
      lead: 'Cada um começou de um problema concreto: vender mais, organizar a operação ou tirar trabalho manual do caminho.',
      open: 'Ver projeto',
      openLabel: 'Abrir o projeto {name} em nova aba',
      all: 'Ver todos os projetos',
      concept: 'Conceito',
      categories: { site: 'Site', landing: 'Landing page', sistema: 'Sistema', saas: 'Sistema', agente: 'Automação', manutencao: 'Manutenção' },
    },
    projectsPage: {
      metaTitle: 'Projetos — Guilherme Porto | Sites, sistemas e automações',
      metaDescription: 'Todos os projetos de Guilherme Porto: sites, landing pages, sistemas web e automações feitos sob medida.',
      title: ['Todos os', '{{projetos}}'],
      lead: 'Sites, landing pages, sistemas e automações feitos do zero para negócios de segmentos diferentes.',
      back: 'Voltar para o início',
      count: '{n} projetos',
    },
    process: {
      title: ['Do primeiro contato à entrega:', '{{seis passos.}}'],
      steps: [
        { title: 'Diagnóstico', text: 'Conversamos sobre o seu negócio, o problema a resolver e o que precisa estar pronto no fim.' },
        { title: 'Mapeamento', text: 'Desenho o caminho: páginas do site, telas do sistema ou passos da automação, com escopo e prazo fechados.' },
        { title: 'Desenvolvimento', text: 'Construo do zero, com design, código e integrações, e mostro o andamento ao longo do caminho.' },
        { title: 'Apresentação', text: 'Mostro a primeira versão funcionando. Aprovou, seguimos; se precisar, ajusto antes da próxima etapa.' },
        { title: 'Testes e ajustes', text: 'Testo no celular, no computador e com dados de verdade, corrijo o que aparecer e deixo tudo rápido.' },
        { title: 'Entrega e suporte', text: 'Publico, entrego acessos e documentação e acompanho os primeiros dias de uso.' },
      ],
    },
    why: {
      title: ['Por que', 'trabalhar', 'comigo?'],
      items: [
        { title: 'Feito do zero', text: 'Nada de template. Cada tela e cada fluxo é pensado para o seu negócio, não adaptado de outro.' },
        { title: 'Pensado para o seu processo', text: 'Antes de programar, entendo como a operação funciona de verdade. O sistema se encaixa no seu dia, não o contrário.' },
        { title: 'Um responsável só', text: 'Site, sistema e automação feitos pela mesma pessoa conversam entre si. Você não coordena três fornecedores.' },
      ],
    },
    faq: {
      title: ['Perguntas', '{{frequentes}}'],
      items: [
        { q: 'Quanto custa um projeto?', a: 'Depende do escopo. Depois de uma conversa rápida, envio um orçamento fechado, com o que está incluso e o prazo de entrega.' },
        { q: 'Quanto tempo leva?', a: 'O prazo depende do tamanho do projeto e fica definido no orçamento, antes de começar. Ao longo do caminho você acompanha cada etapa.' },
        { q: 'Faz sistemas e automações para qualquer área?', a: 'Para qualquer processo com regras claras e dados digitais: estoque, pedidos, financeiro, atendimento, relatórios, integrações entre sistemas e tarefas repetitivas em portais.' },
        { q: 'Faz manutenção depois da entrega?', a: 'Sim. Posso acompanhar o projeto depois da entrega com ajustes, melhorias e monitoramento, combinados à parte.' },
        { q: 'O que preciso ter para começar?', a: 'Só a clareza do que quer resolver. Se tiver logo, fotos e textos, ótimo; se não tiver, organizamos juntos no diagnóstico.' },
      ],
    },
    final: {
      title: ['Vamos tirar o seu', 'projeto {{do papel?}}'],
      text: 'Conte o que você precisa. Respondo pelo WhatsApp com os próximos passos.',
    },
    footer: {
      tagline: 'Sites, sistemas e automações sob medida.',
      navTitle: 'Navegação',
      legalTitle: 'Legal',
      contactTitle: 'Contato',
      privacy: 'Política de Privacidade',
      terms: 'Termos de Uso',
      identity: 'Profissional autônomo',
      rights: 'Todos os direitos reservados.',
      social: 'Redes sociais',
    },
    floating: 'Solicitar orçamento',
    legal: { back: 'Voltar para o início', contents: 'Nesta página' },
  },

  en: {
    htmlLang: 'en',
    meta: {
      title: 'Website, Web App and AI Automation Developer | Guilherme Porto',
      description:
        'Guilherme Porto builds custom websites, web apps and AI automations from scratch, for businesses that want to sell more and take manual work off their operation.',
    },
    a11y: { skip: 'Skip to content', openMenu: 'Open menu', closeMenu: 'Close menu', nav: 'Main navigation', lang: 'Change language' },
    ogImageAlt: 'Guilherme Porto — custom websites, systems and automations',
    notFound: {
      metaTitle: 'Page not found — Guilherme Porto',
      metaDescription: 'The address you opened does not exist on this site.',
      title: ['Page not', '{{found}}'],
      lead: 'The address may have changed or been mistyped. The links below lead to what is live.',
      home: 'Back to home',
      projects: 'See projects',
    },
    nav: [
      { id: 'inicio', label: 'Home' },
      { id: 'servicos', label: 'Services' },
      { id: 'projetos', label: 'Work' },
      { id: 'processo', label: 'Process' },
      { id: 'diferenciais', label: 'Why me' },
    ],
    cta: 'Request a quote',
    whatsappMessage: 'Hi Guilherme! I would like to request a quote.',
    hero: {
      title: ['Websites, systems and', 'automations that work', 'for your business'],
      lead: 'From the website that brings clients in to the system that takes manual work off your operation.',
      secondary: 'Work',
      sideTitle: ['Built', 'to fit'],
      sideText: 'No templates, no shortcuts. Every project starts from scratch, from your process and your brand.',
      photoAlt: 'Guilherme Porto, developer, wearing glasses, portrait with blue backlight',
    },
    think: {
      label: 'Think about it',
      title: ['Manual work is', 'expensive and never', 'shows up {{in the spreadsheet.}}'],
      proof: '45+ projects delivered',
      p1: 'You may have a great service and a dedicated team. But if clients can’t find you, if your website doesn’t build trust, or if half the day goes into spreadsheets, copy-paste and repeated messages, the business grows less than it could.',
      p2: 'My job is to take care of both ends: a website that brings clients ready to buy, and systems and automations that let your operation keep up with them.',
    },
    impact: {
      title: ['A well-built system', 'gives you back hours', 'every month'],
      left: 'Repetitive tasks become automatic routines, running on time and never forgetting a step.',
      right: ['Less rework.', 'More time to sell and serve.'],
    },
    stats: [
      { value: 45, prefix: '', suffix: '+', label: 'Projects delivered' },
      { value: 5, prefix: '', suffix: '+', label: 'Years of experience' },
      { value: 3, prefix: '', suffix: '', label: 'Fronts: websites, systems and automations' },
      { value: 100, prefix: '', suffix: '%', label: 'Custom-built projects' },
    ],
    services: {
      label: 'Services',
      title: ['From website to operation,', '{{everything connects.}}'],
      lead: 'Three fronts, one person in charge. The website attracts, the system organizes and automation handles the repetitive work.',
      ask: 'Request a quote',
      items: [
        {
          key: 'sites',
          icon: 'solar:monitor-smartphone-bold-duotone',
          title: 'Websites and landing pages',
          text: 'Business websites and landing pages built from scratch, fast on mobile and with SEO set up so Google, and AI assistants, can find you.',
          tags: ['SEO', 'Performance', 'Conversion'],
        },
        {
          key: 'sistemas',
          icon: 'solar:widget-5-bold-duotone',
          title: 'Web systems',
          text: 'Dashboards, platforms and internal systems that bring inventory, orders, clients and finances together, accessible from anywhere.',
          tags: ['Dashboards', 'SaaS', 'Integrations'],
        },
        {
          key: 'automacoes',
          icon: 'solar:cpu-bolt-bold-duotone',
          title: 'Automations and AI agents',
          text: 'Bots that read, fill in, check and notify for you: integrations between systems, scheduled routines and AI agents that answer and organize.',
          tags: ['RPA', 'APIs', 'AI agents'],
        },
      ],
    },
    projects: {
      title: ['Real projects,', 'from {{website to system.}}'],
      lead: 'Each one started from a concrete problem: selling more, organizing the operation or getting manual work out of the way.',
      open: 'View project',
      openLabel: 'Open project {name} in a new tab',
      all: 'View all projects',
      concept: 'Concept',
      categories: { site: 'Website', landing: 'Landing page', sistema: 'System', saas: 'System', agente: 'Automation', manutencao: 'Maintenance' },
    },
    projectsPage: {
      metaTitle: 'Work — Guilherme Porto | Websites, systems and automations',
      metaDescription: 'All projects by Guilherme Porto: custom websites, landing pages, web systems and automations.',
      title: ['All', '{{projects}}'],
      lead: 'Websites, landing pages, systems and automations built from scratch for businesses across different industries.',
      back: 'Back to home',
      count: '{n} projects',
    },
    process: {
      title: ['From first contact to delivery:', '{{six steps.}}'],
      steps: [
        { title: 'Discovery', text: 'We talk about your business, the problem to solve and what needs to be ready at the end.' },
        { title: 'Mapping', text: 'I lay out the path: website pages, system screens or automation steps, with a fixed scope and deadline.' },
        { title: 'Development', text: 'I build from scratch, design, code and integrations, and show progress along the way.' },
        { title: 'Presentation', text: 'I show you the first working version. If approved, we move on; if needed, I adjust before the next step.' },
        { title: 'Testing and fixes', text: 'I test on mobile, desktop and with real data, fix whatever shows up and make everything fast.' },
        { title: 'Launch and support', text: 'I publish, hand over access and documentation, and follow the first days of use.' },
      ],
    },
    why: {
      title: ['Why', 'work', 'with me?'],
      items: [
        { title: 'Built from scratch', text: 'No templates. Every screen and every flow is designed for your business, not adapted from someone else’s.' },
        { title: 'Shaped by your process', text: 'Before coding, I learn how your operation really works. The system fits your day, not the other way around.' },
        { title: 'One person in charge', text: 'Website, system and automation built by the same person work together. You don’t have to manage three vendors.' },
      ],
    },
    faq: {
      title: ['Frequently asked', '{{questions}}'],
      items: [
        { q: 'How much does a project cost?', a: 'It depends on the scope. After a quick conversation, I send a fixed quote with what is included and the delivery date.' },
        { q: 'How long does it take?', a: 'The timeline depends on the size of the project and is set in the quote, before we start. You follow every step along the way.' },
        { q: 'Do you build systems and automations for any field?', a: 'For any process with clear rules and digital data: inventory, orders, finance, customer service, reports, integrations between systems and repetitive tasks on web portals.' },
        { q: 'Do you offer maintenance after launch?', a: 'Yes. I can keep supporting the project after launch with fixes, improvements and monitoring, agreed separately.' },
        { q: 'What do I need to get started?', a: 'Just clarity on what you want to solve. If you have a logo, photos and copy, great; if not, we sort it out together during discovery.' },
      ],
    },
    final: {
      title: ['Let’s get your', 'project {{off the ground?}}'],
      text: 'Tell me what you need. I’ll reply on WhatsApp with the next steps.',
    },
    footer: {
      tagline: 'Custom websites, systems and automations.',
      navTitle: 'Navigation',
      legalTitle: 'Legal',
      contactTitle: 'Contact',
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      identity: 'Independent professional',
      rights: 'All rights reserved.',
      social: 'Social media',
    },
    floating: 'Request a quote',
    legal: { back: 'Back to home', contents: 'On this page' },
  },
} satisfies Record<Lang, unknown>

export type Copy = (typeof copy)['pt']
