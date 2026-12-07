import React from 'react';
import {
  Building2,
  Factory,
  Home,
  Sun,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  TrendingDown,
  Zap,
  ChevronRight,
  MessageCircle,
  Store,
  Utensils,
  Snowflake,
  Wrench,
  MapPin,
} from 'lucide-react';
import { COMPANY_INFO, getRandomQuoteWhatsAppUrl } from '../../data/companyData';
import { SeoRouteMeta } from '../../data/seoRoutes';

export interface PageNavProps {
  onNavigate: (path: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

interface SubpageHeroProps extends PageNavProps {
  route: SeoRouteMeta;
  badge: string;
  h1: string;
  subtitle: string;
  ctaLabel?: string;
  ctaText?: string;
}

export const SubpageHero: React.FC<SubpageHeroProps> = ({
  route,
  badge,
  h1,
  subtitle,
  ctaLabel = 'SOLICITAR ORÇAMENTO PELO WHATSAPP',
  ctaText,
  onNavigate,
}) => {
  return (
    <section className="relative pt-28 sm:pt-32 pb-14 sm:pb-18 overflow-hidden bg-gradient-to-b from-slate-950 via-sky-950 to-slate-900 text-white">
      <div className="absolute inset-0 bg-circuit-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-tr from-sky-500/15 via-orange-500/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        {/* HTML Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-300">
            <li>
              <a
                href="/"
                onClick={(e) => onNavigate('/', e)}
                className="hover:text-orange-400 transition-colors font-medium"
              >
                Início
              </a>
            </li>
            <li aria-hidden="true" className="text-slate-500">
              <ChevronRight className="w-3.5 h-3.5" />
            </li>
            <li className="text-orange-400 font-semibold" aria-current="page">
              {route.breadcrumbLabel}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-300 bg-orange-500/10 border border-orange-500/30 px-3 py-1 rounded-full uppercase tracking-wider mb-4">
            <Sun className="w-3.5 h-3.5 text-orange-400" />
            <span>{badge}</span>
          </div>

          <h1
            className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-5 leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {h1}
          </h1>

          <p className="text-base sm:text-xl text-slate-300 mb-8 leading-relaxed">
            {subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={getRandomQuoteWhatsAppUrl(ctaText)}
              onClick={(e) => {
                e.currentTarget.href = getRandomQuoteWhatsAppUrl(ctaText);
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 rounded-2xl shadow-xl shadow-orange-500/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="/contato-e-orcamento"
              onClick={(e) => onNavigate('/contato-e-orcamento', e)}
              className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-sky-200 bg-sky-950/70 hover:bg-sky-900/80 border border-sky-700/60 rounded-2xl transition-colors"
            >
              <span>Simular Economia</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

interface RelatedLinksBlockProps extends PageNavProps {
  currentPath: string;
}

export const RelatedLinksBlock: React.FC<RelatedLinksBlockProps> = ({
  currentPath,
  onNavigate,
}) => {
  const allPages = [
    {
      path: '/solucoes-comerciais',
      title: 'Energia Solar Comercial',
      desc: 'Para supermercados, restaurantes, frigoríficos e comércios em Recife e PE.',
    },
    {
      path: '/solucoes-industriais',
      title: 'Energia Solar Industrial',
      desc: 'Sistemas fotovoltaicos para fábricas, galpões e alto consumo em Pernambuco.',
    },
    {
      path: '/solucoes-residenciais',
      title: 'Energia Solar Residencial',
      desc: 'Economia de até 95% na conta de luz para casas e condomínios.',
    },
    {
      path: '/projetos-e-instalacoes',
      title: 'Projetos e Instalações',
      desc: 'Cases reais, inversores homologados e etapas de engenharia.',
    },
    {
      path: '/sobre-a-nowtech',
      title: 'Sobre a NowTech Solar',
      desc: 'Nossa história em Jaboatão dos Guararapes, missão, visão e liderança.',
    },
    {
      path: '/contato-e-orcamento',
      title: 'Contato e Orçamento',
      desc: 'Atendimento em Recife, Jaboatão dos Guararapes e todo o Nordeste.',
    },
  ].filter((p) => p.path !== currentPath);

  return (
    <section className="py-14 px-4 bg-white border-t border-slate-200/80">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <div className="text-xs font-bold text-sky-800 uppercase tracking-wider mb-1">
            Navegação Relacionada
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explore Outras Soluções da NowTech Solar
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {allPages.map((item) => (
            <a
              key={item.path}
              href={item.path}
              onClick={(e) => onNavigate(item.path, e)}
              className="group bg-slate-50 hover:bg-white border border-slate-200/90 hover:border-orange-300 rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                <h3 className="text-base font-bold text-slate-900 group-hover:text-orange-600 transition-colors mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-800 group-hover:text-orange-600">
                <span>Acessar página</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ComercialPage: React.FC<PageNavProps & { route: SeoRouteMeta }> = ({
  route,
  onNavigate,
}) => {
  const sectors = [
    {
      icon: <Store className="w-6 h-6" />,
      title: 'Energia Solar para Supermercados',
      desc: 'Supermercados operam com ilhas de congelados, balcões refrigerados, iluminação intensa e climatização durante todo o dia. A instalação de sistemas fotovoltaicos compensa diretamente o pico diurno de consumo, reduzindo um dos maiores custos fixos do varejo em Recife e Jaboatão dos Guararapes.',
    },
    {
      icon: <Utensils className="w-6 h-6" />,
      title: 'Energia Solar para Restaurantes',
      desc: 'Restaurantes, bares e cozinhas comerciais enfrentam tarifas elevadas com câmaras frias, exaustão, freezers e ar-condicionado. Com a energia solar comercial da NowTech Solar, seu restaurante ganha previsibilidade de caixa e protege a margem operacional contra reajustes tarifários.',
    },
    {
      icon: <Snowflake className="w-6 h-6" />,
      title: 'Energia Solar para Frigoríficos',
      desc: 'Frigoríficos e distribuidoras de alimentos exigem refrigeração ininterrupta. Dimensionamos projetos fotovoltaicos sob medida para cargas térmicas elevadas em Pernambuco, com quadros de proteção CA/CC homologados e geração limpa de alto desempenho.',
    },
  ];

  return (
    <>
      <SubpageHero
        route={route}
        badge="Energia Solar Comercial · Pernambuco"
        h1="Energia Solar Comercial para Empresas em Recife, Jaboatão e Pernambuco"
        subtitle="Reduza os custos fixos operacionais do seu negócio com sistemas fotovoltaicos projetados para supermercados, restaurantes, frigoríficos, lojas e escritórios comerciais."
        ctaText="Olá! Gostaria de solicitar um orçamento de Energia Solar Comercial com a NowTech Solar para minha empresa."
        onNavigate={onNavigate}
      />

      <section className="py-14 sm:py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="max-w-3xl mb-12">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-4">
              Segmentos Comerciais Atendidos em Pernambuco
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Como empresa de energia solar em Pernambuco com atuação em Recife, Jaboatão dos Guararapes e toda a Região Metropolitana, a NowTech Solar desenvolve projetos comerciais adaptados à curva real de consumo de cada estabelecimento.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {sectors.map((s) => (
              <div
                key={s.title}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-lg transition-all duration-200"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-600 to-sky-800 text-white flex items-center justify-center mb-5 shadow-md">
                  {s.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-7 sm:p-10 shadow-xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="text-xs font-bold text-orange-400 uppercase tracking-wider mb-2">
                Vantagens Estratégicas
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">
                Por que investir em Energia Solar Comercial com a NowTech Solar?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Além da economia de até 95% na conta de luz, sua empresa conquista proteção contra bandeiras tarifárias, retorno acelerado do investimento e posicionamento sustentável diante de clientes e parceiros.
              </p>
            </div>
            <div className="space-y-3">
              {[
                'Análise detalhada do histórico de consumo em kWh da sua empresa',
                'Projeto de engenharia personalizado para telhados comerciais ou lajes',
                'Instalação segura de sistemas fotovoltaicos com homologação na concessionária',
                'Atendimento técnico presencial em Recife, Jaboatão dos Guararapes e Nordeste',
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 bg-white/5 border border-white/10 rounded-xl p-3.5 text-sm text-slate-200"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedLinksBlock currentPath={route.path} onNavigate={onNavigate} />
    </>
  );
};

export const IndustrialPage: React.FC<PageNavProps & { route: SeoRouteMeta }> = ({
  route,
  onNavigate,
}) => {
  return (
    <>
      <SubpageHero
        route={route}
        badge="Energia Solar Industrial · Pernambuco"
        h1="Energia Solar Industrial para Fábricas, Galpões e Frigoríficos em PE"
        subtitle="Sistemas fotovoltaicos de alta capacidade e fornecimento de materiais elétricos para reduzir custos operacionais e garantir previsibilidade energética na indústria."
        ctaText="Olá! Gostaria de falar com a NowTech Solar sobre um projeto de Energia Solar Industrial em Pernambuco."
        onNavigate={onNavigate}
      />

      <section className="py-14 sm:py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-sky-900 text-white flex items-center justify-center mb-5">
                <Factory className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                Engenharia para Demandas Elevadas
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dimensionamento preciso para fábricas, centros logísticos, galpões industriais e frigoríficos que operam com maquinário pesado, motores e sistemas de climatização industrial em Pernambuco.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                Inversores e Proteção CA/CC
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Trabalhamos com inversores homologados de alto desempenho, quadros de proteção elétrica CA/CC (Stringbox), dispositivos DPS e disjuntores certificados no padrão da concessionária.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">
                Fornecimento de Materiais Elétricos
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Além da instalação completa de sistemas fotovoltaicos, a NowTech Solar fornece materiais elétricos de alta qualidade e pronta entrega para integradores e instaladores parceiros.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200/90 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
              Como Conduzimos Seu Projeto Industrial em 5 Etapas
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mb-8 max-w-3xl">
              Do levantamento inicial de carga elétrica à homologação na concessionária, nossa equipe técnica em Jaboatão dos Guararapes e Recife acompanha cada fase com rigor.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {COMPANY_INFO.processStages.map((stage) => (
                <div
                  key={stage.step}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-200/80"
                >
                  <div className="text-xl font-black font-mono text-orange-500 mb-2">
                    {stage.step}
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900 mb-1.5">
                    {stage.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedLinksBlock currentPath={route.path} onNavigate={onNavigate} />
    </>
  );
};

export const ResidencialPage: React.FC<PageNavProps & { route: SeoRouteMeta }> = ({
  route,
  onNavigate,
}) => {
  return (
    <>
      <SubpageHero
        route={route}
        badge="Energia Solar Residencial · Recife e Jaboatão"
        h1="Energia Solar Residencial em Recife, Jaboatão dos Guararapes e PE"
        subtitle="Transforme o telhado da sua casa em fonte de economia de até 95% na conta de luz com sistemas fotovoltaicos silenciosos, duráveis e valorização imediata do imóvel."
        ctaText="Olá! Gostaria de solicitar um orçamento de Energia Solar Residencial com a NowTech Solar."
        onNavigate={onNavigate}
      />

      <section className="py-14 sm:py-20 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-3xl p-6 border border-orange-200/80 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center mb-4">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Economia de até 95%
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Use ar-condicionado e eletrodomésticos com tranquilidade, reduzindo drasticamente as despesas mensais com energia elétrica em Recife e região.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-sky-700 text-white flex items-center justify-center mb-4">
                <Home className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Instalação Segura no Telhado
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fixação estrutural em alumínio anticorrosivo para telhados cerâmicos, metálicos e lajes de casas térreas, sobrados e condomínios.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                <Wrench className="w-6 h-6" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 mb-2">
                Durabilidade de 25+ Anos
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sistema silencioso com monitoramento via aplicativo, garantia estendida e baixíssimo custo de manutenção ao longo dos anos.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-sm">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-3">
              Como Funciona a Energia Solar na Sua Casa
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mb-8">
              Entenda passo a passo como os painéis fotovoltaicos geram economia real e créditos de energia para sua residência.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {COMPANY_INFO.howSolarWorks.map((item) => (
                <div
                  key={item.step}
                  className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80"
                >
                  <span className="inline-block text-xs font-mono font-bold text-orange-600 bg-orange-100 px-2 py-0.5 rounded mb-3">
                    Etapa {item.step}
                  </span>
                  <h3 className="text-base font-bold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <RelatedLinksBlock currentPath={route.path} onNavigate={onNavigate} />
    </>
  );
};
