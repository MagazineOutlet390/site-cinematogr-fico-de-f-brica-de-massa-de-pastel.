import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { TextReveal } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

export const InstitutionalStorySection: React.FC = () => {
  const [playerActive, setPlayerActive] = useState(false);
  const [thumbFallback, setThumbFallback] = useState(false);

  const videoId = OFFICIAL_CHANNELS.youtubeVideoId;
  const thumbnailUrl = thumbFallback
    ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
    : `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;

  return (
    <section
      id="historia"
      aria-labelledby="institutional-heading"
      className="border-t border-[#141210]/10 bg-[#F2F2F2] py-20 sm:py-28 text-[#141210]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Editorial Narrative Column */}
          <div className="lg:col-span-5 space-y-6">
            <TextReveal className="space-y-4">
              <p className="font-mono text-xs tracking-[0.06em] text-[#E21C21]">
                Apresentação institucional
              </p>

              <ShimmerHeading
                as="h2"
                tone="light-bg"
                id="institutional-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold leading-[1.1] tracking-[-0.025em]"
              >
                Conheça a fábrica Sabor dos Corações.
              </ShimmerHeading>

              <p className="text-base leading-relaxed text-[#5C5752]">
                Conheça nossa história e nossa atuação no fornecimento de massa de pastel e pão de queijo para o comércio alimentício.
              </p>

              <p className="text-base leading-relaxed text-[#5C5752]">
                Assista à entrevista institucional oficial e acompanhe de perto a dedicação de quem atende pastelarias, lanchonetes, padarias, lojas de conveniência e buffets diretamente da fábrica.
              </p>
            </TextReveal>

            <div className="border-t border-[#141210]/12 pt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[#5C5752]">
                Reprodução sob demanda para preservar velocidade de carregamento.
              </p>
              <a
                href={OFFICIAL_CHANNELS.youtubeInterviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E21C21] hover:underline whitespace-nowrap"
              >
                <span>Assistir diretamente no YouTube</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: On-Demand YouTube Facade Component (WNzprATC5FU) */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-[#141210]/12 bg-[#0D0C0B] text-[#F2F2F2] shadow-sm">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#141210]">
                {playerActive ? (
                  <iframe
                    src={`${OFFICIAL_CHANNELS.youtubeEmbedUrl}?rel=0`}
                    title="Entrevista institucional — Fábrica de Massa de Pastel Sabor dos Corações"
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <div className="relative flex h-full w-full flex-col justify-between p-5 sm:p-8">
                    <img
                      src={thumbnailUrl}
                      alt="Miniatura da entrevista institucional no YouTube — Fábrica Sabor dos Corações"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => {
                        if (!thumbFallback) setThumbFallback(true);
                      }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807]/90 via-[#090807]/30 to-[#090807]/45"
                    />

                    <div className="relative z-10 flex items-center justify-between gap-4 font-mono text-[11px] text-[#F2F2F2]/85">
                      <span>ENTREVISTA INSTITUCIONAL</span>
                      <span>16:9 · YouTube</span>
                    </div>

                    {/* Custom Play Button */}
                    <div className="relative z-10 my-auto flex flex-col items-center justify-center gap-3 text-center">
                      <button
                        type="button"
                        onClick={() => setPlayerActive(true)}
                        aria-label="Carregar e reproduzir entrevista oficial da Fábrica Sabor dos Corações no YouTube"
                        className="group inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-[#E21C21] text-[#F2F2F2] shadow-xl ring-4 ring-[#F2F2F2]/20 transition-transform duration-200 hover:scale-105 hover:bg-[#C4151A] cursor-pointer"
                      >
                        <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                      </button>
                      <span className="rounded bg-[#090807]/75 px-3 py-1 font-mono text-[11px] text-[#F2F2F2]/90 backdrop-blur-sm">
                        Clique para carregar o vídeo
                      </span>
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2F2F2]/15 pt-4 text-xs text-[#F2F2F2]/85">
                      <span>Fábrica Sabor dos Corações — Entrevista oficial</span>
                      <a
                        href={OFFICIAL_CHANNELS.youtubeInterviewUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-[#FFFFFF] hover:text-[#E21C21] transition-colors"
                      >
                        <span>Abrir no YouTube</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
