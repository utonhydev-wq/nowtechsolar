import React, { useState, useEffect, useCallback } from 'react';
import { HeaderNav } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { QuickBioLinks } from './components/QuickBioLinks';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { BenefitsSection } from './components/BenefitsSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SavingsCalculator } from './components/SavingsCalculator';
import { CasesShowcase } from './components/CasesShowcase';
import { CtaBanner } from './components/CtaBanner';
import { InstagramSection } from './components/InstagramSection';
import { LocationSection } from './components/LocationSection';
import { CommercialDeckModal } from './components/CommercialDeckModal';
import { MobileStickyBar } from './components/MobileStickyBar';
import { Footer } from './components/Footer';
import {
  ComercialPage,
  IndustrialPage,
  ResidencialPage,
} from './components/pages/SolutionPages';
import {
  ProjetosPage,
  SobrePage,
  ContatoPage,
} from './components/pages/CompanyPages';
import {
  resolveRouteFromPath,
  normalizePathname,
  buildStructuredDataGraph,
} from './data/seoRoutes';

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [deckModalOpen, setDeckModalOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (initialPath) return normalizePathname(initialPath);
    if (typeof window !== 'undefined') {
      return normalizePathname(window.location.pathname);
    }
    return '/';
  });

  const activeRoute = resolveRouteFromPath(currentPath);

  // Sync browser back/forward history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync document head metadata and Schema.org JSON-LD during SPA transitions
  useEffect(() => {
    document.title = activeRoute.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', activeRoute.description);
    setMeta('meta[property="og:url"]', activeRoute.canonical);
    setMeta('meta[property="og:title"]', activeRoute.title);
    setMeta('meta[property="og:description"]', activeRoute.description);
    setMeta('meta[name="twitter:title"]', activeRoute.title);
    setMeta('meta[name="twitter:description"]', activeRoute.description);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', activeRoute.canonical);
    }

    const ldScript = document.getElementById('nowtech-jsonld');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(buildStructuredDataGraph(activeRoute));
    }
  }, [activeRoute]);

  const handleNavigate = useCallback(
    (targetHref: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
      if (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
      }

      const [rawPath, hashPart] = targetHref.split('#');
      const nextPath = normalizePathname(rawPath || '/');

      if (nextPath !== currentPath) {
        window.history.pushState({}, '', targetHref);
        setCurrentPath(nextPath);
      }

      if (hashPart) {
        window.setTimeout(() => {
          const targetEl = document.getElementById(hashPart);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth' });
          }
        }, 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  const scrollToCalculator = () => {
    const el = document.getElementById('simulador');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      {/* Top Bar Navigation */}
      <HeaderNav
        onOpenDeck={() => setDeckModalOpen(true)}
        currentPath={activeRoute.path}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activeRoute.id === 'home' && (
          <>
            {/* 1. Hero / Topo */}
            <HeroSection onOpenDeck={() => setDeckModalOpen(true)} />

            {/* Quick Instagram Bio Links Card */}
            <QuickBioLinks
              onOpenDeck={() => setDeckModalOpen(true)}
              onScrollToCalculator={scrollToCalculator}
            />

            {/* 3. Nossas Soluções / Serviços */}
            <ServicesSection onNavigate={handleNavigate} />

            {/* 4. Por que escolher a NowTech? & Impacto Positivo */}
            <BenefitsSection />

            {/* 5. Como Funciona? */}
            <HowItWorksSection />

            {/* Interactive Solar Savings Simulator */}
            <SavingsCalculator />

            {/* Cases de Sucesso & Engenharia Fotovoltaica */}
            <CasesShowcase onNavigate={handleNavigate} />

            {/* 2. Sobre a NowTech & Sócios Fundadores */}
            <AboutSection
              onOpenDeck={() => setDeckModalOpen(true)}
              onNavigate={handleNavigate}
            />

            {/* 6. Chamada para Orçamento de Destaque */}
            <CtaBanner />

            {/* 7. Instagram Section */}
            <InstagramSection />

            {/* 8. Localização / Onde Estamos */}
            <LocationSection onNavigate={handleNavigate} />
          </>
        )}

        {activeRoute.id === 'comercial' && (
          <ComercialPage route={activeRoute} onNavigate={handleNavigate} />
        )}

        {activeRoute.id === 'industrial' && (
          <IndustrialPage route={activeRoute} onNavigate={handleNavigate} />
        )}

        {activeRoute.id === 'residencial' && (
          <ResidencialPage route={activeRoute} onNavigate={handleNavigate} />
        )}

        {activeRoute.id === 'projetos' && (
          <ProjetosPage route={activeRoute} onNavigate={handleNavigate} />
        )}

        {activeRoute.id === 'sobre' && (
          <SobrePage
            route={activeRoute}
            onNavigate={handleNavigate}
            onOpenDeck={() => setDeckModalOpen(true)}
          />
        )}

        {activeRoute.id === 'contato' && (
          <ContatoPage route={activeRoute} onNavigate={handleNavigate} />
        )}
      </main>

      {/* 12. Rodapé */}
      <Footer onOpenDeck={() => setDeckModalOpen(true)} onNavigate={handleNavigate} />

      {/* 11. Botão Fixo no Celular (Mobile Sticky WhatsApp) */}
      <MobileStickyBar />

      {/* 9. Apresentação Comercial Modal ("CONHEÇA A NOWTECH") */}
      <CommercialDeckModal
        isOpen={deckModalOpen}
        onClose={() => setDeckModalOpen(false)}
      />
    </div>
  );
}
