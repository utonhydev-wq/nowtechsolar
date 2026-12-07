import React from 'react';
import {
  Eye,
  Target,
  Users,
  Check,
  Globe,
  Zap,
  ShieldCheck,
  ChevronRight,
  FileText,
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { SeoRouteMeta } from '../../data/seoRoutes';
import { PageNavProps, SubpageHero, RelatedLinksBlock } from './SolutionPages';
import { PostsCarousel } from '../PostsCarousel';
import { CasesShowcase } from '../CasesShowcase';
import { SavingsCalculator } from '../SavingsCalculator';
import { LocationSection } from '../LocationSection';

export const ProjetosPage: React.FC<PageNavProps & { route: SeoRouteMeta }> = ({
  route,
  onNavigate,
}) => {
  return (
    <>
      <SubpageHero
        route={route}
        badge="Engenharia & Homologação · PE"
        h1="Projetos e Instalação de Sistemas Fotovoltaicos em Pernambuco"
        subtitle="Acompanhe instalações reais executadas pela NowTech Solar em residências, comércios e empresas no Recife, Jaboatão dos Guararapes e Região Metropolitana."
        ctaText="Olá! Vi os projetos e instalações da NowTech Solar e gostaria de solicitar um projeto similar."
        onNavigate={onNavigate}
      />

      <section className="py-12 sm:py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-3">
              Destaques de Instalações em Pernambuco
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Registros oficiais de projetos fotovoltaicos com módulos de alta eficiência, inversores homologados e acabamento técnico certificado.
            </p>
          </div>
          <PostsCarousel />
        </div>
      </section>

      <CasesShowcase onNavigate={onNavigate} showPageLink={false} />

      <section className="py-14 px-4 bg-slate-50 border-t border-slate-200/80">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-6 text-center">
            Padrão Técnico de Instalação NowTech Solar
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-sky-900 text-white flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Inversores Homologados
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Utilização de inversores de ponta homologados junto à concessionária local, garantindo monitoramento em tempo real e segurança elétrica.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center mb-4">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Proteção CA/CC (Stringbox & DPS)
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Quadros de proteção com dispositivos contra surtos (DPS), disjuntores certificados e cabeamento solar dimensionado para longa vida útil.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4">
                <Globe className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                Homologação Completa
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Acompanhamento integral do processo de engenharia, parecer de acesso e vistoria junto à distribuidora de energia em Pernambuco.
              </p>
            </div>
          </div>
        </div>
      </section>

      <RelatedLinksBlock currentPath={route.path} onNavigate={onNavigate} />
    </>
  );
};

interface SobrePageProps extends PageNavProps {
  route: SeoRouteMeta;
  onOpenDeck: () => void;
}

export const SobrePage: React.FC<SobrePageProps> = ({
  route,
  onNavigate,
  onOpenDeck,
}) => {
  return (
    <>
      <SubpageHero
        route={route}
        badge="Institucional · NowTech Energia Solar"
        h1="Sobre a NowTech Solar — Empresa de Energia Solar em Pernambuco"
        subtitle="Com sede em Jaboatão dos Guararapes e atuação em Recife e todo o Nordeste, levamos energia solar acessível, honesta e inteligente para residências, comércios e indústrias."
        ctaText="Olá! Gostaria de conhecer mais sobre a NowTech Energia Solar e solicitar um atendimento."
        onNavigate={onNavigate}
      />

      <section className="py-14 sm:py-20 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 text-white rounded-3xl p-7 sm:p-10 shadow-2xl mb-12 border border-sky-900/60">
            <span className="inline-block text-xs font-extrabold text-orange-400 bg-orange-500/15 border border-orange-500/30 px-3 py-1 rounded-full uppercase tracking-wider mb-4">
              {COMPANY_INFO.introduction.badge}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
              Democratizando a Energia Solar em Pernambuco e no Nordeste
            </h2>
            <p className="text-slate-200 text-base sm:text-lg mb-4 leading-relaxed font-light">
              {COMPANY_INFO.introduction.lead}
            </p>
            <p className="text-sky-300 text-sm sm:text-base font-medium leading-relaxed mb-6">
              {COMPANY_INFO.introduction.objective}
            </p>

            <button
              onClick={onOpenDeck}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-sky-800/80 hover:bg-sky-700 px-4 py-2.5 rounded-xl border border-sky-600/50 transition-colors"
            >
              <FileText className="w-4 h-4 text-orange-400" />
              <span>Ver Apresentação Comercial Oficial</span>
              <ChevronRight className="w-4 h-4 text-orange-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
            <div className="bg-gradient-to-br from-orange-500/5 via-orange-500/10 to-transparent border border-orange-200/80 rounded-3xl p-7">
              <div className="w-12 h-12 rounded-2xl bg-orange-500 text-white flex items-center justify-center mb-5 shadow-lg shadow-orange-500/20">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Nossa Visão</h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {COMPANY_INFO.vision}
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-500/5 via-sky-500/10 to-transparent border border-sky-200/80 rounded-3xl p-7">
              <div className="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center mb-5 shadow-lg shadow-sky-600/20">
                <Target className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-bold text-slate-900 mb-3">Nossa Missão</h2>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {COMPANY_INFO.mission}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-12 mb-14">
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                <Users className="w-3.5 h-3.5 text-sky-600" />
                Liderança
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                Sócios Fundadores da NowTech Solar
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {COMPANY_INFO.founders.map((founder) => (
                <div
                  key={founder.name}
                  className="bg-slate-50 border border-slate-200/80 rounded-2xl p-6"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-sky-900 to-sky-700 text-white flex items-center justify-center font-bold text-xl shadow-md">
                      {founder.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900">{founder.name}</h3>
                      <span className="inline-block text-xs font-bold text-orange-600 bg-orange-100/80 px-2.5 py-0.5 rounded-full">
                        {founder.role}
                      </span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {founder.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-sky-950 text-white rounded-3xl p-7 sm:p-10 border border-emerald-800/40 shadow-xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
              Impacto Ambiental Positivo no Nordeste
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COMPANY_INFO.environmentalImpact.map((item) => (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5"
                >
                  <h3 className="text-emerald-400 font-bold text-sm mb-2 flex items-center gap-1.5">
                    <Check className="w-4 h-4 shrink-0" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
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

export const ContatoPage: React.FC<PageNavProps & { route: SeoRouteMeta }> = ({
  route,
  onNavigate,
}) => {
  return (
    <>
      <SubpageHero
        route={route}
        badge="Atendimento & Orçamentos · PE"
        h1="Contato e Orçamento de Energia Solar em Jaboatão dos Guararapes e Recife"
        subtitle="Fale diretamente com a equipe técnica e comercial da NowTech Solar. Simule sua economia ou solicite um orçamento personalizado para sua empresa ou residência."
        ctaText="Olá! Estou na página de Contato e Orçamento da NowTech Solar e gostaria de uma proposta."
        onNavigate={onNavigate}
      />

      <SavingsCalculator />
      <LocationSection onNavigate={onNavigate} showPageLink={false} />
      <RelatedLinksBlock currentPath={route.path} onNavigate={onNavigate} />
    </>
  );
};
