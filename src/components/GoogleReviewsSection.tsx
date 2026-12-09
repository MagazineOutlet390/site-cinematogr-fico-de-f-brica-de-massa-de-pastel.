import React, { useId, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { ImageMaskReveal, TextReveal } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

const GOOGLE_REVIEW_LINK = 'https://g.page/r/CftLlMtnFOi8EAE/review';
const GOOGLE_SCREENSHOT_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-09_at_09.55.31_1f8590bd.jpeg';

const RATING_VALUE = 4.8;
const RATING_TEXT = '4,8';
const REVIEW_COUNT = 57;

const GoogleColorMark: React.FC = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    aria-hidden="true"
    className="shrink-0"
  >
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"
    />
  </svg>
);

const ProportionalStars: React.FC<{ rating: number }> = ({ rating }) => {
  const baseId = useId();
  const starPath =
    'M12 2.25l2.92 5.92 6.53.95-4.72 4.6 1.11 6.51L12 17.16l-5.84 3.07 1.11-6.51-4.72-4.6 6.53-.95L12 2.25z';
  // Visible horizontal bounds of starPath inside 0..24 viewBox
  const starMinX = 2.55;
  const starWidth = 18.9;

  return (
    <div
      role="img"
      aria-label={`Avaliação média de ${RATING_TEXT} de 5 estrelas`}
      className="flex items-center gap-1"
    >
      {[0, 1, 2, 3, 4].map((index) => {
        const fillRatio = Math.max(0, Math.min(1, rating - index));
        const clipWidth = fillRatio >= 1 ? 24 : starMinX + fillRatio * starWidth;
        const clipId = `${baseId}-star-${index}`;

        return (
          <svg
            key={index}
            width="20"
            height="20"
            viewBox="0 0 24 24"
            aria-hidden="true"
            className="shrink-0"
          >
            <defs>
              <clipPath id={clipId}>
                <rect x="0" y="0" width={clipWidth} height="24" />
              </clipPath>
            </defs>
            <path d={starPath} fill="rgba(242, 242, 242, 0.16)" />
            {fillRatio > 0 && (
              <path
                d={starPath}
                fill="#E2C607"
                clipPath={`url(#${clipId})`}
              />
            )}
          </svg>
        );
      })}
    </div>
  );
};

export const GoogleReviewsSection: React.FC = () => {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="avaliacoes-google"
      aria-labelledby="google-reviews-heading"
      className="relative border-t border-[#F2F2F2]/10 bg-[#0B0A09] py-20 sm:py-28 text-[#F2F2F2]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_80%_20%,rgba(226,198,7,0.06)_0%,rgba(226,28,33,0.04)_42%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-[#F2F2F2]/12 bg-[#141210]">
          <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch lg:divide-x lg:divide-[#F2F2F2]/10">
            {/* Left Column: Editorial Headline, Context & Primary CTA */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8 p-6 sm:p-10 lg:p-12">
              <TextReveal className="space-y-5">
                <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.04em] text-[#F2F2F2]/80">
                  <GoogleColorMark />
                  <span>Google</span>
                  <span aria-hidden="true" className="text-[#F2F2F2]/35">
                    ·
                  </span>
                  <span className="text-[#E2C607]">Perfil da Empresa</span>
                </div>

                <ShimmerHeading
                  as="h2"
                  tone="dark-bg"
                  id="google-reviews-heading"
                  className="font-editorial text-3xl sm:text-4xl lg:text-[2.5rem] font-semibold leading-[1.1] tracking-[-0.025em]"
                >
                  Qualidade que conquista. Confiança que se comprova.
                </ShimmerHeading>

                <p className="max-w-xl text-base leading-relaxed text-[#F2F2F2]/80">
                  A satisfação dos nossos clientes reflete o compromisso da Sabor
                  dos Corações com a qualidade, o sabor e a excelência dos nossos
                  produtos. Confira nossa reputação no Google.
                </p>
              </TextReveal>

              <div className="flex flex-col items-start gap-4 border-t border-[#F2F2F2]/10 pt-6">
                <a
                  href={GOOGLE_REVIEW_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] max-w-full items-center justify-center gap-2.5 rounded-md bg-[#E21C21] px-5 sm:px-6 py-3 text-center text-sm sm:text-base font-semibold text-[#F2F2F2] transition-colors duration-200 hover:bg-[#C4151A] sm:whitespace-nowrap"
                >
                  <span>Confira nossa reputação no Google</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <p className="text-xs leading-relaxed text-[#F2F2F2]/55">
                  Acesso direto à página pública de avaliações da Sabor dos Corações no Google.
                </p>
              </div>
            </div>

            {/* Right Column: Semantic Rating Summary & Authentic Screenshot */}
            <ImageMaskReveal
              delay={0.08}
              className="lg:col-span-6 flex flex-col justify-between gap-8 bg-[#110F0E] p-6 sm:p-10 lg:p-12"
            >
              {/* Semantic HTML Rating Summary */}
              <div className="flex flex-wrap items-center justify-between gap-6 border-b border-[#F2F2F2]/10 pb-7">
                <div className="flex items-baseline gap-2">
                  <span className="font-editorial text-5xl sm:text-6xl font-semibold leading-none tracking-tight text-[#FFFFFF] tabular-nums">
                    {RATING_TEXT}
                  </span>
                  <span className="text-base font-medium text-[#F2F2F2]/50 tabular-nums">
                    de 5 estrelas
                  </span>
                </div>

                <div className="space-y-2">
                  <ProportionalStars rating={RATING_VALUE} />
                  <p className="text-sm font-medium text-[#F2F2F2]/85 tabular-nums">
                    <span>{RATING_TEXT} de 5 estrelas</span>
                    <span aria-hidden="true" className="mx-2 text-[#F2F2F2]/35">
                      ·
                    </span>
                    <span className="text-[#E2C607]">
                      {REVIEW_COUNT} avaliações no Google
                    </span>
                  </p>
                </div>
              </div>

              {/* Authentic Google Profile Screenshot */}
              <figure className="space-y-3">
                <div className="overflow-hidden rounded-lg bg-[#FFFFFF] p-2.5 sm:p-3.5 ring-1 ring-[#F2F2F2]/15">
                  {imageFailed ? (
                    <div className="flex min-h-[140px] flex-col items-start justify-center gap-2 rounded bg-[#F2F2F2] p-5 text-[#141210]">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <GoogleColorMark />
                        <span>Avaliações no Google — Sabor dos Corações</span>
                      </div>
                      <p className="text-sm text-[#5C5752] tabular-nums">
                        Nota {RATING_TEXT} de 5 estrelas com {REVIEW_COUNT} avaliações verificadas no Perfil da Empresa.
                      </p>
                    </div>
                  ) : (
                    <img
                      src={GOOGLE_SCREENSHOT_SRC}
                      alt="Captura de tela oficial do Perfil da Empresa Sabor dos Corações no Google mostrando nota média 4,8 de 5 estrelas e 57 avaliações."
                      width={652}
                      height={228}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="block h-auto w-full rounded"
                    />
                  )}
                </div>

                <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F2F2F2]/60 tabular-nums">
                  <span>
                    Registro visual do Perfil da Empresa no Google · {RATING_TEXT} de 5 ({REVIEW_COUNT} avaliações)
                  </span>
                  <span>Captura preservada sem edição</span>
                </figcaption>
              </figure>
            </ImageMaskReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
