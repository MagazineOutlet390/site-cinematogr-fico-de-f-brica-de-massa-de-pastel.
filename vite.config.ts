import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {siteUrl} from './src/utils/siteOrigin';
import {BLOG_POSTS} from './src/data/blogPosts';
import {PASTELARIA_CONFIG} from './src/features/delivery/config/pastelariaConfig';

interface StaticRouteOptions {
  title: string;
  description: string;
  robots: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  themeColor?: string;
  appleTouchIcon?: string;
  manifestHref?: string;
  keepHeroPosterPreload?: boolean;
  structuredData?: unknown;
  rootHtml?: string;
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function absolutizeSchemaUrl(key: string, value: unknown): unknown {
  if (['@id', 'url', 'image', 'logo', 'item'].includes(key) &&
      typeof value === 'string' && value.startsWith('/')) {
    return siteUrl(value);
  }
  return value;
}

function buildStaticRouteHtml(baseHtml: string, options: StaticRouteOptions): string {
  let html = baseHtml;
  const safeTitle = escapeHtmlText(options.title);
  const safeTitleAttr = escapeHtmlAttr(options.title);
  const safeDescAttr = escapeHtmlAttr(options.description);
  const safeRobotsAttr = escapeHtmlAttr(options.robots);
  const ogType = options.ogType ?? 'website';
  const ogImage = escapeHtmlAttr(siteUrl(options.ogImage ?? '/images/hero-poster.webp'));
  html = html.replace(/<meta\s+property="og:url"[\s\S]*?\/>/, options.canonicalPath ? `<meta property="og:url" content="${escapeHtmlAttr(siteUrl(options.canonicalPath))}" />` : '');
  if (options.ogImage && options.ogImage !== '/images/hero-poster.webp') {
    html = html.replace(/<meta\s+property="og:image:(?:width|height|alt)"[^>]*\/>/g, '');
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);

  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${safeDescAttr}" />`
  );

  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/,
    `<meta name="robots" content="${safeRobotsAttr}" />`
  );

  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/>/,
    `<meta property="og:type" content="${ogType}" />`
  );

  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/,
    `<meta property="og:title" content="${safeTitleAttr}" />`
  );

  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${safeDescAttr}" />`
  );

  html = html.replace(
    /<meta\s+property="og:image"[\s\S]*?\/>/,
    `<meta property="og:image" content="${ogImage}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/,
    `<meta name="twitter:title" content="${safeTitleAttr}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${safeDescAttr}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:image"[\s\S]*?\/>/,
    `<meta name="twitter:image" content="${ogImage}" />`
  );

  if (options.themeColor) {
    html = html.replace(
      /<meta\s+name="theme-color"[\s\S]*?\/>/,
      `<meta name="theme-color" content="${escapeHtmlAttr(options.themeColor)}" />`
    );
  }

  if (options.appleTouchIcon) {
    html = html.replace(
      /<link\s+rel="apple-touch-icon"[\s\S]*?\/>/,
      `<link rel="apple-touch-icon" href="${escapeHtmlAttr(options.appleTouchIcon)}" />`
    );
  }

  if (options.keepHeroPosterPreload === false) {
    html = html.replace(
      /\s*<!-- Preload LCP Hero Poster Image[\s\S]*?-->\s*<link\s+rel="preload"[^>]*href="\/images\/hero-poster\.webp"[^>]*\/>/,
      ''
    );
  }

  const headAdditions: string[] = [];
  if (options.canonicalPath) {
    headAdditions.push(
      `    <link rel="canonical" href="${escapeHtmlAttr(siteUrl(options.canonicalPath))}" />`
    );
  }
  if (options.manifestHref) {
    headAdditions.push(
      `    <link rel="manifest" href="${escapeHtmlAttr(options.manifestHref)}" />`
    );
  }
  if (options.structuredData) {
    const serialized = JSON.stringify(options.structuredData, absolutizeSchemaUrl).replace(/</g, '\\u003c');
    headAdditions.push(
      `    <script type="application/ld+json" id="route-jsonld">${serialized}</script>`
    );
  }

  if (headAdditions.length > 0) {
    html = html.replace('</head>', `${headAdditions.join('\n')}\n  </head>`);
  }

  if (options.rootHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${options.rootHtml}</div>`);
  }

  return html;
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      // Generates route-specific HTML files and 404.html for Cloudflare Workers Static Assets
      // (drop-trailing-slash + 404-page), preserving SEO metadata, JSON-LD, and real HTTP 404s.
      {
        name: 'emit-cloudflare-static-routes',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const baseHtmlPath = path.join(distDir, 'index.html');
          if (!fs.existsSync(baseHtmlPath)) {
            return;
          }

          // Guard against accidental _redirects loop files
          const distRedirects = path.join(distDir, '_redirects');
          if (fs.existsSync(distRedirects)) {
            fs.unlinkSync(distRedirects);
          }

          const baseHtml = fs.readFileSync(baseHtmlPath, 'utf-8').replace(
            /(<script type="application\/ld\+json" id="base-org-schema">)([\s\S]*?)(<\/script>)/,
            (_, opening, data, closing) =>
              opening + JSON.stringify(JSON.parse(data), absolutizeSchemaUrl).replace(/</g, '\\u003c') + closing
          );

          const blogIndexListHtml = BLOG_POSTS.map(
            (p) =>
              `<li><article><h2><a href="/blog/${escapeHtmlAttr(p.slug)}">${escapeHtmlText(p.title)}</a></h2><p>${escapeHtmlText(p.excerpt)}</p></article></li>`
          ).join('');

          const homeTitle = 'Fábrica de Massa de Pastel | Sabor dos Corações';
          const homeDescription =
            'Massa de pastel sequinha e crocante e pão de queijo congelado direto da fábrica. Atendemos pastelarias, lanchonetes e outros comércios.';
          const homeHtml = buildStaticRouteHtml(baseHtml, {
            title: homeTitle,
            description: homeDescription,
            robots: 'index, follow',
            canonicalPath: '/',
            structuredData: {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              '@id': '/#webpage',
              url: '/',
              name: homeTitle,
              description: homeDescription,
              inLanguage: 'pt-BR',
              isPartOf: {'@id': '/#website'},
              about: {'@id': '/#organization'},
            },
            // React mounts the existing cinematic view over this initial HTML.
            rootHtml: `<main><h1>Fábrica de massa de pastel sequinha e crocante.</h1><p>Massas de pastel e pão de queijo congelado para pastelarias, lanchonetes, padarias, lojas de conveniência e buffets. Compre direto da fábrica.</p><section><h2><a href="/blog">Blog Sabor dos Corações</a></h2><ul>${blogIndexListHtml}</ul></section></main>`,
          });
          fs.writeFileSync(baseHtmlPath, homeHtml, 'utf-8');

          // 1. /blog -> dist/blog.html
          const blogIndexHtml = buildStaticRouteHtml(baseHtml, {
            title: 'Blog — Sabor dos Corações | Dicas para Pastelarias e Alimentação',
            description:
              'Artigos práticos sobre massa de pastel sequinha e crocante, conservação, pão de queijo congelado e abastecimento direto da fábrica.',
            robots: 'index, follow',
            canonicalPath: '/blog',
            ogType: 'website',
            keepHeroPosterPreload: false,
            structuredData: [
              {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                '@id': '/blog#webpage',
                url: '/blog',
                name: 'Blog Sabor dos Corações — Dicas para Pastelarias e Alimentação',
                isPartOf: {'@id': '/#website'},
                about: {'@id': '/#organization'},
              },
              {
                '@context': 'https://schema.org',
                '@type': 'BreadcrumbList',
                itemListElement: [
                  {'@type': 'ListItem', position: 1, name: 'Início', item: '/'},
                  {'@type': 'ListItem', position: 2, name: 'Blog', item: '/blog'},
                ],
              },
            ],
            rootHtml: `<main><h1>Dicas para pastelarias e negócios de alimentação.</h1><p>Conteúdos sobre massa de pastel, preparo, crocância, conservação, pão de queijo e abastecimento direto da fábrica.</p><ul>${blogIndexListHtml}</ul></main>`,
          });
          fs.writeFileSync(path.join(distDir, 'blog.html'), blogIndexHtml, 'utf-8');

          // 2. /blog/<slug> -> dist/blog/<slug>.html
          const blogOutDir = path.join(distDir, 'blog');
          fs.mkdirSync(blogOutDir, {recursive: true});

          for (const post of BLOG_POSTS) {
            const sectionsHtml = post.sections
              .map(
                (section) =>
                  `<section id="${escapeHtmlAttr(section.id)}"><h2>${escapeHtmlText(section.heading)}</h2>${section.paragraphs
                    .map((para) => `<p>${escapeHtmlText(para)}</p>`)
                    .join('')}</section>`
              )
              .join('');

            const articleHtml = buildStaticRouteHtml(baseHtml, {
              title: `${post.title} — Blog Sabor dos Corações`,
              description: post.excerpt,
              robots: 'index, follow',
              canonicalPath: `/blog/${post.slug}`,
              ogType: 'article',
              ogImage: post.coverImage,
              keepHeroPosterPreload: post.coverImage === '/images/hero-poster.webp',
              structuredData: [
                {
                  '@context': 'https://schema.org',
                  '@type': 'BreadcrumbList',
                  itemListElement: [
                    {'@type': 'ListItem', position: 1, name: 'Início', item: '/'},
                    {'@type': 'ListItem', position: 2, name: 'Blog', item: '/blog'},
                    {
                      '@type': 'ListItem',
                      position: 3,
                      name: post.title,
                      item: `/blog/${post.slug}`,
                    },
                  ],
                },
                {
                  '@context': 'https://schema.org',
                  '@type': 'BlogPosting',
                  '@id': `/blog/${post.slug}#article`,
                  headline: post.title,
                  description: post.excerpt,
                  image: post.coverImage,
                  datePublished: post.publishedAt,
                  dateModified: post.updatedAt,
                  author: {
                    '@type': 'Organization',
                    '@id': '/#organization',
                    name: post.author,
                  },
                  publisher: {
                    '@type': 'Organization',
                    '@id': '/#organization',
                    name: 'Fábrica de Massa de Pastel Sabor dos Corações',
                  },
                  mainEntityOfPage: {
                    '@type': 'WebPage',
                    '@id': `/blog/${post.slug}#webpage`,
                    isPartOf: {'@id': '/#website'},
                  },
                },
              ],
              rootHtml: `<main><nav aria-label="Breadcrumb"><a href="/">Início</a> / <a href="/blog">Blog</a></nav><article><h1>${escapeHtmlText(post.title)}</h1><p>${escapeHtmlText(post.excerpt)}</p>${sectionsHtml}</article></main>`,
            });
            fs.writeFileSync(path.join(blogOutDir, `${post.slug}.html`), articleHtml, 'utf-8');
          }

          // 3. /pastelaria -> dist/pastelaria.html
          const pastelariaHtml = buildStaticRouteHtml(baseHtml, {
            title: 'Pastelaria Sabor dos Corações | Cardápio e Pedidos Online',
            description:
              'Conheça o cardápio da Pastelaria Sabor dos Corações, escolha seus sabores favoritos e faça seu pedido pelo WhatsApp.',
            robots: PASTELARIA_CONFIG.demoMode ? 'noindex, nofollow' : 'index, follow',
            canonicalPath: '/pastelaria',
            ogType: 'website',
            ogImage: '/images/pastelaria/pastel-hero.webp',
            themeColor: '#E21C21',
            appleTouchIcon: '/pastelaria/apple-touch-icon.png',
            manifestHref: '/pastelaria/manifest.webmanifest',
            keepHeroPosterPreload: false,
            structuredData: [
              {
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id': '/pastelaria#webpage',
                url: '/pastelaria',
                name: 'Pastelaria Sabor dos Corações | Cardápio e Pedidos Online',
                description:
                  'Conheça o cardápio da Pastelaria Sabor dos Corações, escolha seus sabores favoritos e faça seu pedido pelo WhatsApp.',
                inLanguage: 'pt-BR',
                isPartOf: {'@id': '/#website'},
                about: {'@id': '/pastelaria#restaurant'},
              },
              {
                '@context': 'https://schema.org',
                '@type': ['Restaurant', 'FoodEstablishment'],
                '@id': '/pastelaria#restaurant',
                name: PASTELARIA_CONFIG.storeName,
                url: '/pastelaria',
                image: '/images/pastelaria/pastel-hero.webp',
                servesCuisine: 'Pastelaria Brasileira',
              },
            ],
            rootHtml:
              '<main><h1>Pastelaria Sabor dos Corações</h1><p>Cardápio digital e pedidos online da Pastelaria Sabor dos Corações.</p><a href="/">Conheça nossa fábrica</a></main>',
          });
          fs.writeFileSync(path.join(distDir, 'pastelaria.html'), pastelariaHtml, 'utf-8');

          // 4. Real HTTP 404 page -> dist/404.html (served by Cloudflare not_found_handling: "404-page")
          const notFoundHtml = buildStaticRouteHtml(baseHtml, {
            title: 'Página não encontrada | Sabor dos Corações',
            description:
              'O endereço solicitado não foi encontrado no site da Fábrica de Massa de Pastel Sabor dos Corações.',
            robots: 'noindex, nofollow',
            keepHeroPosterPreload: false,
            rootHtml:
              '<main><h1>Página não encontrada</h1><p>O endereço solicitado não existe ou foi movido.</p><a href="/">Voltar para a página inicial</a> | <a href="/blog">Ir para o Blog</a></main>',
          });
          fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
