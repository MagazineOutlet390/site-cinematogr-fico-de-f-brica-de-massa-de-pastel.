import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { trackWhatsAppClick } from '../utils/analytics';
import { KOWALSKI_EASE } from './MotionPrimitives';

interface FloatingWhatsAppProps {
  currentPath: string;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({
  currentPath,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const initialMessage =
    'Olá, equipe Sabor dos Corações! Gostaria de comprar massa de pastel direto da fábrica para o meu estabelecimento.';

  const href = `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
    initialMessage
  )}`;

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.35, ease: KOWALSKI_EASE }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-3"
    >
      {/* Discrete Tooltip on Hover / Focus */}
      <div
        role="status"
        aria-hidden={!showTooltip}
        className={`pointer-events-none hidden sm:block rounded-md border border-[#F2F2F2]/15 bg-[#090807]/95 px-3 py-2 text-xs font-medium text-[#F2F2F2] shadow-lg backdrop-blur-md transition-all duration-150 whitespace-nowrap ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-1'
        }`}
      >
        Falar com a fábrica no WhatsApp
      </div>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a Fábrica Sabor dos Corações pelo WhatsApp"
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        onFocus={() => setShowTooltip(true)}
        onBlur={() => setShowTooltip(false)}
        onClick={() =>
          trackWhatsAppClick({
            source: 'floating_whatsapp_button',
            contextLabel: 'cta_flutuante',
            path: currentPath,
          })
        }
        className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#25D366] text-[#090807] shadow-[0_8px_24px_rgba(0,0,0,0.42)] ring-1 ring-white/20 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-[#E21C21]"
      >
        <svg
          width="26"
          height="26"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.33-1.66a11.88 11.88 0 0 0 5.73 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.4ZM12.06 21.79h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.76.99 1-3.66-.24-.38a9.85 9.85 0 0 1-1.51-5.23c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.86-9.89 9.86Zm5.43-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
        </svg>
      </a>
    </motion.div>
  );
};
