import React from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronRight, ShoppingBag } from 'lucide-react';
import { KOWALSKI_EASE } from '../../../components/MotionPrimitives';
import { formatCentsBRL } from '../utils/currency';

interface FloatingConversionBarProps {
  totalItemsCount: number;
  subtotalCents: number;
  justAddedPulse: boolean;
  onOpenCart: () => void;
}

export const FloatingConversionBar: React.FC<FloatingConversionBarProps> = ({
  totalItemsCount,
  subtotalCents,
  justAddedPulse,
  onOpenCart,
}) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {totalItemsCount > 0 && (
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
          transition={{ duration: 0.24, ease: KOWALSKI_EASE }}
          className="fixed inset-x-0 bottom-[74px] md:bottom-5 z-30 mx-auto max-w-2xl px-4 pointer-events-none"
        >
          <button
            type="button"
            onClick={onOpenCart}
            className={`pointer-events-auto flex w-full min-h-[54px] items-center justify-between gap-4 rounded-xl bg-[#E21C21] px-4 py-3 text-white shadow-[0_12px_32px_rgba(0,0,0,0.28)] ring-1 ring-white/15 transition-transform duration-150 hover:bg-[#C4151A] active:scale-[0.985] cursor-pointer ${
              justAddedPulse && !shouldReduceMotion ? 'scale-[1.02]' : 'scale-100'
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="inline-flex h-8 min-w-[32px] items-center justify-center rounded-lg bg-black/25 px-2 font-mono text-xs font-bold tabular-nums">
                <ShoppingBag className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                {totalItemsCount}
              </span>
              <div className="text-left min-w-0">
                <span className="block text-xs text-white/85 truncate">
                  {totalItemsCount === 1
                    ? '1 item no pedido'
                    : `${totalItemsCount} itens no pedido`}
                </span>
                <span className="block font-mono text-sm font-bold tabular-nums">
                  {formatCentsBRL(subtotalCents)}
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0">
              <span>Ver meu pedido</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
