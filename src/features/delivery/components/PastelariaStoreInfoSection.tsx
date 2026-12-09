import React from 'react';
import { Clock, ExternalLink, MapPin, MessageCircle, Star } from 'lucide-react';
import { PastelariaConfig } from '../types/delivery';
import {
  formatWeeklyScheduleRows,
  OperatingStatusReport,
} from '../utils/operatingHours';

interface PastelariaStoreInfoSectionProps {
  config: PastelariaConfig;
  operatingStatus: OperatingStatusReport;
  onNavigateHome: () => void;
}

export const PastelariaStoreInfoSection: React.FC<
  PastelariaStoreInfoSectionProps
> = ({ config, operatingStatus, onNavigateHome }) => {
  const scheduleRows = formatWeeklyScheduleRows(config);

  return (
    <section
      id="pastelaria-localizacao"
      aria-labelledby="pastelaria-info-heading"
      className="border-t border-[#141210]/10 bg-[#EAE8E4] py-14 text-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#E21C21]">
            Informações da loja
          </p>
          <h2
            id="pastelaria-info-heading"
            className="font-editorial text-2xl sm:text-3xl font-semibold text-[#141210]"
          >
            {config.storeName}
          </h2>
          <p className="text-sm text-[#5C5752]">
            Horários, áreas de atendimento, retirada e canal de contato independentes da fábrica.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Operating Hours */}
          <div className="rounded-xl border border-[#141210]/10 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm text-[#141210]">
              <Clock className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
              <h3>Horário de funcionamento</h3>
            </div>
            <p className="text-xs font-medium text-[#141210]">
              {operatingStatus.badgeLabel}
            </p>
            <p className="text-xs text-[#5C5752]">
              {operatingStatus.detailLabel}
            </p>
            <ul className="divide-y divide-[#141210]/8 border-t border-[#141210]/10 pt-2 text-xs">
              {scheduleRows.map((row) => (
                <li
                  key={row.dayLabel}
                  className="flex justify-between py-1.5 text-[#5C5752]"
                >
                  <span>{row.dayLabel}</span>
                  <span className="font-mono">{row.hoursLabel}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Delivery Zones & Pickup */}
          <div className="rounded-xl border border-[#141210]/10 bg-white p-5 space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm text-[#141210]">
              <MapPin className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
              <h3>Entrega e retirada</h3>
            </div>
            <div className="space-y-2 text-xs text-[#5C5752] leading-relaxed">
              <p>
                <strong className="text-[#141210]">Retirada:</strong>{' '}
                {config.pickupAddress
                  ? config.pickupAddress
                  : 'Endereço oficial da pastelaria será exibido após ativação comercial.'}
              </p>
              <p>
                <strong className="text-[#141210]">Áreas e taxas:</strong>{' '}
                {config.zones.length > 0
                  ? config.zones
                      .map((z) => `${z.neighborhood} (${z.city})`)
                      .join(', ')
                  : 'Taxa de entrega a confirmar pelo WhatsApp até a definição das áreas atendidas.'}
              </p>
            </div>
          </div>

          {/* Independent Google Business Profile & Contact */}
          <div
            id="pastelaria-contato"
            className="rounded-xl border border-[#141210]/10 bg-white p-5 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 font-semibold text-sm text-[#141210]">
                <Star className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
                <h3>Contato e Google Perfil</h3>
              </div>

              <p className="text-xs leading-relaxed text-[#5C5752]">
                {config.whatsappDisplay ? (
                  <>
                    WhatsApp da pastelaria:{' '}
                    <strong className="font-mono text-[#141210]">
                      {config.whatsappDisplay}
                    </strong>
                  </>
                ) : (
                  'Canal de WhatsApp e ficha independente no Google serão vinculados após ativação comercial da pastelaria.'
                )}
              </p>

              <div className="flex flex-col gap-2">
                {config.gbp.profileUrl && (
                  <a
                    href={config.gbp.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E21C21] hover:underline"
                  >
                    <span>Ver perfil oficial no Google</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
                {config.gbp.mapsDirectionsUrl && (
                  <a
                    href={config.gbp.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141210] hover:text-[#E21C21]"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Como chegar no Google Maps</span>
                  </a>
                )}
                {config.gbp.reviewsUrl && (
                  <a
                    href={config.gbp.reviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141210] hover:text-[#E21C21]"
                  >
                    <Star className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Avaliações da pastelaria no Google</span>
                  </a>
                )}
                {!config.demoMode && config.whatsappDigits && (
                  <a
                    href={`https://wa.me/${config.whatsappDigits}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3 py-2 text-xs font-bold text-[#090807]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Falar no WhatsApp da pastelaria</span>
                  </a>
                )}
              </div>
            </div>

            <div className="border-t border-[#141210]/10 pt-3">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigateHome();
                }}
                className="text-xs font-medium text-[#5C5752] hover:text-[#E21C21] transition-colors"
              >
                Quer comprar massa direto da fábrica? Conheça nossa fábrica →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
