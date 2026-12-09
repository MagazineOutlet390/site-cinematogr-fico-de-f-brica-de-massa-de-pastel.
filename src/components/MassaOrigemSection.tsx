import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { KOWALSKI_EASE } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

interface MassaOrigemSectionProps {
  motionPaused: boolean;
  onStartQuote: () => void;
}

export const MassaOrigemSection: React.FC<MassaOrigemSectionProps> = ({
  motionPaused,
  onStartQuote,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [inViewport, setInViewport] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const disableMotion = Boolean(shouldReduceMotion || motionPaused);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoadVideo(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: '260px 0px' }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        setInViewport(Boolean(entries[0]?.isIntersecting));
      },
      { threshold: 0.1 }
    );

    loadObserver.observe(el);
    playObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo) return;
    if (disableMotion || !inViewport) {
      video.pause();
    } else {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {});
      }
    }
  }, [disableMotion, inViewport, shouldLoadVideo]);

  return (
    <section
      id="a-massa"
      ref={sectionRef}
      aria-labelledby="massa-origem-heading"
      className="relative flex min-h-[78svh] w-full items-center overflow-hidden bg-[#120F0D] py-24 sm:py-32 text-[#F2F2F2]"
    >
      {/* Poster Fallback Layer */}
      <img
        src="/images/massa-origem.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Second Cinematic Video — Loaded & Played On Demand via IntersectionObserver */}
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          src="/videos/massa-origem.mp4"
          poster="/images/massa-origem.webp"
          autoPlay={!disableMotion && inViewport}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Distinct Warm Espresso Visual Grading separating Fold 3 from Transition Band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090807] via-[#120F0D]/66 to-[#0E0C0A]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/88 via-[#090807]/50 to-transparent"
      />

      {/* Editorial Direct-from-Factory Narrative */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={disableMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: KOWALSKI_EASE }}
          className="max-w-3xl space-y-6"
        >
          <p className="font-mono text-xs tracking-[0.06em] text-[#E2C607]">
            Compra direta sem intermediários
          </p>

          <ShimmerHeading
            as="h2"
            tone="dark-bg"
            id="massa-origem-heading"
            className="font-editorial text-3xl sm:text-5xl lg:text-[3.35rem] font-semibold leading-[1.08] tracking-[-0.025em]"
          >
            Compre massa de pastel direto da fábrica.
          </ShimmerHeading>

          <p className="max-w-2xl text-base sm:text-xl leading-relaxed text-[#F2F2F2]/88">
            Abasteça seu estabelecimento comprando diretamente de quem produz. Conheça nossas massas de pastel e nosso pão de queijo congelado e consulte as condições comerciais para sua região.
          </p>

          <div className="pt-2">
            <button
              type="button"
              onClick={onStartQuote}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-[#E21C21] px-6 py-3.5 text-sm sm:text-base font-semibold text-[#F2F2F2] transition-all duration-150 hover:bg-[#C4151A] active:scale-[0.985] whitespace-nowrap cursor-pointer"
            >
              <span>Solicitar orçamento direto da fábrica</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
