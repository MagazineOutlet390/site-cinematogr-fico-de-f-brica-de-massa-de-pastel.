import React from 'react';
import { Clock, MapPin, Phone, ShoppingBag, WifiOff } from 'lucide-react';
import { BrandMark } from '../../../components/BrandMark';
import { PastelariaConfig } from '../types/delivery';
import { OperatingStatusReport } from '../utils/operatingHours';
import { PWAInstallButton } from './PWAInstallButton';

interface PastelariaHeaderProps {
  config: PastelariaConfig;
  operatingStatus: OperatingStatusReport;
  totalItemsCount: number;
  isOnline: boolean;
  onOpenCart: () => void;
  onNavigateHome: () => void;
  onScrollToSection: (sectionId: string) => void;
}

export const PastelariaHeader: React.FC<PastelariaHeaderProps> = ({
  config,
  operatingStatus,
  totalItemsCount,
  isOnline,
  onOpenCart,
  onNavigateHome,
  onScrollToSection,
}) => {
  const statusDotClass =
    operatingStatus.status === 'open'
      ? 'bg-emerald-400'
      : operatingStatus.status === 'closed' ||
          operatingStatus.status === 'temporarily_unavailable'
        ? 'bg-[#E21C21]'
        : 'bg-amber-400';

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2F2F2]/10 bg-[#090807]/96 text-[#F2F2F2] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* Left: Brand Logo + Pastelaria Identifier + Operating Status */}
        <div className="flex items-center gap-3 min-w-0">
          <a
            href="/pastelaria"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection('pastelaria-topo');
            }}
            aria-label="Pastelaria Sabor dos Corações — Início"
            className="inline-flex items-center gap-2.5 shrink-0"
          >
            <BrandMark size="header" />
          </a>

          <div className="hidden xs:flex flex-col min-w-0 border-l border-[#F2F2F2]/15 pl-3">
            <span className="text-xs font-semibold tracking-wide text-[#F2F2F2] truncate">
              Sabor dos Corações · Pastelaria
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-[#F2F2F2]/72 truncate">
              <span
                className={`h-1.5 w-1.5 rounded-full shrink-0 ${statusDotClass}`}
                aria-hidden="true"
              />
              <span className="truncate">{operatingStatus.badgeLabel}</span>
            </span>
          </div>
        </div>

        {/* Right: Quick Links, Install Prompt, Discreet Factory Link & Cart Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onScrollToSection('pastelaria-localizacao')}
            className="hidden md:inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#F2F2F2]/80 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
          >
            <MapPin className="h-3.5 w-3.5 text-[#E21C21]" aria-hidden="true" />
            <span>Localização</span>
          </button>

          <button
            type="button"
            onClick={() => onScrollToSection('pastelaria-contato')}
            className="hidden md:inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-[#F2F2F2]/80 transition-colors hover:bg-white/5 hover:text-white cursor-pointer"
          >
            <Phone className="h-3.5 w-3.5 text-[#E21C21]" aria-hidden="true" />
            <span>Contato</span>
          </button>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hidden sm:inline-flex min-h-[36px] items-center rounded-md border border-[#F2F2F2]/15 px-2.5 py-1.5 text-[11px] font-medium text-[#F2F2F2]/75 transition-colors hover:border-[#F2F2F2]/35 hover:text-white whitespace-nowrap"
          >
            Conheça nossa fábrica
          </a>

          <PWAInstallButton />

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Abrir carrinho com ${totalItemsCount} ${
              totalItemsCount === 1 ? 'item' : 'itens'
            }`}
            className="relative inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#E21C21] px-3.5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#C4151A] active:scale-[0.98] cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Pedido</span>
            <span className="inline-flex min-w-[20px] h-5 items-center justify-center rounded-full bg-white px-1.5 font-mono text-[11px] font-bold text-[#090807] tabular-nums">
              {totalItemsCount}
            </span>
          </button>
        </div>
      </div>

      {/* Compact Mobile Operating Status Strip */}
      <div className="flex sm:hidden items-center justify-between border-t border-[#F2F2F2]/10 bg-[#12100E] px-4 py-1.5 text-[11px] text-[#F2F2F2]/80">
        <span className="inline-flex items-center gap-1.5 truncate">
          <Clock className="h-3 w-3 text-[#E21C21] shrink-0" aria-hidden="true" />
          <span className="truncate">{operatingStatus.badgeLabel}</span>
        </span>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="font-medium text-[#F2F2F2]/70 underline-offset-2 hover:underline shrink-0 ml-2"
        >
          Conheça nossa fábrica
        </a>
      </div>

      {/* Explicit Demo Mode Notice Banner */}
      {config.demoMode && (
        <div
          role="note"
          className="border-t border-amber-400/25 bg-[#1B170E] px-4 py-2 text-center text-[11px] sm:text-xs text-amber-200"
        >
          <strong className="font-semibold text-amber-300">Modo Demonstração:</strong>{' '}
          Cardápio e preços ilustrativos para testes do MVP. Os pedidos não são enviados a um WhatsApp real até a ativação comercial.
        </div>
      )}

      {/* Offline Status Banner */}
      {!isOnline && (
        <div
          role="status"
          className="flex items-center justify-center gap-2 border-t border-red-500/30 bg-[#3B0D0E] px-4 py-2 text-xs font-medium text-red-100"
        >
          <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Você está offline. Navegando no cardápio em cache — a finalização de pedidos requer conexão com a internet.
          </span>
        </div>
      )}
    </header>
  );
};
