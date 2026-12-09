import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { B2B_SEGMENTS, SegmentId } from '../data/b2bCatalog';
import { KOWALSKI_EASE, TextReveal } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

interface SegmentsSectionProps {
  onSelectSegmentForQuote: (segmentId: SegmentId) => void;
}

export const SegmentsSection: React.FC<SegmentsSectionProps> = ({
  onSelectSegmentForQuote,
}) => {
  const [selectedSegmentId, setSelectedSegmentId] =
    useState<SegmentId>('pastelarias');
  const shouldReduceMotion = useReducedMotion();

  const activeSegment =
    B2B_SEGMENTS.find((s) => s.id === selectedSegmentId) ?? B2B_SEGMENTS[0];

  return (
    <section
      id="segmentos"
      aria-labelledby="segments-heading"
      className="border-t border-[#F2F2F2]/10 bg-[#0E0C0A] py-20 sm:py-28 text-[#F2F2F2]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5 space-y-5">
            <TextReveal className="space-y-3">
              <p className="font-mono text-xs tracking-[0.06em] text-[#E2C607]">
                Segmentos atendidos
              </p>
              <ShimmerHeading
                as="h2"
                tone="dark-bg"
                id="segments-heading"
                className="font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.08] tracking-[-0.025em]"
              >
                Seu fornecedor de massa de pastel e pão de queijo.
              </ShimmerHeading>
              <p className="text-base leading-relaxed text-[#F2F2F2]/80">
                Fornecemos massa de pastel e pão de queijo congelado para diferentes segmentos do comércio alimentício. Compre direto da fábrica e consulte as condições de atendimento para seu estabelecimento.
              </p>
            </TextReveal>

            <div className="hidden lg:block border-t border-[#F2F2F2]/12 pt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSegment.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: KOWALSKI_EASE }}
                  className="space-y-4"
                >
                  <p className="font-mono text-xs uppercase tracking-[0.05em] text-[#E21C21]">
                    Selecionado · {activeSegment.label}
                  </p>
                  <p className="text-lg leading-relaxed text-[#F2F2F2]">
                    {activeSegment.summary}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectSegmentForQuote(activeSegment.id)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A] whitespace-nowrap cursor-pointer"
                  >
                    <span>Solicitar orçamento para {activeSegment.label}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Editorial Typographic Index List (Zero Boxy SaaS Cards) */}
          <div className="lg:col-span-7">
            <ul
              aria-label="Estabelecimentos atendidos pela Sabor dos Corações"
              className="divide-y divide-[#F2F2F2]/12 border-y border-[#F2F2F2]/12"
            >
              {B2B_SEGMENTS.map((segment, index) => {
                const isSelected = segment.id === selectedSegmentId;
                return (
                  <li key={segment.id} className="py-5 first:pt-4 last:pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedSegmentId(segment.id)}
                        aria-expanded={isSelected}
                        className="group flex flex-1 items-start gap-4 text-left cursor-pointer focus-visible:outline-2"
                      >
                        <span
                          className={`mt-1 font-mono text-xs tabular-nums transition-colors ${
                            isSelected ? 'text-[#E2C607]' : 'text-[#F2F2F2]/45'
                          }`}
                        >
                          0{index + 1}
                        </span>
                        <div className="space-y-1.5">
                          <h3
                            className={`font-editorial text-xl sm:text-2xl font-medium transition-colors ${
                              isSelected
                                ? 'text-[#FFFFFF]'
                                : 'text-[#F2F2F2]/82 group-hover:text-[#FFFFFF]'
                            }`}
                          >
                            {segment.label}
                          </h3>
                          <p className="text-sm sm:text-base leading-relaxed text-[#F2F2F2]/75">
                            {segment.summary}
                          </p>
                        </div>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectSegmentForQuote(segment.id)}
                        className={`inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer self-start sm:self-center ${
                          isSelected
                            ? 'border-[#E21C21] bg-[#E21C21] text-[#F2F2F2] hover:bg-[#C4151A]'
                            : 'border-[#F2F2F2]/20 text-[#F2F2F2]/80 hover:border-[#E21C21] hover:text-[#FFFFFF]'
                        }`}
                      >
                        <span>Solicitar orçamento</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
