import React, { useState } from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogPosts';
import { useRouteSeo } from '../utils/seo';
import { SITE_ORIGIN } from '../utils/siteOrigin';
import { ShimmerHeading } from './ShimmerHeading';

interface BlogIndexPageProps {
  initialCategory?: string;
  onNavigate: (path: string, hash?: string) => void;
}

export const BlogIndexPage: React.FC<BlogIndexPageProps> = ({
  initialCategory = 'Todos',
  onNavigate,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);


  useRouteSeo({
    title: 'Blog — Sabor dos Corações | Dicas para Pastelarias e Alimentação',
    description:
      'Artigos práticos sobre massa de pastel sequinha e crocante, conservação, pão de queijo congelado e abastecimento direto da fábrica.',
    canonicalPath: '/blog',
    ogType: 'website',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${SITE_ORIGIN}/blog#webpage`,
        url: `${SITE_ORIGIN}/blog`,
        name: 'Blog Sabor dos Corações — Dicas para Pastelarias e Alimentação',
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
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: `${SITE_ORIGIN}/blog`,
          },
        ],
      },
    ],
  });

  const filteredPosts =
    selectedCategory === 'Todos'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[#F2F2F2] pt-28 pb-20 text-[#141210]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex items-center gap-2 text-xs font-mono text-[#5C5752]">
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
            <li aria-current="page" className="font-semibold text-[#141210]">
              Blog Sabor dos Corações
            </li>
          </ol>
        </nav>

        {/* Editorial Header */}
        <header className="max-w-3xl space-y-4 border-b border-[#141210]/12 pb-10">
          <p className="font-mono text-xs tracking-[0.06em] text-[#E21C21]">
            Publicações Sabor dos Corações
          </p>
          <ShimmerHeading
            as="h1"
            tone="light-bg"
            className="font-editorial text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-[-0.025em]"
          >
            Dicas para pastelarias e negócios de alimentação.
          </ShimmerHeading>
          <p className="text-base sm:text-lg leading-relaxed text-[#5C5752]">
            Conteúdos sobre massa de pastel, preparo, crocância, conservação, pão de queijo e abastecimento direto da fábrica para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets.
          </p>
        </header>

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filtrar artigos por categoria"
          className="mt-8 flex flex-wrap items-center gap-2"
        >
          {BLOG_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#141210] text-[#F2F2F2]'
                    : 'border border-[#141210]/15 bg-white text-[#5C5752] hover:border-[#141210]/35 hover:text-[#141210]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Article Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-[#141210]/12 bg-white transition-colors hover:border-[#141210]/30"
            >
              <div>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="block aspect-[16/10] overflow-hidden bg-[#141210]"
                >
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                </a>

                <div className="p-6 space-y-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#5C5752]">
                    <span className="font-semibold text-[#E21C21]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={post.publishedAt}>
                      {new Date(`${post.publishedAt}T12:00:00`).toLocaleDateString(
                        'pt-BR'
                      )}
                    </time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <ShimmerHeading
                    as="h2"
                    tone="light-bg"
                    className="font-editorial text-xl sm:text-2xl font-semibold leading-snug"
                  >
                    <a
                      href={`/blog/${post.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(`/blog/${post.slug}`);
                      }}
                      className="block"
                    >
                      {post.title}
                    </a>
                  </ShimmerHeading>

                  <p className="text-sm leading-relaxed text-[#5C5752]">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#141210]/10 px-6 py-4 text-xs">
                <span className="text-[#5C5752]">{post.author}</span>
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#E21C21] hover:underline"
                >
                  <span>Ler artigo</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Contextual Commercial Internal Linking Band */}
        <section
          aria-label="Próximos passos comerciais"
          className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-lg border border-[#141210]/12 bg-[#141210] p-8 text-[#F2F2F2]"
        >
          <div className="max-w-xl space-y-2">
            <p className="font-mono text-xs text-[#E2C607]">
              Atendimento direto da fábrica
            </p>
            <ShimmerHeading
              as="h2"
              tone="dark-bg"
              className="font-editorial text-2xl sm:text-3xl font-medium"
            >
              Quer abastecer seu estabelecimento comprando direto da fábrica?
            </ShimmerHeading>
            <p className="text-sm text-[#F2F2F2]/75">
              Conheça nossas massas de pastel e pão de queijo congelado ou solicite seu orçamento diretamente pelo site.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="/#produtos"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#produtos');
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#F2F2F2]/20 px-4 py-2.5 text-sm font-medium text-[#F2F2F2] hover:border-[#E21C21] hover:text-[#FFFFFF] transition-colors"
            >
              Conhecer nossos produtos
            </a>
            <a
              href="/#cotacao"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/', '#cotacao');
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#E21C21] px-5 py-2.5 text-sm font-semibold text-[#F2F2F2] hover:bg-[#C4151A] transition-colors"
            >
              Solicitar orçamento
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
