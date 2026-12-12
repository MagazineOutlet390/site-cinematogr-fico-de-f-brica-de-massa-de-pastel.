import {routeChanged} from './utils/measurement';
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy, useEffect, useState, useCallback, useMemo } from 'react';
import { MotionConfig } from 'motion/react';
import { SegmentId } from './data/b2bCatalog';
import { useRouteSeo } from './utils/seo';
import { SITE_ORIGIN } from './utils/siteOrigin';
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
import { ArrowLeft } from 'lucide-react';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ShimmerHeading } from './components/ShimmerHeading';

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
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        '@id': `${SITE_ORIGIN}/#webpage`,
        url: `${SITE_ORIGIN}/`,
        name: 'Fábrica de Massa de Pastel | Sabor dos Corações',
        description:
          'Massa de pastel sequinha e crocante e pão de queijo congelado direto da fábrica. Atendemos pastelarias, lanchonetes e outros comércios.',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        about: { '@id': `${SITE_ORIGIN}/#organization` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Início',
            item: `${SITE_ORIGIN}/`,
          },
        ],
      },
    ];
  }, []);

  useRouteSeo({
    title: 'Fábrica de Massa de Pastel | Sabor dos Corações',
    description:
      'Massa de pastel sequinha e crocante e pão de queijo congelado direto da fábrica. Atendemos pastelarias, lanchonetes e outros comércios.',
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

function NotFoundPage({
  onNavigate,
}: {
  onNavigate: (path: string, hash?: string) => void;
}) {
  useRouteSeo({
    title: 'Página não encontrada | Sabor dos Corações',
    description:
      'O endereço solicitado não foi encontrado no site da Fábrica de Massa de Pastel Sabor dos Corações.',
    ogType: 'website',
    robotsContent: 'noindex, nofollow',
  });

  return (
    <section
      aria-labelledby="not-found-heading"
      className="min-h-[75vh] bg-[#F2F2F2] pt-36 pb-24 text-[#141210]"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center space-y-6">
        <p className="font-mono text-xs tracking-[0.08em] text-[#E21C21]">
          Erro 404
        </p>
        <ShimmerHeading
          as="h1"
          tone="light-bg"
          id="not-found-heading"
          className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.1]"
        >
          Página não encontrada
        </ShimmerHeading>
        <p className="text-base leading-relaxed text-[#5C5752]">
          O endereço solicitado não existe ou foi movido. Utilize os links abaixo
          para acessar a página inicial da fábrica ou o blog.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para a página inicial</span>
          </a>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex min-h-[44px] items-center rounded-md border border-[#141210]/20 px-5 py-2.5 text-sm font-semibold text-[#141210] transition-colors hover:border-[#E21C21] hover:text-[#E21C21]"
          >
            Ir para o Blog
          </a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  useEffect(() => { routeChanged(); }, [currentPath]);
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

  const isHome = normalizedPath === '/' || normalizedPath === '/index.html';
  const isPastelariaRoute = normalizedPath === '/pastelaria';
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
            ) : isHome ? (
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
            ) : (
              <NotFoundPage onNavigate={navigateTo} />
            )}
          </main>

          <Footer onNavigate={navigateTo} />

          <FloatingWhatsApp currentPath={normalizedPath} />
        </div>
      )}
    </MotionConfig>
  );
}
