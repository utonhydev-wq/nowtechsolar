import { COMPANY_INFO } from './companyData';

export type RouteId =
  | 'home'
  | 'comercial'
  | 'industrial'
  | 'residencial'
  | 'projetos'
  | 'sobre'
  | 'contato';

export interface SeoRouteMeta {
  id: RouteId;
  path: string;
  title: string;
  description: string;
  canonical: string;
  breadcrumbLabel: string;
  ogType: 'website';
  serviceSchema?: {
    name: string;
    serviceType: string;
    description: string;
    audienceType: string;
  };
}

export const SITE_URL = 'https://nowtechsolar.vercel.app';
export const OG_IMAGE_URL =
  'https://i.postimg.cc/QNJV33p7/file-000000008e80820eb620b5d043fe024d.png';

export const SEO_ROUTES: Record<RouteId, SeoRouteMeta> = {
  home: {
    id: 'home',
    path: '/',
    title: 'NowTech Solar | Energia Solar para Empresas em Pernambuco',
    description:
      'A NowTech Solar oferece soluções em energia solar para empresas e residências em Recife, Jaboatão dos Guararapes e região. Solicite seu orçamento e reduza seus custos com energia.',
    canonical: `${SITE_URL}/`,
    breadcrumbLabel: 'Início',
    ogType: 'website',
  },
  comercial: {
    id: 'comercial',
    path: '/solucoes-comerciais',
    title: 'Energia Solar Comercial em Recife e PE | NowTech Solar',
    description:
      'Energia solar comercial para supermercados, restaurantes, frigoríficos e empresas em Recife e Jaboatão dos Guararapes. Reduza até 95% na conta de luz.',
    canonical: `${SITE_URL}/solucoes-comerciais`,
    breadcrumbLabel: 'Soluções Comerciais',
    ogType: 'website',
    serviceSchema: {
      name: 'Energia Solar Comercial e Empresarial',
      serviceType: 'Instalação de Sistemas Fotovoltaicos Comerciais',
      description:
        'Projetos e instalação de sistemas fotovoltaicos comerciais para supermercados, restaurantes, frigoríficos, galpões e comércios em Recife, Jaboatão dos Guararapes e Pernambuco.',
      audienceType: 'Supermercados, Restaurantes, Frigoríficos, Comércios e Empresas',
    },
  },
  industrial: {
    id: 'industrial',
    path: '/solucoes-industriais',
    title: 'Energia Solar Industrial em Pernambuco | NowTech Solar',
    description:
      'Projetos de energia solar industrial para fábricas, galpões e frigoríficos em Pernambuco. Reduza custos operacionais com engenharia fotovoltaica.',
    canonical: `${SITE_URL}/solucoes-industriais`,
    breadcrumbLabel: 'Soluções Industriais',
    ogType: 'website',
    serviceSchema: {
      name: 'Energia Solar Industrial e Fornecimento Elétrico',
      serviceType: 'Instalação de Sistemas Fotovoltaicos Industriais',
      description:
        'Sistemas solares fotovoltaicos de alta eficiência para indústrias, fábricas, galpões logísticos e frigoríficos em Pernambuco, além de fornecimento de materiais elétricos.',
      audienceType: 'Indústrias, Fábricas, Frigoríficos e Galpões Logísticos',
    },
  },
  residencial: {
    id: 'residencial',
    path: '/solucoes-residenciais',
    title: 'Energia Solar Residencial em Recife e PE | NowTech Solar',
    description:
      'Instalação de energia solar residencial em Recife, Jaboatão dos Guararapes e PE. Economize até 95% na conta de energia com garantia de até 25 anos.',
    canonical: `${SITE_URL}/solucoes-residenciais`,
    breadcrumbLabel: 'Soluções Residenciais',
    ogType: 'website',
    serviceSchema: {
      name: 'Instalação Residencial de Painéis Solares',
      serviceType: 'Instalação de Sistemas Fotovoltaicos Residenciais',
      description:
        'Instalação residencial de sistemas fotovoltaicos em casas e condomínios em Recife, Jaboatão dos Guararapes e Pernambuco com economia de até 95% na conta de luz.',
      audienceType: 'Proprietários de Residências e Condomínios',
    },
  },
  projetos: {
    id: 'projetos',
    path: '/projetos-e-instalacoes',
    title: 'Projetos e Instalações Fotovoltaicas | NowTech Solar',
    description:
      'Conheça projetos e instalações de sistemas fotovoltaicos da NowTech Solar em Recife, Jaboatão dos Guararapes e Pernambuco com homologação completa.',
    canonical: `${SITE_URL}/projetos-e-instalacoes`,
    breadcrumbLabel: 'Projetos e Instalações',
    ogType: 'website',
    serviceSchema: {
      name: 'Engenharia e Instalação de Sistemas Fotovoltaicos',
      serviceType: 'Projeto, Homologação e Instalação Fotovoltaica',
      description:
        'Desenvolvimento de projeto personalizado, fornecimento de inversores homologados, quadros de proteção CA/CC e instalação completa de sistemas fotovoltaicos em Pernambuco.',
      audienceType: 'Empresas, Indústrias e Residências em Pernambuco',
    },
  },
  sobre: {
    id: 'sobre',
    path: '/sobre-a-nowtech',
    title: 'Sobre a NowTech Solar | Empresa de Energia Solar em PE',
    description:
      'Conheça a NowTech Solar, empresa de energia solar em Pernambuco com sede em Jaboatão dos Guararapes, nossa missão, visão e equipe de liderança.',
    canonical: `${SITE_URL}/sobre-a-nowtech`,
    breadcrumbLabel: 'Sobre a NowTech Solar',
    ogType: 'website',
  },
  contato: {
    id: 'contato',
    path: '/contato-e-orcamento',
    title: 'Contato e Orçamento de Energia Solar | NowTech Solar',
    description:
      'Solicite orçamento de energia solar em Recife, Jaboatão dos Guararapes e Pernambuco. Fale com a NowTech Solar pelo WhatsApp (81) 99601-3352 ou e-mail.',
    canonical: `${SITE_URL}/contato-e-orcamento`,
    breadcrumbLabel: 'Contato e Orçamento',
    ogType: 'website',
  },
};

