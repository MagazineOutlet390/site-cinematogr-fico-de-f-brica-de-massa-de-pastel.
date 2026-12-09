import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { KOWALSKI_EASE } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

interface CrocanciaTransitionSectionProps {
  motionPaused: boolean;
}

/**
 * Full-width cinematic transition band positioned strictly at the end of the
 * second fold (after VerticalTripleCarousel) leading into the third fold (MassaOrigemSection).
 */
export const CrocanciaTransitionSection: React.FC<
  CrocanciaTransitionSectionProps
> = ({ motionPaused }) => {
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
      { threshold: 0.15 }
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
      aria-labelledby="crocancia-heading"
      ref={sectionRef}
      className="relative flex min-h-[68svh] sm:min-h-[76svh] w-full items-center overflow-hidden bg-[#090807] py-20 sm:py-28 text-[#F2F2F2]"
    >
      {/* Poster Fallback */}
      <img
        src="/images/pastel-crocancia-poster.webp"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Third Video: pastel-crocancia.mp4 — loaded & played only when entering viewport */}
      {shouldLoadVideo && (
        <video
          ref={videoRef}
          src="/videos/pastel-crocancia.mp4"
          poster="/images/pastel-crocancia-poster.webp"
          autoPlay={!disableMotion && inViewport}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Smooth Feathered Top & Bottom Masks — Zero Abrupt Rectangular Cuts */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090807] via-[#090807]/38 to-[#090807]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/85 via-[#090807]/45 to-transparent"
      />

      {/* Narrative Overlay */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={disableMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: KOWALSKI_EASE }}
          className="max-w-2xl space-y-4"
        >
          <p className="font-mono text-xs tracking-[0.06em] text-[#E2C607]">
            Sabor e crocância na fritura
          </p>

          <ShimmerHeading
            as="h2"
            tone="dark-bg"
            id="crocancia-heading"
            className="font-editorial text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.06] tracking-[-0.025em]"
          >
            A crocância que conquista seus clientes.
          </ShimmerHeading>

          <p className="max-w-xl text-base sm:text-xl leading-relaxed text-[#F2F2F2]/88">
            Massa sequinha e crocante para quem faz do pastel um bom negócio.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
