export const SITE_ORIGIN = 'https://xn--massasabordoscoraes-myb80a.com.br';

export function siteUrl(path: string): string {
  return new URL(path, SITE_ORIGIN).href;
}
