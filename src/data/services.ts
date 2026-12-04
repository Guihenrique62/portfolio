import type { ProjectCategory } from './projects'
import type { Lang, RouteKey } from './site'

/**
 * Páginas de serviço em PT e EN, escritas para as buscas de quem procura o serviço:
 * "criação de sites", "desenvolvedor de sites", "site para autônomos", "sistema sob medida",
 * "automação de processos com IA" / "website development", "web app developer" etc.
 * Atendimento online para o Brasil todo: nenhuma página fala de cidade.
 *
 * Regras do texto: só o que é verdade sobre o trabalho (sem preço, prazo ou resultado
 * inventado), termos de busca usados como se fala, sem repetir palavra-chave à força.
 * Destaque em azul: {{trecho}}.
 */

export type ServiceKey = 'sites' | 'systems' | 'automation'

export interface ServicePage {
  key: ServiceKey
  route: Extract<RouteKey, ServiceKey>
  /** Nome curto (migalha de pão, links entre serviços, schema). */
  name: string
  /** Tipo do serviço no schema.org. */
  serviceType: string
  icon: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string[]
  lead: string
  whatsapp: string
  /** Para quem é / quando faz sentido. */
  audience: { title: string[]; items: { icon: string; title: string; text: string }[] }
  /** Bloco de texto corrido (ex.: criador de sites pronto × site sob medida). */
  compare?: { title: string[]; paragraphs: string[] }
  kinds: { title: string[]; items: { title: string; text: string }[] }
  deliver: { title: string[]; items: string[] }
  /** Categorias de projeto do portfólio que servem de prova; vazio = sem a seção. */
  projects: { title: string[]; categories: ProjectCategory[] }
  faq: { q: string; a: string }[]
}

/** Textos fixos do modelo de página de serviço. */
export const serviceUi = {
  pt: {
    breadcrumb: 'Você está em',
    home: 'Início',
    seeProjects: 'Ver projetos',
    howItWorks: 'Como funciona',
    proof: (projects: number, years: number) => [`+${projects} projetos entregues`, `+${years} anos de experiência`, 'Atendimento online em todo o Brasil'],
    others: ['Também posso', '{{ajudar com}}'],
    more: 'Saiba mais',
    moreAbout: 'sobre',
  },
  en: {
    breadcrumb: 'You are here',
    home: 'Home',
    seeProjects: 'See projects',
    howItWorks: 'How it works',
    proof: (projects: number, years: number) => [`${projects}+ projects delivered`, `${years}+ years of experience`, 'Working remotely, based in Brazil'],
    others: ['I can also', '{{help with}}'],
    more: 'Learn more',
    moreAbout: 'about',
  },
} as const

const icons = {
  sites: 'solar:monitor-smartphone-bold-duotone',
  systems: 'solar:widget-5-bold-duotone',
  automation: 'solar:cpu-bolt-bold-duotone',
}

