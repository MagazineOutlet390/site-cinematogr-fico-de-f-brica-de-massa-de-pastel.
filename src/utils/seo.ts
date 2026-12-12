import { useEffect } from 'react';
import { siteUrl } from './siteOrigin';

export interface SeoConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  ogImage?: string;
  ogType?: 'website' | 'article';
  robotsContent?: string;
  pastelariaPwa?: boolean;
  structuredData?: Record<string, unknown>[];
}

function upsertMeta(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeHeadNode(selector: string) {
  const el = document.head.querySelector(selector);
  if (el) el.remove();
}

/**
 * Updates per-route document title, meta description, robots, canonical link,
 * OpenGraph, scoped Pastelaria PWA manifest tags, and route-specific Schema.org JSON-LD.
 */
export function useRouteSeo({
  title,
  description,
  canonicalPath,
  ogImage = '/images/hero-poster.webp',
  ogType = 'website',
  robotsContent = 'index, follow',
  pastelariaPwa = false,
  structuredData = [],
}: SeoConfig): void {
  useEffect(() => {
    document.title = title;

    if (canonicalPath) {
      const canonicalUrl = siteUrl(canonicalPath);
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    } else {
      removeHeadNode('link[rel="canonical"]');
      removeHeadNode('meta[property="og:url"]');
    }

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="robots"]', 'name', 'robots', robotsContent);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      description
    );
    const image = siteUrl(ogImage);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);
    if (ogImage === '/images/hero-poster.webp') {
      upsertMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1920');
      upsertMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '1088');
      upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', 'Imagem gastronômica da Sabor dos Corações');
    } else {
      removeHeadNode('meta[property="og:image:width"]');
      removeHeadNode('meta[property="og:image:height"]');
      removeHeadNode('meta[property="og:image:alt"]');
    }
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      description
    );

    // Scoped PWA head configuration: active only on /pastelaria
    if (pastelariaPwa) {
      let manifest = document.head.querySelector<HTMLLinkElement>(
        'link[rel="manifest"]'
      );
      if (!manifest) {
        manifest = document.createElement('link');
        manifest.setAttribute('rel', 'manifest');
        document.head.appendChild(manifest);
      }
      manifest.setAttribute('href', '/pastelaria/manifest.webmanifest');

      const appleIcon = document.head.querySelector<HTMLLinkElement>(
        'link[rel="apple-touch-icon"]'
      );
      if (appleIcon) {
        appleIcon.setAttribute('href', '/pastelaria/apple-touch-icon.png');
      }

      upsertMeta('meta[name="theme-color"]', 'name', 'theme-color', '#E21C21');
      upsertMeta(
        'meta[name="mobile-web-app-capable"]',
        'name',
        'mobile-web-app-capable',
        'yes'
      );
      upsertMeta(
        'meta[name="apple-mobile-web-app-capable"]',
        'name',
        'apple-mobile-web-app-capable',
        'yes'
      );
      upsertMeta(
        'meta[name="apple-mobile-web-app-title"]',
        'name',
        'apple-mobile-web-app-title',
        'Sabor Delivery'
      );
    } else {
      removeHeadNode('link[rel="manifest"]');
      const appleIcon = document.head.querySelector<HTMLLinkElement>(
        'link[rel="apple-touch-icon"]'
      );
      if (appleIcon) {
        appleIcon.setAttribute('href', '/favicon.png');
      }
      upsertMeta('meta[name="theme-color"]', 'name', 'theme-color', '#090807');
      removeHeadNode('meta[name="apple-mobile-web-app-title"]');
    }

    // Replace dynamic route JSON-LD script block
    const existingScript = document.getElementById('route-jsonld');
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData.length > 0) {
      const script = document.createElement('script');
      script.id = 'route-jsonld';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(
        structuredData.length === 1 ? structuredData[0] : structuredData
      );
      document.head.appendChild(script);
    }
  }, [
    title,
    description,
    canonicalPath,
    ogImage,
    ogType,
    robotsContent,
    pastelariaPwa,
    structuredData,
  ]);
}
