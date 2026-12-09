/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState, useCallback, useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { SegmentId } from './data/b2bCatalog';
import { useRouteSeo } from './utils/seo';
import { TopNav } from './components/TopNav';
import { CinematicHero } from './components/CinematicHero';
import { VerticalTripleCarousel } from './components/VerticalTripleCarousel';
import { CrocanciaTransitionSection } from './components/CrocanciaTransitionSection';
import { MassaOrigemSection } from './components/MassaOrigemSection';
import { SegmentsSection } from './components/SegmentsSection';
import { InstitutionalStorySection } from './components/InstitutionalStorySection';
import { GoogleReviewsSection } from './components/GoogleReviewsSection';
import { LocalAuthoritySection } from './components/LocalAuthoritySection';
import { BlogPreviewSection } from './components/BlogPreviewSection';
import { B2BQuoteSection } from './components/B2BQuoteSection';
import { BlogIndexPage } from './components/BlogIndexPage';
import { BlogArticlePage } from './components/BlogArticlePage';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

const PastelariaDeliveryPage = lazy(
  () => import('./features/delivery/PastelariaDeliveryPage')
);

function HomeView({
  selectedSegment,
  selectedProductNames,
  motionPaused,
  onToggleMotionPaused,
  onSelectSegmentForQuote,
  onToggleProductName,
  onStartQuote,
  onNavigate,
}: {
  selectedSegment: SegmentId;
  selectedProductNames: string[];
  motionPaused: boolean;
  onToggleMotionPaused: () => void;
  onSelectSegmentForQuote: (segmentId: SegmentId) => void;
  onToggleProductName: (productName: string) => void;
  onStartQuote: () => void;
  onNavigate: (path: string, hash?: string) => void;
}) {
  const homeStructuredData = useMemo(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${origin}/#webpage`,
        url: `${origin}/`,
        name: 'Fábrica de Massa de Pastel e Pão de Queijo | Sabor dos Corações',
        description:
          'Compre massa de pastel sequinha e crocante e pão de queijo congelado direto da fábrica. Atendemos pastelarias, lanchonetes, conveniências e buffets.',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${origin}/#website` },
        about: { '@id': `${origin}/#organization` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${origin}/`,
          },
        ],
      },
    ];
  }, []);

  useRouteSeo({
    title: 'Fábrica de Massa de Pastel e Pão de Queijo | Sabor dos Corações',
    description:
      'Compre massa de pastel sequinha e crocante e pão de queijo congelado direto da fábrica. Atendemos pastelarias, lanchonetes, conveniências e buffets.',
    canonicalPath: '/',
    ogType: 'website',
    structuredData: homeStructuredData,
  });

  return (
    <>
      {/* 1ª Dobra: Fullscreen Hero Video */}
      <CinematicHero
        motionPaused={motionPaused}
        onToggleMotionPaused={onToggleMotionPaused}
      />

      {/* 2ª Dobra: Carrossel Vertical de Três Colunas Paralelas */}
      <VerticalTripleCarousel
        motionPaused={motionPaused}
        onToggleMotionPaused={onToggleMotionPaused}
        onStartQuote={onStartQuote}
      />

      {/* Transição Cinematográfica entre 2ª e 3ª Dobra: pastel-crocancia.mp4 */}
      <CrocanciaTransitionSection motionPaused={motionPaused} />

      {/* 3ª Dobra: Compra direta da fábrica com massa-origem.mp4 */}
      <MassaOrigemSection
        motionPaused={motionPaused}
        onStartQuote={onStartQuote}
      />

      {/* Segmentos Atendidos */}
      <SegmentsSection onSelectSegmentForQuote={onSelectSegmentForQuote} />

      {/* Entrevista Institucional Original no YouTube */}
      <InstitutionalStorySection />

      {/* Reputação e Prova Social no Google (4,8 de 5 · 57 avaliações) */}
      <GoogleReviewsSection />

      {/* Autoridade Pública, Avaliações no Google & Regiões Atendidas */}
      <LocalAuthoritySection />

      {/* Conteúdo Editorial do Blog na Homepage */}
      <BlogPreviewSection onNavigate={onNavigate} />

      {/* Conversão Direta da Fábrica */}
      <B2BQuoteSection
        selectedSegment={selectedSegment}
        selectedProductNames={selectedProductNames}
        onToggleProductName={onToggleProductName}
      />
    </>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [blogInitialCategory, setBlogInitialCategory] =
    useState<string>('Todos');
  const [selectedSegment, setSelectedSegment] =
    useState<SegmentId>('pastelarias');
  const [selectedProductNames, setSelectedProductNames] = useState<string[]>(
    []
  );
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('motion-paused', motionPaused);
  }, [motionPaused]);

  const scrollToElement = useCallback(
    (hashId: string) => {
      const id = hashId.replace('#', '');
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({
            behavior: motionPaused ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      });
    },
    [motionPaused]
  );

  const navigateTo = useCallback(
    (path: string, hash?: string, categoryFilter?: string) => {
      if (categoryFilter) {
        setBlogInitialCategory(categoryFilter);
      } else if (path === '/blog') {
        setBlogInitialCategory('Todos');
      }

      const targetUrl = hash ? `${path}${hash}` : path;
      if (window.location.pathname !== path) {
        window.history.pushState({}, '', targetUrl);
        setCurrentPath(path);
        if (!hash) {
          window.scrollTo({ top: 0, behavior: motionPaused ? 'auto' : 'smooth' });
        }
      } else if (hash) {
        window.history.replaceState({}, '', targetUrl);
      }

      if (hash) {
        setTimeout(() => scrollToElement(hash), 60);
      }
    },
    [motionPaused, scrollToElement]
  );

  const handleStartQuote = () => {
    navigateTo('/', '#cotacao');
  };

  const handleSelectSegmentForQuote = (segmentId: SegmentId) => {
    setSelectedSegment(segmentId);
    navigateTo('/', '#cotacao');
  };

  const handleToggleProductName = (productName: string) => {
    setSelectedProductNames((prev) =>
      prev.includes(productName)
        ? prev.filter((name) => name !== productName)
        : [...prev, productName]
    );
  };

  const normalizedPath =
    currentPath.length > 1 && currentPath.endsWith('/')
      ? currentPath.slice(0, -1)
      : currentPath;

  const isPastelariaRoute =
    normalizedPath === '/pastelaria' ||
    normalizedPath.startsWith('/pastelaria/');
  const isBlogIndex = normalizedPath === '/blog';
  const blogArticleMatch = normalizedPath.startsWith('/blog/')
    ? normalizedPath.slice('/blog/'.length)
    : null;

  return (
    <MotionConfig reducedMotion={motionPaused ? 'always' : 'user'}>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#E21C21] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#F2F2F2]"
      >
        Pular para o conteúdo principal
      </a>

      {isPastelariaRoute ? (
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[#090807] text-sm text-[#F2F2F2]/80">
              Carregando cardápio da Pastelaria Sabor dos Corações...
            </div>
          }
        >
          <PastelariaDeliveryPage onNavigate={navigateTo} />
        </Suspense>
      ) : (
        <div className="min-h-screen bg-[#090807] text-[#F2F2F2]">
          <TopNav currentPath={normalizedPath} onNavigate={navigateTo} />

          <main id="conteudo-principal">
            {isBlogIndex ? (
              <BlogIndexPage
                initialCategory={blogInitialCategory}
                onNavigate={navigateTo}
              />
            ) : blogArticleMatch ? (
              <BlogArticlePage
                slug={blogArticleMatch}
                onNavigate={navigateTo}
              />
            ) : (
              <HomeView
                selectedSegment={selectedSegment}
                selectedProductNames={selectedProductNames}
                motionPaused={motionPaused}
                onToggleMotionPaused={() => setMotionPaused((prev) => !prev)}
                onSelectSegmentForQuote={handleSelectSegmentForQuote}
                onToggleProductName={handleToggleProductName}
                onStartQuote={handleStartQuote}
                onNavigate={navigateTo}
              />
            )}
          </main>

          <Footer onNavigate={navigateTo} />

          <FloatingWhatsApp currentPath={normalizedPath} />
        </div>
      )}
    </MotionConfig>
  );
}
