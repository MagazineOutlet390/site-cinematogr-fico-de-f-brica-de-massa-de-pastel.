import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#F2F2F2]/20 bg-[#1A1715] px-3 py-1.5 text-xs font-medium text-[#F2F2F2] transition-colors hover:border-[#E21C21] hover:text-white cursor-pointer whitespace-nowrap"
      >
        <Download className="h-3.5 w-3.5 text-[#E21C21]" aria-hidden="true" />
        <span className="hidden sm:inline">Instalar app</span>
        <span className="sm:hidden">App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#F2F2F2]/20 bg-[#1A1715] px-3 py-1.5 text-xs font-medium text-[#F2F2F2] transition-colors hover:border-[#E21C21] cursor-pointer whitespace-nowrap"
        >
          <Download className="h-3.5 w-3.5 text-[#E21C21]" aria-hidden="true" />
          <span className="hidden sm:inline">Instalar no iOS</span>
          <span className="sm:hidden">App</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-sm rounded-t-2xl sm:rounded-2xl bg-white p-6 text-[#141210] shadow-2xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <h3
                  id="ios-install-title"
                  className="font-editorial text-xl font-semibold text-[#141210]"
                >
                  Instalar no iPhone ou iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Fechar instruções"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#5C5752] hover:bg-black/5 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-[#3F3B37] list-decimal pl-5">
                <li>
                  Toque no botão <strong className="inline-flex items-center gap-1"><Share className="h-3.5 w-3.5" /> Compartilhar</strong> na barra do Safari.
                </li>
                <li>
                  Role as opções e toque em <strong>Adicionar à Tela de Início</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full min-h-[44px] rounded-lg bg-[#E21C21] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C4151A] cursor-pointer"
              >
                Entendi
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
