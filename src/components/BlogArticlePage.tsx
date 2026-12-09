import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronRight,
  Copy,
  FileText,
  Layers,
  MessageCircle,
  Share2,
} from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS, BlogPost } from '../data/blogPosts';
import { OFFICIAL_CHANNELS } from '../data/b2bCatalog';
import { trackWhatsAppClick } from '../utils/analytics';
import { useRouteSeo } from '../utils/seo';
import { ShimmerHeading } from './ShimmerHeading';

interface BlogArticlePageProps {
  slug: string;
  onNavigate: (path: string, hash?: string, categoryFilter?: string) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  slug,
  onNavigate,
}) => {
  const post: BlogPost | undefined = useMemo(
    () => BLOG_POSTS.find((p) => p.slug === slug),
    [slug]
  );

  const [activeSectionId, setActiveSectionId] = useState<string>(
    post?.sections[0]?.id ?? ''
  );
  const [linkCopied, setLinkCopied] = useState(false);

  const structuredData = useMemo(() => {
    if (!post) return [];
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `${origin}/blog/${post.slug}`,
          },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${origin}/blog/${post.slug}#article`,
        headline: post.title,
        description: post.excerpt,
        image: `${origin}${post.coverImage}`,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: post.author,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${origin}/#organization`,
          name: OFFICIAL_CHANNELS.legalTitle,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${origin}/blog/${post.slug}#webpage`,
          isPartOf: { '@id': `${origin}/#website` },
        },
      },
    ];
  }, [post]);

  useRouteSeo({
    title: post
      ? `${post.title} — Blog Sabor dos Corações`
      : 'Artigo não encontrado — Blog Sabor dos Corações',
    description: post
      ? post.excerpt
      : 'Conteúdos editoriais da Fábrica de Massa de Pastel Sabor dos Corações.',
    canonicalPath: post ? `/blog/${post.slug}` : '/blog',
    ogType: post ? 'article' : 'website',
    robotsContent: post ? 'index, follow' : 'noindex, nofollow',
    structuredData,
  });

  useEffect(() => {
    if (!post) return;
    setActiveSectionId(post.sections[0]?.id ?? '');

    const headings = post.sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target?.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.1 }
    );

    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#F2F2F2] pt-32 pb-20 text-[#141210]">
        <div className="mx-auto max-w-3xl px-4 text-center space-y-5">
          <ShimmerHeading
            as="h1"
            tone="light-bg"
            className="font-editorial text-3xl sm:text-4xl font-semibold"
          >
            Artigo não encontrado
          </ShimmerHeading>
          <p className="text-base text-[#5C5752]">
            O conteúdo solicitado não está disponível neste endereço.
          </p>
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-[#F2F2F2]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Voltar para o Blog</span>
          </a>
        </div>
      </div>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((p) =>
    post.relatedSlugs.includes(p.slug)
  );
  const currentUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/blog/${post.slug}`
      : `/blog/${post.slug}`;

  const whatsappArticleUrl = `${OFFICIAL_CHANNELS.whatsappUrl}?text=${encodeURIComponent(
    `Olá, equipe Sabor dos Corações! Li o artigo "${post.title}" no blog e gostaria de solicitar um orçamento direto da fábrica.`
  )}`;

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2500);
    } catch {
      setLinkCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F2F2] pt-28 pb-24 text-[#141210]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5C5752]">
            <li>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/');
                }}
                className="hover:text-[#E21C21] transition-colors"
              >
                Início
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/blog');
                }}
                className="hover:text-[#E21C21] transition-colors"
              >
                Blog
              </a>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li
              aria-current="page"
              className="truncate max-w-[240px] sm:max-w-md font-semibold text-[#141210]"
            >
              {post.title}
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Main Article Column */}
          <article className="lg:col-span-8 space-y-8">
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5C5752]">
                <span className="font-semibold text-[#E21C21]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readingTime}</span>
              </div>

              <ShimmerHeading
                as="h1"
                tone="light-bg"
                className="font-editorial text-3xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.025em]"
              >
                {post.title}
              </ShimmerHeading>

              <p className="text-lg leading-relaxed text-[#5C5752]">
                {post.excerpt}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-y border-[#141210]/12 py-3 text-xs text-[#5C5752]">
                <span>
                  Por <strong className="text-[#141210]">{post.author}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Publicado em{' '}
                  <time dateTime={post.publishedAt}>
                    {new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString(
                      'pt-BR'
                    )}
                  </time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Atualizado em{' '}
                  <time dateTime={post.updatedAt}>
                    {new Date(`${post.updatedAt}T12:00:00`).toLocaleDateString(
                      'pt-BR'
                    )}
                  </time>
                </span>
              </div>
            </header>

            {/* Featured Image */}
            <figure className="overflow-hidden rounded-lg border border-[#141210]/10 bg-[#141210]">
              <img
                src={post.coverImage}
                alt={post.coverAlt}
                className="aspect-[16/9] w-full object-cover"
              />
            </figure>

            {/* Article Body Sections (all H2 use red-and-white shimmer) */}
            <div className="space-y-10 pt-2">
              {post.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`heading-${section.id}`}
                  className="scroll-mt-24 space-y-4"
                >
                  <ShimmerHeading
                    as="h2"
                    tone="light-bg"
                    id={`heading-${section.id}`}
                    className="font-editorial text-2xl sm:text-3xl font-semibold tracking-tight"
                  >
                    {section.heading}
                  </ShimmerHeading>
                  {section.paragraphs.map((paragraph, idx) => (
                    <p
                      key={idx}
                      className="text-base sm:text-[17px] leading-[1.75] text-[#2A2623]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Contextual Internal Links Block */}
            <div className="border-t border-[#141210]/12 pt-8">
              <p className="font-mono text-xs text-[#5C5752] mb-3">
                Leitura complementar e canais comerciais
              </p>
              <div className="flex flex-wrap gap-4 text-sm font-semibold">
                <a
                  href="/#produtos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#produtos');
                  }}
                  className="inline-flex items-center gap-1.5 text-[#E21C21] hover:underline"
                >
                  <span>Conhecer nossos produtos</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="/#cotacao"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#cotacao');
                  }}
                  className="inline-flex items-center gap-1.5 text-[#141210] hover:text-[#E21C21] transition-colors"
                >
                  <span>Solicitar orçamento direto da fábrica</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Editorial Sticky Sidebar (Desktop sticky, Mobile cleanly stacked) */}
          <aside
            aria-label="Barra lateral editorial do artigo"
            className="lg:col-span-4 lg:sticky lg:top-24 space-y-6"
          >
            {/* 1. Navigable Table of Contents */}
            <div className="rounded-lg border border-[#141210]/12 bg-white p-5 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5C5752]">
                Neste artigo
              </h3>
              <nav aria-label="Índice do artigo">
                <ul className="space-y-1.5">
                  {post.sections.map((section) => {
                    const isReading = activeSectionId === section.id;
                    return (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            const target = document.getElementById(section.id);
                            if (target) {
                              target.scrollIntoView({ behavior: 'smooth' });
                              setActiveSectionId(section.id);
                            }
                          }}
                          aria-current={isReading ? 'location' : undefined}
                          className={`block rounded px-2.5 py-1.5 text-sm transition-colors ${
                            isReading
                              ? 'bg-[#E21C21]/10 font-semibold text-[#E21C21]'
                              : 'text-[#5C5752] hover:text-[#141210]'
                          }`}
                        >
                          {section.heading}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* 2. Commercial Actions: Quote, WhatsApp, Catalog, Blog Index */}
            <div className="rounded-lg border border-[#141210]/12 bg-[#141210] p-5 text-[#F2F2F2] space-y-3">
              <h3 className="font-editorial text-xl font-medium text-[#F2F2F2]">
                Atendimento direto da fábrica
              </h3>
              <p className="text-xs leading-relaxed text-[#F2F2F2]/75">
                Fale com a fábrica para consultar produtos disponíveis e condições comerciais para seu estabelecimento.
              </p>

              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href="/#cotacao"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#cotacao');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#E21C21] px-4 py-2 text-xs sm:text-sm font-semibold text-[#F2F2F2] transition-colors hover:bg-[#C4151A]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Solicitar orçamento</span>
                </a>

                <a
                  href={whatsappArticleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick({
                      source: 'blog_sidebar_whatsapp',
                      contextLabel: post.slug,
                    })
                  }
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-[#E2C607] px-4 py-2 text-xs sm:text-sm font-bold text-[#141210] transition-colors hover:bg-[#d1b706]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp da fábrica</span>
                </a>

                <a
                  href="/#produtos"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', '#produtos');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#F2F2F2]/20 px-4 py-2 text-xs sm:text-sm font-medium text-[#F2F2F2] transition-colors hover:border-[#E21C21] hover:text-[#FFFFFF]"
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Conhecer nossos produtos</span>
                </a>

                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/blog');
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-[#F2F2F2]/12 px-4 py-2 text-xs font-medium text-[#F2F2F2]/80 transition-colors hover:border-[#F2F2F2]/30 hover:text-[#F2F2F2]"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Todos os artigos do Blog</span>
                </a>
              </div>
            </div>

            {/* 3. Related Articles */}
            {relatedPosts.length > 0 && (
              <div className="rounded-lg border border-[#141210]/12 bg-white p-5 space-y-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5C5752]">
                  Artigos relacionados
                </h3>
                <ul className="divide-y divide-[#141210]/10">
                  {relatedPosts.map((rel) => (
                    <li key={rel.slug} className="py-2.5 first:pt-0 last:pb-0">
                      <a
                        href={`/blog/${rel.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`/blog/${rel.slug}`);
                        }}
                        className="group block space-y-1"
                      >
                        <span className="font-mono text-[11px] text-[#E21C21]">
                          {rel.category}
                        </span>
                        <span className="block text-sm font-semibold text-[#141210] group-hover:text-[#E21C21] transition-colors">
                          {rel.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* 4. Categories */}
            <div className="rounded-lg border border-[#141210]/12 bg-white p-5 space-y-3">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5C5752]">
                Categorias
              </h3>
              <div className="flex flex-wrap gap-2">
                {BLOG_CATEGORIES.filter((c) => c !== 'Todos').map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onNavigate('/blog', undefined, cat)}
                    className="min-h-[36px] rounded border border-[#141210]/15 bg-[#F2F2F2] px-3 py-1 text-xs font-medium text-[#141210] transition-colors hover:border-[#E21C21] hover:text-[#E21C21] cursor-pointer"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 5. Share Controls */}
            <div className="rounded-lg border border-[#141210]/12 bg-white p-5 space-y-3">
              <h3 className="flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#5C5752]">
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Compartilhar</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `${post.title} — ${currentUrl}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center rounded border border-[#141210]/18 px-3 py-1.5 text-xs font-medium text-[#141210] hover:border-[#E21C21] hover:text-[#E21C21] transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    currentUrl
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[38px] items-center rounded border border-[#141210]/18 px-3 py-1.5 text-xs font-medium text-[#141210] hover:border-[#E21C21] hover:text-[#E21C21] transition-colors"
                >
                  LinkedIn
                </a>
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#141210]/18 px-3 py-1.5 text-xs font-medium text-[#141210] hover:border-[#E21C21] hover:text-[#E21C21] transition-colors cursor-pointer"
                >
                  {linkCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#E21C21]" aria-hidden="true" />
                      <span>Link copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar link</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};