export const ALL_SEO_ROUTES: SeoRouteMeta[] = Object.values(SEO_ROUTES);

export function normalizePathname(pathname: string): string {
  if (!pathname) return '/';
  const cleaned = pathname.replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned;
}

export function resolveRouteFromPath(pathname: string): SeoRouteMeta {
  const normalized = normalizePathname(pathname);
  const match = ALL_SEO_ROUTES.find((r) => r.path === normalized);
  return match ?? SEO_ROUTES.home;
}

export function buildStructuredDataGraph(route: SeoRouteMeta) {
  const organizationId = `${SITE_URL}/#organization`;
  const localBusinessId = `${SITE_URL}/#localbusiness`;

  const sameAs = [
    COMPANY_INFO.instagramUrl,
    COMPANY_INFO.youtubeUrl,
    COMPANY_INFO.tiktokUrl,
  ];

  const areaServed = [
    { '@type': 'City', name: 'Recife' },
    { '@type': 'City', name: 'Jaboatão dos Guararapes' },
    { '@type': 'State', name: 'Pernambuco' },
  ];

  const organizationNode = {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'NowTech Solar',
    alternateName: 'NowTech Energia Solar',
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/nowtech_logo_original.png`,
    email: COMPANY_INFO.email,
    telephone: '+55-81-99601-3352',
    founder: COMPANY_INFO.founders.map((f) => ({
      '@type': 'Person',
      name: f.name,
      jobTitle: f.role,
    })),
    sameAs,
  };

  const localBusinessNode = {
    '@type': 'LocalBusiness',
    '@id': localBusinessId,
    name: 'NowTech Solar',
    alternateName: 'NowTech Energia Solar',
    description:
      'Empresa de energia solar em Pernambuco especializada em projetos e instalação de sistemas fotovoltaicos residenciais, comerciais e industriais em Recife, Jaboatão dos Guararapes e região.',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/nowtech_commercial_cover.png`,
    logo: `${SITE_URL}/nowtech_logo_original.png`,
    telephone: '+55-81-99601-3352',
    email: COMPANY_INFO.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Av. Barreto de Menezes, 865 - Guararapes',
      addressLocality: 'Jaboatão dos Guararapes',
      addressRegion: 'PE',
      addressCountry: 'BR',
    },
    areaServed,
    hasMap: COMPANY_INFO.mapsUrl,
    parentOrganization: { '@id': organizationId },
    sameAs,
  };

  const webPageNode = {
    '@type': 'WebPage',
    '@id': `${route.canonical}#webpage`,
    url: route.canonical,
    name: route.title,
    description: route.description,
    inLanguage: 'pt-BR',
    isPartOf: {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: 'NowTech Solar',
      publisher: { '@id': organizationId },
    },
    about: { '@id': localBusinessId },
  };

  const graph: Record<string, unknown>[] = [
    organizationNode,
    localBusinessNode,
    webPageNode,
  ];

  if (route.id === 'home') {
    graph.push({
      '@type': 'Service',
      '@id': `${SITE_URL}/#service-catalog`,
      name: 'Instalação de Sistemas Fotovoltaicos em Pernambuco',
      serviceType: 'Energia Solar Residencial, Comercial e Industrial',
      provider: { '@id': localBusinessId },
      areaServed,
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Soluções NowTech Energia Solar',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Instalação Residencial de Painéis Solares',
              url: `${SITE_URL}/solucoes-residenciais`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Energia Solar Comercial para Empresas, Supermercados, Restaurantes e Frigoríficos',
              url: `${SITE_URL}/solucoes-comerciais`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Energia Solar Industrial e Fornecimento de Materiais Elétricos',
              url: `${SITE_URL}/solucoes-industriais`,
            },
          },
        ],
      },
    });
  } else if (route.serviceSchema) {
    graph.push({
      '@type': 'Service',
      '@id': `${route.canonical}#service`,
      name: route.serviceSchema.name,
      serviceType: route.serviceSchema.serviceType,
      description: route.serviceSchema.description,
      provider: { '@id': localBusinessId },
      areaServed,
      audience: {
        '@type': 'Audience',
        audienceType: route.serviceSchema.audienceType,
      },
      url: route.canonical,
    });
  }

  if (route.id !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${route.canonical}#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Início',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.breadcrumbLabel,
          item: route.canonical,
        },
      ],
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
