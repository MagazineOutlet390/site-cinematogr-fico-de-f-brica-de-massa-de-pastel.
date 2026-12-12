import { BLOG_POSTS } from '../data/blogPosts';

const id: string = 'G-NQHP64EGD5';
const key = 'sabor:analytics:v1';
const origin = 'https://xn--massasabordoscoraes-myb80a.com.br';
const paths = new Set(['/', '/blog', ...BLOG_POSTS.map(p => '/blog/' + p.slug)]);
export const configured = /^G-[A-Z0-9]+$/.test(id) && location.origin === origin;
export function readChoice() {
  try { return localStorage.getItem(key); } catch { return null; }
}
let active = false;
let last = '';
const denied = {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'};
function context() {
  const path = location.pathname;
  return {page_location:origin + path, page_referrer:'', page_type:path === '/' ? 'home' : path === '/blog' ? 'blog' : 'article'};
}
export function measure(name: string, fields: Record<string,string> = {}) {
  if (active && paths.has(location.pathname)) {
    window.gtag?.('event',name,{...context(),...fields,send_to:id});
  }
}
export function routeChanged() {
  const path = location.pathname;
  if (!configured || !paths.has(path)) { last = ''; return; }
  if (!active && readChoice() === 'yes') activate();
  if (!active || last === path) return;
  last = path;
  window.gtag?.('set', {page_location:context().page_location});
  measure('page_view');
}
function activate() {
  if (active || !configured || !paths.has(location.pathname)) return;
  active = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer!.push(arguments as unknown as Record<string,unknown>); };
  window.gtag('consent','default',{...denied,analytics_storage:'denied'});
  window.gtag('consent','update',{...denied,analytics_storage:'granted'});
  window.gtag('set',{send_page_view:false,allow_google_signals:false,allow_ad_personalization_signals:false,allow_enhanced_conversions:false,page_referrer:'',page_location:context().page_location});
  window.gtag('js',new Date());
  window.gtag('config',id,{...context(),send_page_view:false,allow_google_signals:false,
    allow_ad_personalization_signals:false,cookie_domain:location.hostname});
  const tag = document.createElement('script');
  tag.async = true;
  tag.referrerPolicy = 'no-referrer';
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
  document.head.append(tag);
}
export function choose(grant:boolean) {
  try { localStorage.setItem(key,grant ? 'yes':'no'); } catch { /* session only */ }
  if (grant) { activate(); routeChanged(); return; }
  if (active) {
    active = false;
    Reflect.set(window,'ga-disable-' + id,true);
    window.gtag?.('consent','update',{...denied,analytics_storage:'denied'});
  }
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0];
    if (name === '_ga' || name === '_ga_' + id.slice(2)) {
      for (const suffix of ['', ';Domain=' + location.hostname])
        document.cookie = name + '=;Max-Age=0;Path=/' + suffix;
    }
  }
  if (last || window.gtag) location.reload();
}
