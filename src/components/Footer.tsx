import React from 'react';
import { COMPANY_INFO } from '../data/companyData';
import { Instagram, Youtube, MessageCircle, MapPin, Phone, Mail, FileText, Sun } from 'lucide-react';
import { TikTokIcon } from './icons/TikTokIcon';

interface FooterProps {
  onOpenDeck: () => void;
  onNavigate?: (path: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenDeck, onNavigate }) => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-24 lg:pb-12 border-t border-sky-950">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand & Slogan Column */}
          <div className="md:col-span-1">
            <a
              href="/"
              onClick={(e) => onNavigate?.('/', e)}
              className="inline-flex items-center justify-center p-2.5 rounded-2xl bg-white border border-sky-800/40 mb-4 shadow-md overflow-hidden"
            >
              <img
                src="/regenerated_image_1791297333794.jpg"
                alt="Logotipo oficial NowTech Energia Solar em Jaboatão dos Guararapes, PE"
                width={93}
                height={96}
                loading="lazy"
                decoding="async"
                style={{ width: '93.439px', height: '96.439px' }}
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </a>
            <div className="text-lg font-bold text-white mb-2">
              {COMPANY_INFO.name}
            </div>
            <p className="text-slate-400 text-sm italic max-w-sm mb-6">
              "Energia inteligente para um futuro mais sustentável."
            </p>

            {/* Social Icons Bar */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-400 hover:text-white flex items-center justify-center transition-all duration-200 border border-emerald-500/30 hover:-translate-y-1 hover:shadow-md hover:shadow-emerald-500/20 active:translate-y-0"
                aria-label="WhatsApp NowTech"
              >
                <MessageCircle className="w-5 h-5" />
              </a>

              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-400 hover:text-white flex items-center justify-center transition-all duration-200 border border-rose-500/30 hover:-translate-y-1 hover:shadow-md hover:shadow-rose-500/20 active:translate-y-0"
                aria-label="Instagram NowTech"
              >
                <Instagram className="w-5 h-5" />
              </a>

              <a
                href={COMPANY_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white flex items-center justify-center transition-all duration-200 border border-red-500/30 hover:-translate-y-1 hover:shadow-md hover:shadow-red-500/20 active:translate-y-0"
                aria-label="YouTube NowTech"
              >
                <Youtube className="w-5 h-5" />
              </a>

              <a
                href={COMPANY_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-800/80 hover:bg-slate-900 text-slate-300 hover:text-white flex items-center justify-center transition-all duration-200 border border-slate-700 hover:border-slate-500 hover:-translate-y-1 hover:shadow-md hover:shadow-cyan-500/20 active:translate-y-0"
                aria-label="TikTok NowTech"
              >
                <TikTokIcon className="w-5 h-5" />
              </a>

              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-sky-600/20 hover:bg-sky-600 text-sky-400 hover:text-white flex items-center justify-center transition-all duration-200 border border-sky-500/30 hover:-translate-y-1 hover:shadow-md hover:shadow-sky-500/20 active:translate-y-0"
                aria-label="Localização no Google Maps"
              >
                <MapPin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Soluções Column */}
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Soluções Solares
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="/solucoes-comerciais"
                  onClick={(e) => onNavigate?.('/solucoes-comerciais', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Energia Solar Comercial
                </a>
              </li>
              <li>
                <a
                  href="/solucoes-industriais"
                  onClick={(e) => onNavigate?.('/solucoes-industriais', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Energia Solar Industrial
                </a>
              </li>
              <li>
                <a
                  href="/solucoes-residenciais"
                  onClick={(e) => onNavigate?.('/solucoes-residenciais', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Energia Solar Residencial
                </a>
              </li>
              <li>
                <a
                  href="/projetos-e-instalacoes"
                  onClick={(e) => onNavigate?.('/projetos-e-instalacoes', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Projetos e Instalações
                </a>
              </li>
            </ul>
          </div>

          {/* Institucional & Links Column */}
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Institucional
            </div>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <a
                  href="/"
                  onClick={(e) => onNavigate?.('/', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Página Inicial
                </a>
              </li>
              <li>
                <a
                  href="/sobre-a-nowtech"
                  onClick={(e) => onNavigate?.('/sobre-a-nowtech', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Sobre a NowTech Solar
                </a>
              </li>
              <li>
                <a
                  href="/contato-e-orcamento"
                  onClick={(e) => onNavigate?.('/contato-e-orcamento', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Contato e Orçamento
                </a>
              </li>
              <li>
                <a
                  href="/#simulador"
                  onClick={(e) => onNavigate?.('/#simulador', e)}
                  className="hover:text-orange-400 transition-colors"
                >
                  Simulador de Economia
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenDeck}
                  className="text-left text-orange-400 hover:text-orange-300 font-semibold flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Apresentação Comercial</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <div className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Contato Oficial
            </div>
            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`tel:+${COMPANY_INFO.phoneRaw}`} className="hover:text-white transition-colors">
                  {COMPANY_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors break-all">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Instagram className="w-4 h-4 text-rose-400 shrink-0" />
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {COMPANY_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 text-center sm:text-left">
          <div>
            © 2026 {COMPANY_INFO.name}. Todos os direitos reservados.
          </div>
          <div className="flex items-center gap-2">
            <span>Energia Solar em Recife, Jaboatão dos Guararapes e Pernambuco</span>
            <Sun className="w-3.5 h-3.5 text-orange-400" />
          </div>
        </div>
      </div>
    </footer>
  );
};
