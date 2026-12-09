import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, MessageCircle, Pause, Play } from 'lucide-react';
import {
  CarouselMediaFrame,
  TRIPLE_CAROUSEL_COLUMNS,
  VERIFIED_COMMERCIAL_HIGHLIGHTS,
} from '../data/products';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { trackWhatsAppClick } from '../utils/analytics';
import { ShimmerHeading } from './ShimmerHeading';

interface VerticalTripleCarouselProps {
  motionPaused: boolean;
  onToggleMotionPaused: () => void;
  onStartQuote: () => void;
}

const CatalogFrameCard: React.FC<{ frame: CarouselMediaFrame }> = ({ frame }) => {
  const fitClass =
    frame.objectFit === 'contain' ? 'object-contain p-1' : 'object-cover';

  return (
    <figure
      className={`relative w-full overflow-hidden rounded-lg border border-[#F2F2F2]/12 ${frame.frameSurfaceClass} ${frame.aspectClass}`}
    >
      <img
        src={frame.imagePath}
        width={frame.width}
        height={frame.height}
        alt={frame.alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full ${fitClass}`}
      />
    </figure>
  );
};

export const VerticalTripleCarousel: React.FC<VerticalTripleCarouselProps> = ({
  motionPaused,
  onToggleMotionPaused,
  onStartQuote,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [localPaused, setLocalPaused] = useState(false);

  // Pause CSS animations automatically when outside viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '120px 0px', threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const isPausedByUser = motionPaused || localPaused;
  const isAnimationPaused = isPausedByUser || !isVisible;

  const catalogWhatsAppUrl = `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
    'Olá, equipe Sabor dos Corações! Gostaria de consultar os produtos e as condições comerciais direto da fábrica.'
  )}`;

  return (
    <section
      id="produtos"
      ref={sectionRef}
      aria-labelledby="triple-carousel-heading"
      className="relative overflow-hidden bg-[#090807] pt-20 pb-8 sm:pt-28 sm:pb-12 text-[#F2F2F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.06em] text-[#E2C607]">
              Nossos produtos · Direto da fábrica
            </p>
            <ShimmerHeading
              as="h2"
              tone="dark-bg"
              id="triple-carousel-heading"
              className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.025em]"
            >
              Massas de pastel e pão de queijo para o seu negócio.
            </ShimmerHeading>
            <p className="text-base leading-relaxed text-[#F2F2F2]/80">
              Conheça nossos produtos para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets. Abasteça seu estabelecimento comprando direto da fábrica.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-end">
            <button
              type="button"
              onClick={() => {
                if (motionPaused) {
                  onToggleMotionPaused();
                } else {
                  setLocalPaused((prev) => !prev);
                }
              }}
              aria-pressed={isPausedByUser}
              aria-label={
                isPausedByUser
                  ? 'Retomar rolagem da galeria de produtos'
                  : 'Pausar rolagem da galeria de produtos'
              }
              title={
                isPausedByUser
                  ? 'Retomar rolagem da galeria'
                  : 'Pausar rolagem da galeria'
              }
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F2F2F2]/18 bg-[#141210] text-[#F2F2F2]/85 transition-colors hover:border-[#F2F2F2]/40 focus-visible:outline-2 focus-visible:outline-[#E21C21] cursor-pointer"
            >
              {isPausedByUser ? (
                <Play className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4 text-[#F2F2F2]/85" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={onStartQuote}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E21C21] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A] cursor-pointer"
            >
              <span>Consultar produtos e condições comerciais</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* 3 Parallel Vertical Columns with Real CSS Mask Fade */}
        <div
          className="carousel-mask-vertical mt-12 grid h-[440px] sm:h-[580px] lg:h-[660px] grid-cols-3 gap-2.5 sm:gap-5 lg:gap-7 overflow-hidden"
          aria-label="Galeria em três colunas dos produtos Sabor dos Corações"
        >
          {TRIPLE_CAROUSEL_COLUMNS.map((column, colIdx) => {
            const depthOffsetClass =
              colIdx === 1
                ? 'opacity-100 scale-100'
                : 'opacity-95 sm:scale-[0.985]';

            // Repeat the 2 distinct images twice per loop half so height exceeds
            // container cleanly with zero gaps during -50% infinite translation.
            const sequenceHalf = [...column.frames, ...column.frames];

            return (
              <div
                key={column.id}
                className={`relative h-full overflow-hidden ${depthOffsetClass}`}
              >
                <div
                  className={`flex flex-col gap-3 sm:gap-5 lg:gap-6 ${
                    column.speedClass
                  } ${isAnimationPaused ? 'track-paused' : ''}`}
                >
                  {/* First Sequence Half */}
                  <div className="flex flex-col gap-3 sm:gap-5 lg:gap-6">
                    {sequenceHalf.map((frame, idx) => (
                      <CatalogFrameCard key={`${frame.id}-${idx}`} frame={frame} />
                    ))}
                  </div>

                  {/* Duplicated Seamless Sequence Half (aria-hidden) */}
                  <div
                    aria-hidden="true"
                    className="flex flex-col gap-3 sm:gap-5 lg:gap-6"
                  >
                    {sequenceHalf.map((frame, idx) => (
                      <CatalogFrameCard
                        key={`${frame.id}-dup-${idx}`}
                        frame={frame}
                      />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Commercial Info & Direct WhatsApp CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#F2F2F2]/10 pt-6">
          <div className="space-y-1 text-xs sm:text-sm text-[#F2F2F2]/78 max-w-2xl">
            <p>{VERIFIED_COMMERCIAL_HIGHLIGHTS.traditionalFormat}</p>
            <p className="text-xs text-[#F2F2F2]/60">
              {VERIFIED_COMMERCIAL_HIGHLIGHTS.deliveryCondition}
            </p>
          </div>
          <a
            href={catalogWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick({
                source: 'triple_carousel_catalog_cta',
                contextLabel: 'consultar_produtos_condicoes',
              })
            }
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#F2F2F2]/20 px-4 py-2 text-xs sm:text-sm font-medium text-[#F2F2F2] transition-colors hover:border-[#E21C21] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
            <span>Consultar pelo WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
