/**
 * Centralized Site Configuration for RajTechIT
 *
 * Update `SITE_URL` here (or set VITE_SITE_URL in your environment) when switching
 * between staging (https://raj-tech-it.vercel.app) and production (https://rajtechit.in).
 */
const ENV_SITE_URL =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_SITE_URL === 'string' &&
  import.meta.env.VITE_SITE_URL.trim() !== ''
    ? import.meta.env.VITE_SITE_URL.trim().replace(/\/+$/, '')
    : '';

export const SITE_CONFIG = {
  // Toggle easily between production custom domain and Vercel staging URL:
  // SITE_URL: 'https://raj-tech-it.vercel.app',
  SITE_URL: ENV_SITE_URL || 'https://rajtechit.in',
  STAGING_URL: 'https://raj-tech-it.vercel.app',

  SITE_NAME: 'RajTechIT',
  SITE_LEGAL_NAME: 'Raj Tech IT',
  TAGLINE: 'Transforming Ideas Into Digital Reality',
  DEFAULT_TITLE: 'RajTechIT — Freelance Web Development, Digital Products & Tech Guides',
  DEFAULT_DESCRIPTION:
    'RajTechIT builds custom freelance websites, interactive web apps, client demos, and step-by-step tech guides on domains, Vercel deployment, SEO, and AdSense.',

  FOUNDER_NAME: 'YUVARAJ.M',
  FOUNDER_DISPLAY_NAME: 'Yuvaraj M',
  FOUNDER_ROLE: 'Founder & Chief Architect',
  LOCATION: 'India',

  CONTACT_EMAIL: 'rajtechit.01@gmail.com',
  CONTACT_PHONE: '+91 9442812481',
  CONTACT_PHONE_RAW: '9442812481',
  WHATSAPP_URL: 'https://wa.me/919442812481',
  RESPONSE_SLA: '12–24 hours',

  SOCIAL: {
    instagramHandle: '@rajtechit',
    instagramUrl: 'https://instagram.com/rajtechit',
    twitterHandle: '@rajtechit',
  },

  BRAND_ASSETS: {
    faviconSvg: '/favicon.svg',
    favicon48: '/favicon-48x48.png',
    favicon192: '/favicon-192x192.png',
    appleTouchIcon: '/apple-touch-icon.png',
    ogImage: '/og-image.png',
  },

  SUBDOMAIN_APPS: [
    'couplesgame.rajtechit.in',
    '2gether.rajtechit.in',
  ],

  ADSENSE: {
    // Add your Google AdSense Publisher ID here once approved (e.g. 'ca-pub-xxxxxxxxxxxxxxxx')
    publisherId: '',
  },
} as const;

export function buildAbsoluteUrl(path: string): string {
  const cleanBase = SITE_CONFIG.SITE_URL.replace(/\/+$/, '');
  if (!path || path === '/') return `${cleanBase}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${normalized}`;
}