const pt: ServicePage[] = [
  {
    key: 'sites',
    route: 'sites',
    name: 'Criação de sites',
    serviceType: 'Criação de sites',
    icon: icons.sites,
    metaTitle: 'Criação de Sites Profissionais | Guilherme Porto',
    metaDescription:
      'Criação de sites profissionais para autônomos, profissionais liberais e pequenas empresas de todo o Brasil. Feitos do zero, rápidos no celular e prontos para o Google.',
    eyebrow: 'Sites e landing pages',
    title: ['Criação de sites', '{{profissionais}}'],
    lead: 'Sou desenvolvedor de sites e atendo todo o Brasil. Crio sites profissionais e landing pages do zero para autônomos, profissionais liberais e pequenas empresas que querem ser encontrados no Google e receber contatos pelo WhatsApp.',
    whatsapp: 'Olá, Guilherme! Quero um orçamento de criação de site.',
    audience: {
      title: ['Para quem é', 'o {{site profissional}}'],
      items: [
        {
          icon: 'solar:user-id-bold-duotone',
          title: 'Autônomos e profissionais liberais',
          text: 'Psicólogos, dentistas, advogados, contadores, corretores e consultores: um site com seus serviços, sua formação e um botão direto para agendar ou conversar.',
        },
        {
          icon: 'solar:shop-2-bold-duotone',
          title: 'Pequenas empresas e prestadores de serviço',
          text: 'Clínicas, escritórios, buffets, oficinas e empresas de manutenção: um site que explica o que você faz, mostra o trabalho e leva o cliente até o orçamento.',
        },
        {
          icon: 'solar:target-bold-duotone',
          title: 'Quem vai anunciar uma oferta',
          text: 'Uma landing page focada em uma única ação (agendar, pedir orçamento ou comprar), pronta para receber o tráfego dos anúncios no Google e no Instagram.',
        },
      ],
    },
    compare: {
      title: ['Criador de sites pronto', 'ou {{site sob medida?}}'],
      paragraphs: [
        'Ferramentas como Wix e Canva ajudam a colocar uma página no ar rápido, e para um teste isso pode bastar. O limite aparece depois: o modelo é o mesmo de milhares de outros sites, o carregamento no celular costuma ser lento e o que dá para ajustar no Google fica preso ao que a ferramenta permite.',
        'Um site sob medida parte do seu negócio, não de um modelo. Cada página é desenhada para o que o seu cliente procura, o código é enxuto para abrir rápido no 4G e o SEO técnico já sai configurado. E você conversa com quem fez o site, não com um suporte genérico.',
      ],
    },
    kinds: {
      title: ['Que tipo de site', '{{você precisa?}}'],
      items: [
        { title: 'Site institucional', text: 'Algumas páginas que apresentam a empresa ou o profissional: quem é, o que faz, trabalhos já feitos e as formas de contato.' },
        { title: 'Landing page', text: 'Uma página só, direta ao ponto, pensada para transformar visita em contato. Ideal para anúncios, lançamentos e campanhas.' },
        { title: 'Site para autônomos', text: 'Seu nome no endereço, suas fotos, seus serviços e a sua identidade, em vez de um perfil parecido com o de todo mundo.' },
      ],
    },
    deliver: {
      title: ['O que vem', 'em {{todo site}}'],
      items: [
        'Design feito do zero, com a sua marca',
        'Versão para celular pensada primeiro',
        'Carregamento rápido, medido antes da entrega',
        'SEO técnico: títulos, descrições, sitemap e dados estruturados',
        'WhatsApp e formas de contato sempre à mão',
        'Política de privacidade e cuidados com a LGPD',
        'Publicação no seu domínio, com HTTPS',
        'Acompanhamento nos primeiros dias no ar',
      ],
    },
    projects: { title: ['Alguns sites', '{{que eu fiz}}'], categories: ['site', 'landing'] },
    faq: [
      {
        q: 'Quanto custa criar um site?',
        a: 'Depende do número de páginas, do conteúdo que você já tem (textos, fotos, logo) e das integrações. Uma landing page costuma sair por menos que um site institucional com várias páginas. Depois de uma conversa rápida, envio um orçamento fechado, com o que está incluso e o prazo.',
      },
      {
        q: 'Quanto tempo leva para o site ficar pronto?',
        a: 'O prazo depende do tamanho do site e fica definido no orçamento, antes de começar. Ao longo do caminho você acompanha cada etapa e aprova a primeira versão antes da publicação.',
      },
      {
        q: 'Você atende em todo o Brasil?',
        a: 'Sim. O processo inteiro funciona online, por chamada de vídeo e WhatsApp, então a sua cidade não faz diferença.',
      },
      {
        q: 'O meu site vai aparecer no Google?',
        a: 'Todo site sai com o SEO técnico configurado e é enviado ao Google. Chegar às primeiras posições depende também do conteúdo, da concorrência e do tempo. Na entrega, explico os próximos passos, como cadastrar o Perfil da Empresa no Google.',
      },
      {
        q: 'Preciso ter domínio e hospedagem antes?',
        a: 'Não. Se você ainda não tem, ajudo a registrar o domínio (por exemplo, seunome.com.br) e cuido da publicação.',
      },
      {
        q: 'Consigo atualizar o site depois?',
        a: 'Sim. Ajustes, novas páginas e novos conteúdos podem ser combinados à parte, como manutenção, depois da entrega.',
      },
    ],
  },
  {
    key: 'systems',
    route: 'systems',
    name: 'Sistemas web e aplicativos',
    serviceType: 'Desenvolvimento de software sob medida',
    icon: icons.systems,
    metaTitle: 'Desenvolvimento de Sistemas Web e Aplicativos | Guilherme Porto',
    metaDescription:
      'Desenvolvimento de sistemas web e aplicativos sob medida: painéis, plataformas e sistemas internos que organizam pedidos, estoque, clientes e finanças num lugar só.',
    eyebrow: 'Sistemas e aplicativos web',
    title: ['Sistemas web e', '{{aplicativos}} sob medida'],
    lead: 'Desenvolvo sistemas e aplicativos web para empresas que cansaram de planilha: tudo num lugar só, acessível do computador e do celular, feito para o jeito que a sua operação funciona.',
    whatsapp: 'Olá, Guilherme! Quero um orçamento de sistema sob medida.',
    audience: {
      title: ['Quando um sistema', '{{faz sentido}}'],
      items: [
        {
          icon: 'solar:document-text-bold-duotone',
          title: 'A planilha virou o sistema',
          text: 'Várias planilhas, versões diferentes e ninguém sabe qual é a certa. Cada mudança depende de uma pessoa só.',
        },
        {
          icon: 'solar:chat-round-dots-bold-duotone',
          title: 'A informação mora no WhatsApp',
          text: 'Pedidos, orçamentos e combinados se perdem em conversas, e encontrar um histórico vira uma busca.',
        },
        {
          icon: 'solar:link-broken-bold-duotone',
          title: 'Os sistemas não conversam',
          text: 'A mesma informação é digitada em dois ou três lugares, e o erro aparece só no fim do mês.',
        },
      ],
    },
    kinds: {
      title: ['O que dá para', '{{construir}}'],
      items: [
        { title: 'Sistemas de gestão', text: 'Estoque, pedidos, ordens de serviço, agenda e financeiro num sistema feito para o seu processo, com acesso por usuário.' },
        { title: 'Plataformas e portais', text: 'Plataformas SaaS, área do cliente e portais de parceiros, com login, permissões e o histórico de cada atendimento.' },
        { title: 'Aplicativos web', text: 'Aplicativos que abrem no navegador e podem ser instalados na tela do celular, sem depender das lojas de aplicativos.' },
      ],
    },
    deliver: {
      title: ['O que vem', 'em {{todo sistema}}'],
      items: [
        'Telas desenhadas a partir do seu processo',
        'Login e permissões por tipo de usuário',
        'Funciona no computador e no celular',
        'Integrações com os sistemas que você já usa, quando oferecem API',
        'Painéis e relatórios com os números do negócio',
        'Hospedagem em nuvem configurada',
        'Documentação e entrega de acessos',
        'Acompanhamento nos primeiros dias de uso',
      ],
    },
    projects: { title: ['Sistemas', '{{que eu desenvolvi}}'], categories: ['saas', 'sistema'] },
    faq: [
      {
        q: 'Quanto custa um sistema sob medida?',
        a: 'Depende do número de telas, das regras do processo e das integrações. Começamos por um diagnóstico do que precisa estar pronto primeiro; com isso, envio um orçamento fechado, com escopo e prazo.',
      },
      {
        q: 'Você faz aplicativo para Android e iPhone?',
        a: 'Faço aplicativos web: funcionam no navegador do celular e do computador e podem ser instalados na tela inicial, sem passar pelas lojas. Se o seu projeto precisar estar na App Store ou no Google Play, avaliamos isso juntos no diagnóstico.',
      },
      {
        q: 'Dá para integrar com o que eu já uso?',
        a: 'Na maioria dos casos, sim, quando o sistema que você usa oferece API ou exportação de dados. Verifico isso no diagnóstico, antes de fechar o escopo.',
      },
      {
        q: 'Posso começar pequeno e crescer depois?',
        a: 'Sim, e costuma ser o melhor caminho: uma primeira versão com o essencial no ar, usada de verdade, e as próximas funções definidas a partir do uso.',
      },
      {
        q: 'Quanto tempo leva?',
        a: 'O prazo depende do escopo e fica definido no orçamento. Você acompanha o andamento e testa as telas ao longo do desenvolvimento, não só no fim.',
      },
    ],
  },
  {
    key: 'automation',
    route: 'automation',
    name: 'Automação com IA',
    serviceType: 'Automação de processos',
    icon: icons.automation,
    metaTitle: 'Automação de Processos com IA | Guilherme Porto',
    metaDescription:
      'Automação de processos com IA e RPA para empresas: robôs e agentes de IA que preenchem, conferem, integram sistemas e avisam por você, com cada execução registrada.',
    eyebrow: 'Automações e agentes de IA',
    title: ['Automação de processos', 'com {{IA}}'],
    lead: 'Tarefas repetitivas viram rotina automática: robôs que leem, preenchem, conferem e avisam, e agentes de IA que organizam a informação. Você acompanha cada execução e só entra quando precisa decidir.',
    whatsapp: 'Olá, Guilherme! Quero automatizar um processo da minha empresa.',
    audience: {
      title: ['Sinais de que', 'dá para {{automatizar}}'],
      items: [
        { icon: 'solar:copy-bold-duotone', title: 'Copia e cola entre sistemas', text: 'Alguém passa horas levando dados de um sistema, portal ou planilha para outro.' },
        { icon: 'solar:chart-2-bold-duotone', title: 'Relatórios montados à mão', text: 'Toda semana alguém junta números de vários lugares para montar o mesmo relatório.' },
        {
          icon: 'solar:refresh-circle-bold-duotone',
          title: 'Tarefas repetidas em portais',
          text: 'Emitir, baixar, conferir e enviar documentos sempre do mesmo jeito, com risco de esquecer um passo.',
        },
      ],
    },
    kinds: {
      title: ['O que dá para', '{{automatizar}}'],
      items: [
        { title: 'Robôs (RPA)', text: 'Robôs que operam portais e sistemas como uma pessoa faria: entram, preenchem, conferem e baixam, no horário certo.' },
        { title: 'Integrações entre sistemas', text: 'Os dados passam sozinhos de um sistema para o outro por API, sem digitação dupla e sem planilha no meio.' },
        { title: 'Agentes de IA', text: 'IA que lê documentos e mensagens, classifica, extrai os dados e encaminha para quem precisa decidir.' },
      ],
    },
    deliver: {
      title: ['Como cada', '{{automação}} é entregue'],
      items: [
        'Cada item processado registrado, com status',
        'Alerta automático quando algo falha',
        'Casos fora da regra separados para revisão humana',
        'Novas tentativas com limite, sem repetir o erro',
        'Senhas guardadas em cofre, nunca no código',
        'Relatório do que foi feito em cada execução',
        'Documentação do fluxo e de como operar',
        'Acompanhamento nas primeiras execuções',
      ],
    },
    projects: { title: [], categories: [] },
    faq: [
      {
        q: 'Quais processos dá para automatizar?',
        a: 'Os que têm regras claras e dados digitais: lançamentos, conferências, emissão e download de documentos, relatórios, integrações entre sistemas e tarefas repetitivas em portais. No diagnóstico, avaliamos se o processo está pronto para ser automatizado ou se vale ajustá-lo antes.',
      },
      {
        q: 'A automação substitui a minha equipe?',
        a: 'Ela tira o trabalho repetitivo do caminho. A equipe passa a cuidar dos casos que pedem análise e decisão, que a automação separa e encaminha.',
      },
      {
        q: 'E se o sistema mudar ou a automação falhar?',
        a: 'Toda automação registra o que fez e avisa quando algo dá errado, então a falha não passa despercebida. Mudanças no sistema automatizado são ajustadas na manutenção, combinada à parte.',
      },
      {
        q: 'Meus dados ficam seguros?',
        a: 'A automação acessa só o necessário para a tarefa, as senhas ficam em cofre e dados pessoais não aparecem em logs nem em alertas, seguindo a LGPD.',
      },
      {
        q: 'Quanto custa automatizar um processo?',
        a: 'Depende de quantos sistemas estão envolvidos e de quantas exceções o processo tem. Depois do diagnóstico, envio um orçamento fechado, com escopo e prazo.',
      },
    ],
  },
]

