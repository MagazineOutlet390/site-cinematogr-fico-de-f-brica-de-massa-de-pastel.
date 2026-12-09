import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';
import { TextReveal } from './MotionPrimitives';
import { ShimmerHeading } from './ShimmerHeading';

interface BlogPreviewSectionProps {
  onNavigate: (path: string, hash?: string) => void;
}

export const BlogPreviewSection: React.FC<BlogPreviewSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section
      id="conteudo-editorial"
      aria-labelledby="blog-preview-heading"
      className="border-t border-[#141210]/10 bg-[#F2F2F2] py-20 sm:py-28 text-[#141210]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between border-b border-[#141210]/12 pb-8">
          <TextReveal className="max-w-2xl space-y-3">
            <p className="font-mono text-xs tracking-[0.06em] text-[#E21C21]">
              Blog Sabor dos Corações
            </p>
            <ShimmerHeading
              as="h2"
              tone="light-bg"
              id="blog-preview-heading"
              className="font-editorial text-3xl sm:text-4xl font-semibold leading-[1.1] tracking-[-0.025em]"
            >
              Dicas para pastelarias e negócios de alimentação.
            </ShimmerHeading>
            <p className="text-base leading-relaxed text-[#5C5752]">
              Conteúdos sobre massa de pastel, preparo, crocância, conservação, pão de queijo e abastecimento de estabelecimentos comerciais.
            </p>
          </TextReveal>

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/blog');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#141210]/20 px-4 py-2 text-sm font-semibold text-[#141210] transition-colors hover:border-[#E21C21] hover:text-[#E21C21] whitespace-nowrap self-start md:self-end"
          >
            <span>Explorar todos os artigos</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {BLOG_POSTS.map((post) => (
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

                <div className="p-6 space-y-2.5">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-[#5C5752]">
                    <span className="font-semibold text-[#E21C21]">
                      {post.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                  </div>

                  <h3 className="font-editorial text-xl font-semibold leading-snug text-[#141210] group-hover:text-[#E21C21] transition-colors">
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
                  </h3>

                  <p className="text-sm leading-relaxed text-[#5C5752]">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#141210]/10 px-6 py-3.5">
                <a
                  href={`/blog/${post.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/blog/${post.slug}`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E21C21] hover:underline"
                >
                  <span>Ler artigo</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
