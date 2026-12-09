import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface TopNavProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Produtos', path: '/', hash: '#produtos' },
  { label: 'Direto da Fábrica', path: '/', hash: '#a-massa' },
  { label: 'Segmentos', path: '/', hash: '#segmentos' },
  { label: 'História', path: '/', hash: '#historia' },
  { label: 'Blog', path: '/blog' },
  { label: 'Localização', path: '/', hash: '#autoridade' },
  { label: 'Pastelaria | Peça online', path: '/pastelaria' },
];

export const TopNav: React.FC<TopNavProps> = ({ currentPath, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isBlogRoute = currentPath.startsWith('/blog');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
    hash?: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path, hash);
  };

  const solidHeader = scrolled || isBlogRoute;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-200 ${
        solidHeader
          ? 'border-b border-[#F2F2F2]/10 bg-[#090807]/94 backdrop-blur-md'
          : 'bg-gradient-to-b from-[#090807]/88 via-[#090807]/50 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 sm:h-[72px] max-w-7xl items-center justify-between gap-4 lg:gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Official Sabor dos Corações Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/', '#topo')}
          className="inline-flex items-center whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2"
          aria-label="Sabor dos Corações — Ir para a página inicial"
        >
          <BrandMark size="header" />
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-4 xl:gap-5 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.path === '/blog' && isBlogRoute) ||
              (item.path === '/pastelaria' && currentPath === '/pastelaria');
            const isPastelaria = item.path === '/pastelaria';
            return (
              <a
                key={item.label}
                href={item.hash ? `${item.path}${item.hash}` : item.path}
                onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#E21C21]'
                    : isPastelaria
                      ? 'text-[#E2C607] hover:text-white'
                      : 'text-[#F2F2F2]/85 hover:text-[#F2F2F2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/#cotacao"
            onClick={(e) => handleLinkClick(e, '/', '#cotacao')}
            className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#E21C21] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F2F2F2] transition-colors duration-150 hover:bg-[#C4151A] whitespace-nowrap shrink-0"
          >
            Solicitar orçamento
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#F2F2F2] transition-colors hover:bg-[#F2F2F2]/10 lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer with Official Logo */}
      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Navegação mobile"
          className="border-t border-[#F2F2F2]/10 bg-[#090807]/98 px-4 py-5 backdrop-blur-md lg:hidden"
        >
          <div className="mb-4 border-b border-[#F2F2F2]/10 pb-4">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/', '#topo')}
              aria-label="Sabor dos Corações — Página inicial"
            >
              <BrandMark size="drawer" />
            </a>
          </div>
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.hash ? `${item.path}${item.hash}` : item.path}
                  onClick={(e) => handleLinkClick(e, item.path, item.hash)}
                  className="flex min-h-[44px] items-center rounded-md px-3 text-base font-medium text-[#F2F2F2]/90 transition-colors hover:bg-[#E21C21]/15 hover:text-[#F2F2F2]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