const en: ServicePage[] = [
  {
    key: 'sites',
    route: 'sites',
    name: 'Website development',
    serviceType: 'Website development',
    icon: icons.sites,
    metaTitle: 'Custom Website Development | Guilherme Porto',
    metaDescription:
      'Custom websites and landing pages for freelancers, independent professionals and small businesses. Built from scratch, fast on mobile and ready for Google.',
    eyebrow: 'Websites and landing pages',
    title: ['Custom website', '{{development}}'],
    lead: 'I am a website developer working remotely from Brazil. I build professional websites and landing pages from scratch for freelancers, independent professionals and small businesses that want to be found on Google and get contacted.',
    whatsapp: 'Hi Guilherme! I would like a quote for a website.',
    audience: {
      title: ['Who a professional', '{{website is for}}'],
      items: [
        {
          icon: 'solar:user-id-bold-duotone',
          title: 'Freelancers and independent professionals',
          text: 'Therapists, dentists, lawyers, accountants, realtors and consultants: a website with your services, your background and a direct button to book or get in touch.',
        },
        {
          icon: 'solar:shop-2-bold-duotone',
          title: 'Small businesses and service providers',
          text: 'Clinics, offices, caterers, workshops and maintenance companies: a website that explains what you do, shows your work and leads the client to a quote.',
        },
        {
          icon: 'solar:target-bold-duotone',
          title: 'Anyone about to advertise an offer',
          text: 'A landing page focused on a single action (book, request a quote or buy), ready for the traffic from Google and Instagram ads.',
        },
      ],
    },
    compare: {
      title: ['Website builder', 'or {{custom website?}}'],
      paragraphs: [
        'Tools like Wix and Canva help you get a page online quickly, and for a test that may be enough. The limits show up later: the template is the same as thousands of other sites, loading on mobile tends to be slow and what you can tune for Google is capped by what the tool allows.',
        'A custom website starts from your business, not from a template. Each page is designed around what your client is looking for, the code is lean so it opens fast on mobile data, and technical SEO comes set up. And you talk to the person who built it, not to generic support.',
      ],
    },
    kinds: {
      title: ['What kind of website', '{{do you need?}}'],
      items: [
        { title: 'Business website', text: 'A few pages that present the company or professional: who you are, what you do, past work and how to get in touch.' },
        { title: 'Landing page', text: 'A single, to-the-point page designed to turn visits into contacts. Ideal for ads, launches and campaigns.' },
        { title: 'Website for freelancers', text: 'Your name in the address, your photos, your services and your own identity, instead of a profile that looks like everyone else’s.' },
      ],
    },
    deliver: {
      title: ['What comes', 'with {{every website}}'],
      items: [
        'Design built from scratch, with your brand',
        'Mobile version designed first',
        'Fast loading, measured before delivery',
        'Technical SEO: titles, descriptions, sitemap and structured data',
        'WhatsApp and contact options always at hand',
        'Privacy policy and data-protection care (LGPD)',
        'Published on your domain, with HTTPS',
        'Support during the first days online',
      ],
    },
    projects: { title: ['Some websites', '{{I have built}}'], categories: ['site', 'landing'] },
    faq: [
      {
        q: 'How much does a website cost?',
        a: 'It depends on the number of pages, the content you already have (copy, photos, logo) and the integrations. A landing page usually costs less than a multi-page business website. After a quick conversation, I send a fixed quote with what is included and the timeline.',
      },
      {
        q: 'How long does it take?',
        a: 'The timeline depends on the size of the website and is set in the quote, before we start. Along the way you follow each step and approve the first version before it goes live.',
      },
      {
        q: 'Do you work remotely?',
        a: 'Yes. The whole process runs online, over video calls, WhatsApp and email, so your location makes no difference.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every website ships with technical SEO set up and is submitted to Google. Reaching the top positions also depends on content, competition and time. At delivery, I explain the next steps, such as setting up your Google Business Profile.',
      },
      {
        q: 'Do I need a domain and hosting first?',
        a: 'No. If you do not have one yet, I help you register the domain (for example, yourname.com) and take care of publishing.',
      },
      {
        q: 'Can I update the website later?',
        a: 'Yes. Adjustments, new pages and new content can be arranged separately, as maintenance, after delivery.',
      },
    ],
  },
  {
    key: 'systems',
    route: 'systems',
    name: 'Web systems and apps',
    serviceType: 'Custom software development',
    icon: icons.systems,
    metaTitle: 'Custom Web App and Systems Development | Guilherme Porto',
    metaDescription:
      'Custom web systems and web apps: dashboards, platforms and internal tools that bring orders, inventory, clients and finances together in one place.',
    eyebrow: 'Web systems and web apps',
    title: ['Custom web systems', 'and {{web apps}}'],
    lead: 'I build web systems and web apps for businesses that have outgrown spreadsheets: everything in one place, available on desktop and mobile, shaped around the way your operation actually works.',
    whatsapp: 'Hi Guilherme! I would like a quote for a custom system.',
    audience: {
      title: ['When a system', '{{makes sense}}'],
      items: [
        {
          icon: 'solar:document-text-bold-duotone',
          title: 'The spreadsheet became the system',
          text: 'Several spreadsheets, different versions and nobody knows which one is right. Every change depends on one person.',
        },
        {
          icon: 'solar:chat-round-dots-bold-duotone',
          title: 'Information lives in chat apps',
          text: 'Orders, quotes and agreements get lost in conversations, and finding the history becomes a hunt.',
        },
        {
          icon: 'solar:link-broken-bold-duotone',
          title: 'Your systems do not talk',
          text: 'The same information is typed into two or three places, and mistakes only show up at the end of the month.',
        },
      ],
    },
    kinds: {
      title: ['What we can', '{{build}}'],
      items: [
        { title: 'Management systems', text: 'Inventory, orders, work orders, scheduling and finances in a system built around your process, with per-user access.' },
        { title: 'Platforms and portals', text: 'SaaS platforms, client areas and partner portals, with login, permissions and the history of every interaction.' },
        { title: 'Web apps', text: 'Apps that open in the browser and can be installed on the phone’s home screen, without depending on the app stores.' },
      ],
    },
    deliver: {
      title: ['What comes', 'with {{every system}}'],
      items: [
        'Screens designed from your process',
        'Login and permissions by user role',
        'Works on desktop and mobile',
        'Integrations with the tools you already use, when they offer an API',
        'Dashboards and reports with your business numbers',
        'Cloud hosting set up',
        'Documentation and handover of access',
        'Support during the first days of use',
      ],
    },
    projects: { title: ['Systems', '{{I have built}}'], categories: ['saas', 'sistema'] },
    faq: [
      {
        q: 'How much does a custom system cost?',
        a: 'It depends on the number of screens, the process rules and the integrations. We start with a diagnosis of what needs to be ready first; from there, I send a fixed quote with scope and timeline.',
      },
      {
        q: 'Do you build apps for Android and iPhone?',
        a: 'I build web apps: they run in the phone and desktop browser and can be installed on the home screen, without going through the app stores. If your project needs to be on the App Store or Google Play, we assess that together in the diagnosis.',
      },
      {
        q: 'Can it integrate with the tools I already use?',
        a: 'In most cases, yes, when the tool you use offers an API or data export. I check this in the diagnosis, before closing the scope.',
      },
      {
        q: 'Can I start small and grow later?',
        a: 'Yes, and it is usually the best path: a first version with the essentials live and in real use, with the next features defined from that usage.',
      },
      {
        q: 'How long does it take?',
        a: 'The timeline depends on the scope and is set in the quote. You follow progress and test the screens throughout development, not only at the end.',
      },
    ],
  },
  {
    key: 'automation',
    route: 'automation',
    name: 'AI automation',
    serviceType: 'Business process automation',
    icon: icons.automation,
    metaTitle: 'AI Process Automation for Businesses | Guilherme Porto',
    metaDescription:
      'AI and RPA process automation for businesses: bots and AI agents that fill in, check, connect systems and notify you, with every run logged.',
    eyebrow: 'Automations and AI agents',
    title: ['Process automation', 'with {{AI}}'],
    lead: 'Repetitive tasks become automatic routines: bots that read, fill in, check and notify, and AI agents that organize information. You follow every run and only step in when a decision is needed.',
    whatsapp: 'Hi Guilherme! I would like to automate a process in my business.',
    audience: {
      title: ['Signs that a process', 'can be {{automated}}'],
      items: [
        { icon: 'solar:copy-bold-duotone', title: 'Copy and paste between systems', text: 'Someone spends hours moving data from one system, portal or spreadsheet to another.' },
        { icon: 'solar:chart-2-bold-duotone', title: 'Reports built by hand', text: 'Every week someone gathers numbers from several places to build the same report.' },
        {
          icon: 'solar:refresh-circle-bold-duotone',
          title: 'Repeated tasks in web portals',
          text: 'Issuing, downloading, checking and sending documents the same way every time, with the risk of missing a step.',
        },
      ],
    },
    kinds: {
      title: ['What can be', '{{automated}}'],
      items: [
        { title: 'Bots (RPA)', text: 'Bots that operate portals and systems the way a person would: they log in, fill in, check and download, on schedule.' },
        { title: 'System integrations', text: 'Data flows from one system to another through APIs, with no double typing and no spreadsheet in between.' },
        { title: 'AI agents', text: 'AI that reads documents and messages, classifies them, extracts the data and routes it to whoever needs to decide.' },
      ],
    },
    deliver: {
      title: ['How every', '{{automation}} is delivered'],
      items: [
        'Every processed item logged, with a status',
        'Automatic alert when something fails',
        'Out-of-rule cases set aside for human review',
        'Limited retries, without repeating the error',
        'Passwords kept in a vault, never in the code',
        'Report of what was done in each run',
        'Documentation of the flow and how to run it',
        'Support during the first runs',
      ],
    },
    projects: { title: [], categories: [] },
    faq: [
      {
        q: 'Which processes can be automated?',
        a: 'Those with clear rules and digital data: data entry, reconciliations, issuing and downloading documents, reports, integrations between systems and repetitive tasks in web portals. In the diagnosis, we check whether the process is ready to automate or should be adjusted first.',
      },
      {
        q: 'Will automation replace my team?',
        a: 'It takes the repetitive work off the table. Your team focuses on the cases that need analysis and decisions, which the automation sets aside and routes to them.',
      },
      {
        q: 'What if the system changes or the automation fails?',
        a: 'Every automation logs what it did and alerts you when something goes wrong, so failures never go unnoticed. Changes in the automated system are handled as maintenance, arranged separately.',
      },
      {
        q: 'Is my data safe?',
        a: 'The automation accesses only what the task needs, passwords are kept in a vault and personal data never shows up in logs or alerts, in line with Brazil’s LGPD.',
      },
      {
        q: 'How much does it cost to automate a process?',
        a: 'It depends on how many systems are involved and how many exceptions the process has. After the diagnosis, I send a fixed quote with scope and timeline.',
      },
    ],
  },
]

export const services: Record<Lang, ServicePage[]> = { pt, en }

export const serviceByKey = (lang: Lang, key: ServiceKey) => services[lang].find((s) => s.key === key)!
