import {measure} from '../utils/measurement';
import React, { useState } from 'react';
import {
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Search,
  Star,
} from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { trackWhatsAppClick } from '../utils/analytics';
import { TextReveal } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

export const LocalAuthoritySection: React.FC = () => {
  const [cityQuery, setCityQuery] = useState('');

  const cleanedCity = cityQuery.trim();
  const regionCheckUrl = `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
    cleanedCity
      ? `Olá, equipe Sabor dos Corações! Gostaria de verificar a disponibilidade de entrega comercial para a cidade: ${cleanedCity}.`
      : 'Olá, equipe Sabor dos Corações! Gostaria de consultar a localização da fábrica e a disponibilidade de entrega para minha região.'
  )}`;

  const embedMapUrl = OFFICIAL_CHANNELS.googleMapsEmbedUrl;

  return (
    <section
      id="autoridade"
      aria-labelledby="authority-heading"
      className="border-t border-[#141210]/10 bg-[#EAE8E4] py-20 sm:py-28 text-[#141210]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <TextReveal className="max-w-3xl space-y-3">
          <p className="font-mono text-xs tracking-[0.06em] text-[#E21C21]">
            Avaliações e presença oficial
          </p>
          <ShimmerHeading
            as="h2"
            tone="light-bg"
            id="authority-heading"
            className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-[-0.025em]"
          >
            Quem compra da fábrica recomenda.
          </ShimmerHeading>
          <p className="text-base leading-relaxed text-[#5C5752]">
            Consulte avaliações reais publicadas por clientes no Google, confira nossa ficha oficial e confirme as regiões atendidas diretamente com a equipe da fábrica.
          </p>
        </TextReveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Verified Public Proof & Channels */}
          <div className="lg:col-span-6 space-y-6">
            <div className="divide-y divide-[#141210]/12 border-y border-[#141210]/12">
              <a
                href={OFFICIAL_CHANNELS.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-5 transition-colors hover:text-[#E21C21]"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-base text-[#141210] group-hover:text-[#E21C21]">
                    <Star className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
                    <span>Avaliações reais no Google</span>
                  </div>
                  <p className="text-sm text-[#5C5752]">
                    Leia comentários públicos e avaliações verificadas diretamente na página oficial da empresa no Google.
                  </p>
                </div>
                <ExternalLink
                  className="mt-1 h-4 w-4 shrink-0 text-[#5C5752] group-hover:text-[#E21C21]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={OFFICIAL_CHANNELS.googleProfileUrl}
                  onClick={() => measure('map_click', {cta_location: 'LocalAuthoritySection'})}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-5 transition-colors hover:text-[#E21C21]"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-base text-[#141210] group-hover:text-[#E21C21]">
                    <MapPin className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
                    <span>Perfil da empresa e localização no Google</span>
                  </div>
                  <p className="text-sm text-[#5C5752]">
                    Confira ficha oficial da fábrica, rotas de acesso e horários atualizados no Google.
                  </p>
                </div>
                <ExternalLink
                  className="mt-1 h-4 w-4 shrink-0 text-[#5C5752] group-hover:text-[#E21C21]"
                  aria-hidden="true"
                />
              </a>

              <a
                href={OFFICIAL_CHANNELS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start justify-between gap-4 py-5 transition-colors hover:text-[#E21C21]"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 font-semibold text-base text-[#141210] group-hover:text-[#E21C21]">
                    <Instagram className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
                    <span>Instagram oficial {OFFICIAL_CHANNELS.instagramHandle}</span>
                  </div>
                  <p className="text-sm text-[#5C5752]">
                    Acompanhe novidades, publicações e canais oficiais da marca.
                  </p>
                </div>
                <ExternalLink
                  className="mt-1 h-4 w-4 shrink-0 text-[#5C5752] group-hover:text-[#E21C21]"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Interactive Regional Coverage Lookup */}
            <div className="rounded-lg border border-[#141210]/12 bg-white p-6 space-y-4">
              <div className="space-y-1">
                <h3 className="font-editorial text-xl font-semibold text-[#141210]">
                  Consultar regiões atendidas
                </h3>
                <p className="text-sm text-[#5C5752]">
                  Informe sua cidade e estado para confirmar condições comerciais e disponibilidade de entrega diretamente com a fábrica.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <label htmlFor="city-coverage-input" className="sr-only">
                  Cidade e UF do estabelecimento
                </label>
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5C5752]"
                    aria-hidden="true"
                  />
                  <input
                    id="city-coverage-input"
                    type="text"
                    value={cityQuery}
                    onChange={(e) => setCityQuery(e.target.value)}
                    placeholder="Digite sua cidade / UF"
                    className="min-h-[44px] w-full rounded-md border border-[#141210]/20 bg-[#F2F2F2] pl-9 pr-3 py-2 text-sm text-[#141210] placeholder:text-[#5C5752]/70 focus:border-[#E21C21] focus:outline-none"
                  />
                </div>

                <a
                  href={regionCheckUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      source: 'regional_coverage_check',
                      contextLabel: cleanedCity || 'consulta_geral',
                    })
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#141210] px-4 py-2 text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#E21C21] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Consultar entrega</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Map / Location Verification Frame */}
          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-lg border border-[#141210]/12 bg-[#141210] text-[#F2F2F2] flex flex-col justify-between">
              {embedMapUrl ? (
                <iframe
                  src={embedMapUrl}
                  title="Mapa da Fábrica de Massa de Pastel Sabor dos Corações"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="min-h-[360px] w-full flex-1 border-0"
                />
              ) : (
                <div className="flex min-h-[360px] flex-1 flex-col justify-between p-6 sm:p-8 bg-[radial-gradient(90%_80%_at_75%_25%,rgba(226,28,33,0.14)_0%,rgba(226,198,7,0.08)_45%,rgba(14,12,11,0.98)_85%)]">
                  <div className="flex items-center justify-between font-mono text-xs text-[#E2C607]">
                    <span>LOCALIZAÇÃO VERIFICADA</span>
                    <span>Google Maps Oficial</span>
                  </div>

                  <div className="space-y-3 my-auto">
                    <MapPin className="h-7 w-7 text-[#E21C21]" aria-hidden="true" />
                    <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#F2F2F2]">
                      {OFFICIAL_CHANNELS.legalTitle}
                    </h3>
                    <p className="max-w-md text-sm leading-relaxed text-[#F2F2F2]/75">
                      Acesse o perfil oficial no Google para consultar localização, rotas de acesso e avaliações diretamente na ficha da empresa.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#F2F2F2]/12">
                    <a
                      href={OFFICIAL_CHANNELS.googleProfileUrl}
                  onClick={() => measure('map_click', {cta_location: 'LocalAuthoritySection'})}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#E21C21] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A]"
                    >
                      <span>Abrir localização no Google</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <span className="font-mono text-xs text-[#F2F2F2]/70 tabular-nums">
                      Tel/WhatsApp: {OFFICIAL_CHANNELS.whatsappNumberDisplay}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
