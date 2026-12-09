import React from 'react';
import { Home, Phone, ShoppingBag, UtensilsCrossed } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: 'inicio' | 'cardapio' | 'carrinho' | 'contato';
  totalItemsCount: number;
  onSelectInicio: () => void;
  onSelectCardapio: () => void;
  onOpenCart: () => void;
  onSelectContato: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  totalItemsCount,
  onSelectInicio,
  onSelectCardapio,
  onOpenCart,
  onSelectContato,
}) => {
  return (
    <nav
      aria-label="Navegação rápida do delivery"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#141210]/12 bg-white/96 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid h-16 grid-cols-4 items-center">
        <button
          type="button"
          onClick={onSelectInicio}
          className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
            activeSection === 'inicio'
              ? 'text-[#E21C21]'
              : 'text-[#5C5752] hover:text-[#141210]'
          }`}
        >
          <Home className="h-5 w-5" aria-hidden="true" />
          <span>Início</span>
        </button>

        <button
          type="button"
          onClick={onSelectCardapio}
          className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
            activeSection === 'cardapio'
              ? 'text-[#E21C21]'
              : 'text-[#5C5752] hover:text-[#141210]'
          }`}
        >
          <UtensilsCrossed className="h-5 w-5" aria-hidden="true" />
          <span>Cardápio</span>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          className={`relative flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
            activeSection === 'carrinho'
              ? 'text-[#E21C21]'
              : 'text-[#5C5752] hover:text-[#141210]'
          }`}
        >
          <div className="relative">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {totalItemsCount > 0 && (
              <span className="absolute -right-2 -top-1.5 inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E21C21] px-1 font-mono text-[10px] font-bold text-white tabular-nums">
                {totalItemsCount}
              </span>
            )}
          </div>
          <span>Carrinho</span>
        </button>

        <button
          type="button"
          onClick={onSelectContato}
          className={`flex h-full flex-col items-center justify-center gap-1 text-[11px] font-medium cursor-pointer ${
            activeSection === 'contato'
              ? 'text-[#E21C21]'
              : 'text-[#5C5752] hover:text-[#141210]'
          }`}
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          <span>Contato</span>
        </button>
      </div>
    </nav>
  );
};
