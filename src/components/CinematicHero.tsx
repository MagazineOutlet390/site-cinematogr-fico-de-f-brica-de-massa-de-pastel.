import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Pause, Play } from 'lucide-react';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { trackWhatsAppClick } from '../utils/analytics';
import { KOWALSKI_EASE } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

interface CinematicHeroProps {
  motionPaused: boolean;
  onToggleMotionPaused: () => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  motionPaused,
  onToggleMotionPaused,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [inViewport, setInViewport] = useState(true);
  const [showControlHint, setShowControlHint] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const disableContinuousMotion = Boolean(shouldReduceMotion || motionPaused);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (disableContinuousMotion || !inViewport) {
      video.pause();
    } else {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          // Gracefully displays hero-poster.webp fallback if blocked
        });
      }
    }
  }, [disableContinuousMotion, inViewport]);

  const heroWhatsAppUrl = `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
    'Olá, equipe Sabor dos Corações! Gostaria de comprar massa de pastel e pão de queijo direto da fábrica para o meu estabelecimento.'
  )}`;

  const pauseControlLabel = motionPaused
    ? 'Retomar animações e vídeo de fundo'
    : 'Pausar animações e vídeo de fundo';

  return (
    <section
      id="topo"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#090807] text-[#F2F2F2]"
    >
      {/* Fullscreen Fallback Poster Layer for instant LCP */}
      <img
        src="/images/hero-poster.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="sync"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Fullscreen Ambient Background Video — integrated directly into Hero */}
      <video
        ref={videoRef}
        src="/videos/hero-cinematic.mp4"
        poster="/images/hero-poster.webp"
        autoPlay={!disableContinuousMotion}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Localized Contrast Scrims for strong mobile & desktop legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/94 via-[#090807]/64 to-[#090807]/18"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/30 to-[#090807]/45"
      />

      {/* Main Editorial Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pb-14 lg:px-8 lg:pb-16">
        <div className="max-w-2xl space-y-5">
          <motion.p
            initial={disableContinuousMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: KOWALSKI_EASE }}
            className="font-mono text-xs sm:text-[13px] tracking-[0.06em] text-[#E2C607]"
          >
            SABOR DOS CORAÇÕES · DIRETO DA FÁBRICA
          </motion.p>

          <motion.div
            initial={disableContinuousMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: KOWALSKI_EASE }}
          >
            <ShimmerHeading
              as="h1"
              tone="dark-bg"
              id="hero-heading"
              className="font-editorial text-[clamp(2.35rem,5.2vw,4.5rem)] font-semibold leading-[1.06] tracking-[-0.025em]"
            >
              Fábrica de massa de pastel
              <br />
              sequinha e crocante.
            </ShimmerHeading>
          </motion.div>

          <motion.p
            initial={disableContinuousMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: KOWALSKI_EASE }}
            className="max-w-xl text-base sm:text-xl leading-relaxed text-[#F2F2F2]/90"
          >
            Massas de pastel e pão de queijo congelado para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets. Compre direto da fábrica.
          </motion.p>

          <motion.div
            initial={disableContinuousMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.18, ease: KOWALSKI_EASE }}
            className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2"
          >
            <a
              href={heroWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackWhatsAppClick({
                  source: 'hero_primary_cta',
                  contextLabel: 'comprar_direto_da_fabrica',
                })
              }
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#E21C21] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F2F2F2] transition-all duration-150 hover:bg-[#C4151A] active:scale-[0.985] whitespace-nowrap shrink-0"
            >
              <span>Comprar direto da fábrica</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#produtos"
              className="inline-flex min-h-[48px] items-center justify-center border-b border-[#F2F2F2]/35 px-1 py-2 text-sm font-medium text-[#F2F2F2]/90 transition-colors hover:border-[#F2F2F2] hover:text-[#FFFFFF] whitespace-nowrap shrink-0"
            >
              Conhecer nossos produtos
            </a>
          </motion.div>

          <motion.p
            initial={disableContinuousMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.24, ease: KOWALSKI_EASE }}
            className="pt-1 text-xs sm:text-[13px] text-[#F2F2F2]/72"
          >
            Pastelarias · Lanchonetes · Padarias · Lojas de conveniência · Buffets
          </motion.p>
        </div>

        {/* Bottom Rail with Discreet Accessible Motion Icon Control */}
        <div className="mt-9 flex items-center justify-between gap-4 border-t border-[#F2F2F2]/12 pt-5">
          <a
            href="#produtos"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.04em] text-[#F2F2F2]/75 transition-colors hover:text-[#F2F2F2]"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Role para explorar</span>
          </a>

          <div className="relative flex items-center">
            {showControlHint && (
              <span
                role="tooltip"
                className="pointer-events-none mr-2 hidden sm:inline-block rounded bg-[#090807]/90 border border-[#F2F2F2]/15 px-2.5 py-1 font-mono text-[11px] text-[#F2F2F2]/90 whitespace-nowrap"
              >
                {pauseControlLabel}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleMotionPaused}
              onMouseEnter={() => setShowControlHint(true)}
              onMouseLeave={() => setShowControlHint(false)}
              onFocus={() => setShowControlHint(true)}
              onBlur={() => setShowControlHint(false)}
              aria-pressed={motionPaused}
              aria-label={pauseControlLabel}
              title={pauseControlLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F2F2F2]/18 bg-[#090807]/65 text-[#F2F2F2]/80 backdrop-blur-sm transition-colors hover:border-[#F2F2F2]/45 hover:text-[#FFFFFF] focus-visible:outline-2 focus-visible:outline-[#E21C21] cursor-pointer"
            >
              {motionPaused ? (
                <Play className="h-4 w-4 text-[#E21C21]" aria-hidden="true" />
              ) : (
                <Pause className="h-4 w-4 text-[#F2F2F2]/85" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
