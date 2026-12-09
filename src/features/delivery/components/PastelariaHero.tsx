import React from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';

interface PastelariaHeroProps {
  onGoToMenu: () => void;
}

export const PastelariaHero: React.FC<PastelariaHeroProps> = ({
  onGoToMenu,
}) => {
  return (
    <section
      id="pastelaria-topo"
      aria-labelledby="pastelaria-hero-title"
      className="relative overflow-hidden bg-[#090807] text-[#F2F2F2]"
    >
      {/* Background High-Impact Pastel Gastronomy Photo (Zero Video) */}
      <img
        src="/images/pastelaria/pastel-hero.webp"
        width={1280}
        height={720}
        alt="Pastel dourado e crocante recém-frito da Pastelaria Sabor dos Corações"
        fetchPriority="high"
        decoding="sync"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 sm:opacity-65"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090807]/95 via-[#090807]/75 to-[#090807]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090807] via-transparent to-[#090807]/45"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
        <div className="max-w-xl space-y-3.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#E2C607]">
            Bateu vontade de pastel?
          </p>

          <h1
            id="pastelaria-hero-title"
            className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.02em] text-white"
          >
            Pastelaria Sabor dos Corações
          </h1>

          <p className="text-sm sm:text-lg leading-relaxed text-[#F2F2F2]/90">
            Escolha seus sabores favoritos e faça seu pedido de forma rápida e prática.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1.5">
            <button
              type="button"
              onClick={onGoToMenu}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-150 hover:bg-[#C4151A] active:scale-[0.98] cursor-pointer"
            >
              <span>Fazer meu pedido</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="#cardapio"
              onClick={(e) => {
                e.preventDefault();
                onGoToMenu();
              }}
              className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-lg border border-white/25 bg-black/35 px-4 py-2.5 text-sm font-medium text-white backdrop-blur-xs transition-colors hover:border-white/50 hover:bg-black/50"
            >
              <span>Ver cardápio</span>
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
