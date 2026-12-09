# VISUAL-ASSETS-MANIFEST.md

Inventário atualizado de assets persistentes da aplicação **Fábrica de Massa de Pastel Sabor dos Corações**.

---

## 01. Identidade & Vídeos Cinematográficos

- `public/images/logo-sabor-dos-coracoes.webp` (`720 × 545 px`, WebP transparente, `79 KB`) — Logotipo oficial exibido no header (`TopNav`), menu mobile (`TopNav`) e rodapé (`Footer`).
- `public/favicon.png` (`64 × 64 px`, PNG transparente, `5.8 KB`) — Identidade visual do favicon e `apple-touch-icon`.
- `public/videos/hero-cinematic.mp4` (`1920 × 1088 px`, H.264, `8.04s`) — Vídeo fullscreen da 1ª dobra (`src/components/CinematicHero.tsx`).
- `public/images/hero-poster.webp` (`1920 × 1088 px`, `276 KB`) — Poster prioritário de LCP e fallback estático do Hero (`index.html` preload + `CinematicHero.tsx`).
- `public/videos/pastel-crocancia.mp4` (`1280 × 720 px`, H.264, `7.93s`) — Vídeo da transição cinematográfica (`src/components/CrocanciaTransitionSection.tsx`), carregado e reproduzido apenas na viewport.
- `public/images/pastel-crocancia-poster.webp` (`1280 × 720 px`, `64 KB`) — Poster e fallback estático da transição de crocância.
- `public/videos/massa-origem.mp4` (`1280 × 720 px`, H.264, `7.93s`) — Vídeo em largura total da seção de compra direta da fábrica (`src/components/MassaOrigemSection.tsx`), carregado e reproduzido apenas na viewport.
- `public/images/massa-origem.webp` (`1280 × 720 px`, `124 KB`) — Poster e fallback estático da seção `MassaOrigemSection` e capa editorial no Blog.

---

## 02. Entrevista Institucional Incorporada

- **YouTube ID:** `WNzprATC5FU`
- **URL Original:** `https://www.youtube.com/watch?v=WNzprATC5FU`
- **URL Embed (Privacidade Aprimorada):** `https://www.youtube-nocookie.com/embed/WNzprATC5FU`
- **Componente:** `InstitutionalStorySection` (`src/components/InstitutionalStorySection.tsx`) — Thumbnail oficial carregada com `lazy`, botão de reprodução personalizado e carregamento do `<iframe>` exclusivamente após interação do usuário.

---

## 03. Carrossel Vertical de 3 Colunas (`public/images/catalogo/`)

Imagens em `WebP` gerenciadas por `TRIPLE_CAROUSEL_COLUMNS` (`src/data/products.ts`) e renderizadas com `width`/`height` explícitos em `VerticalTripleCarousel.tsx`:

- **Coluna 1 (ascendente):**
  - `massa-pastel-fatiada-tradicional-2kg.webp` (`498 × 498 px`, `68 KB`) — Ilustração publicitária da Massa Fatiada Tradicional 2 kg.
  - `massa-crua-folhas.webp` (`960 × 1200 px`, `168 KB`) — Ilustração gastronômica de folhas de massa fresca.
- **Coluna 2 (descendente):**
  - `pao-de-queijo-pacote.webp` (`538 × 443 px`, `52 KB`) — Ilustração publicitária de pão de queijo congelado comercializado em pacote.
  - `embalagens-massa-pastel-prateleira.webp` (`492 × 498 px`, `77 KB`) — Ilustração comercial de embalagens de massa de pastel 2 kg em prateleira.
- **Coluna 3 (ascendente):**
  - `entrega-comercial-massa-pastel.webp` (`525 × 900 px`, `80 KB`) — Ilustração publicitária de entrega comercial de massa de pastel e pão de queijo.
  - `pasteis-gastronomicos.webp` (`532 × 443 px`, `62 KB`) — Ilustração gastronômica de pastéis dourados e crocantes.

---

## 04. Mapa Incorporado (Opcional)

- **Componente:** `LocalAuthoritySection` (`src/components/LocalAuthoritySection.tsx`)
- **Configuração:** `googleMapsEmbedUrl` em `src/data/b2bCatalog.ts` (`OFFICIAL_CHANNELS`). Enquanto nulo, direciona ao perfil verificado no Google (`https://share.google/6ellMF25wze2DX5i4`).
