import {measure} from '../utils/measurement';
import React from 'react';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { trackWhatsAppClick } from '../utils/analytics';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    onNavigate(path, hash);
  };

  return (
    <footer className="border-t border-[#F2F2F2]/10 bg-[#090807] py-14 text-[#F2F2F2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
          {/* Left Institutional Area with Official Sabor dos Corações Logo */}
          <div className="md:col-span-5 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/', '#topo')}
              aria-label="Sabor dos Corações — Voltar ao topo"
              className="inline-block rounded-md focus-visible:outline-2"
            >
              <BrandMark size="footer" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#F2F2F2]/68">
              {OFFICIAL_CHANNELS.legalTitle}. Fornecimento direto de massas de pastel e pão de queijo congelado para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#F2F2F2]/50">
              Navegação
            </h3>
            <ul className="space-y-2 text-[#F2F2F2]/75">
              <li>
                <a
                  href="/#produtos"
                  onClick={(e) => handleLink(e, '/', '#produtos')}
                  className="hover:text-[#F2F2F2] transition-colors"
                >
                  Nossos produtos
                </a>
              </li>
              <li>
                <a
                  href="/#a-massa"
                  onClick={(e) => handleLink(e, '/', '#a-massa')}
                  className="hover:text-[#F2F2F2] transition-colors"
                >
                  Compre direto da fábrica
                </a>
              </li>
              <li>
                <a
                  href="/#segmentos"
                  onClick={(e) => handleLink(e, '/', '#segmentos')}
                  className="hover:text-[#F2F2F2] transition-colors"
                >
                  Segmentos atendidos
                </a>
              </li>
              <li>
                <a
                  href="/#historia"
                  onClick={(e) => handleLink(e, '/', '#historia')}
                  className="hover:text-[#F2F2F2] transition-colors"
                >
                  Entrevista Institucional
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => handleLink(e, '/blog')}
                  className="hover:text-[#E21C21] transition-colors"
                >
                  Blog Sabor dos Corações
                </a>
              </li>
              <li>
                <a
                  href="/#cotacao"
                  onClick={(e) => handleLink(e, '/', '#cotacao')}
                  className="hover:text-[#F2F2F2] transition-colors"
                >
                  Solicitar orçamento
                </a>
              </li>
              <li>
                <a
                  href="/pastelaria"
                  onClick={(e) => handleLink(e, '/pastelaria')}
                  className="font-medium text-[#E2C607] hover:text-white transition-colors"
                >
                  Pastelaria | Peça online
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#F2F2F2]/50">
              Canais Oficiais
            </h3>
            <ul className="space-y-2 text-[#F2F2F2]/75">
              <li>
                <a
                  href={OFFICIAL_CHANNELS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      source: 'footer_whatsapp_link',
                      contextLabel: 'rodape',
                    })
                  }
                  className="font-mono tabular-nums hover:text-[#E2C607] transition-colors"
                >
                  WhatsApp: {OFFICIAL_CHANNELS.whatsappNumberDisplay}
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CHANNELS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2C607] transition-colors"
                >
                  Instagram: {OFFICIAL_CHANNELS.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CHANNELS.googleProfileUrl}
                  onClick={() => measure('map_click', {cta_location: 'Footer'})}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2C607] transition-colors"
                >
                  Perfil oficial no Google
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CHANNELS.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2C607] transition-colors"
                >
                  Avaliações no Google
                </a>
              </li>
              <li>
                <a
                  href={OFFICIAL_CHANNELS.youtubeInterviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E2C607] transition-colors"
                >
                  Entrevista no YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#F2F2F2]/10 pt-6 text-xs text-[#F2F2F2]/50">
          <p>
            © {currentYear} {OFFICIAL_CHANNELS.legalTitle}. Todos os direitos reservados.
          </p>
          <p className="font-mono">
            Atendimento comercial direto · {OFFICIAL_CHANNELS.whatsappNumberDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
};
