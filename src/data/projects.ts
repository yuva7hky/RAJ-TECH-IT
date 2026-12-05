import eyeluxImg from '../assets/eyelux_Opticals.png';
import sithiImg from '../assets/Sithi_menswear.png';
import jioImg from '../assets/Jio_Menswear.png';

export type ProjectBadgeType = 'Web App' | 'Client Demo' | 'Freelance Project';

export interface ProjectVisualPreview {
  badge: string;
  headline: string;
  subheadline: string;
  highlights: string[];
  footerLabel: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  projectType: ProjectBadgeType;
  badgeLabel?: string;
  ctaLabel?: string;
  category: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  liveUrl: string;
  subdomainBadge?: string;
  githubUrl?: string;
  gradient?: string;
  codeSnippet?: string;
  visualPreview?: ProjectVisualPreview;
  previewImage?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover-top';
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: '2gether',
    title: '2GETHER',
    subtitle: '2-Player Virtual Cinema & Private Movie Theatre Web App',
    projectType: 'Web App',
    ctaLabel: 'Launch Web App',
    category: 'Interactive Web App',
    subdomainBadge: '2gether.rajtechit.in',
    description:
      'Cozy virtual cinema built for two players — watch movies together in sync from plush velvet seats with real-time P2P voice chat, private room codes, and zero-install browser playback.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'WebRTC P2P', 'Subdomain App'],
    metrics: [
      { label: 'Sync Engine', value: 'WebRTC P2P' },
      { label: 'Setup', value: 'Zero-Install' },
      { label: 'SSL / Edge', value: 'Auto TLS' },
    ],
    liveUrl: 'https://2gether.rajtechit.in',
    gradient: 'from-rose-600/25 via-amber-500/15 to-slate-900/20',
    visualPreview: {
      badge: 'PRIVATE 2-PLAYER VIRTUAL CINEMA',
      headline: 'Two Hearts. One Theatre. One Movie.',
      subheadline:
        'Step inside a cozy private screening room with synchronized playback, plush velvet seating, and crystal-clear P2P voice chat.',
      highlights: ['Synchronized Screening', 'P2P Voice Chat', 'Private Room Codes'],
      footerLabel: 'Live Subdomain: 2gether.rajtechit.in',
    },
  },
  {
    id: 'mithu-homemade-cakes',
    title: 'Mithu Homemade Cakes',
    subtitle: 'Custom Homemade Bakery & Online Cake Ordering Website',
    projectType: 'Freelance Project',
    badgeLabel: 'CLIENT PROJECT',
    ctaLabel: 'Visit Website',
    category: 'E-Commerce & Local Brand',
    description:
      'Responsive bakery storefront designed for Mithu Homemade Cakes, showcasing custom birthday cakes, brownies, menu pricing, and instant WhatsApp order integration for local customers.',
    tags: ['React', 'Tailwind CSS', 'Responsive UI', 'WhatsApp Ordering', 'Vercel'],
    metrics: [
      { label: 'Mobile UX', value: 'First-Class' },
      { label: 'Ordering', value: 'WhatsApp' },
      { label: 'Hosting', value: 'Vercel Edge' },
    ],
    liveUrl: 'https://mithu-homemade-cakes.vercel.app/',
    gradient: 'from-rose-500/25 via-pink-400/20 to-amber-500/10',
    previewImage: '/images/mithu-cakes.png',
    imageAlt: 'Mithu Homemade Cakes - Custom Homemade Bakery & Online Cake Ordering Website',
    imageFit: 'cover-top',
  },
  {
    id: 'eyelux-optics',
    title: 'Eyelux Optics',
    subtitle: 'Official Optical Showroom & Eyewear Web Platform',
    projectType: 'Freelance Project',
    category: 'Optical Store Website',
    description:
      'Modern optical showroom and eyewear platform engineered for high-resolution optical frames display, instant eye-test appointment booking, and seamless mobile browsing.',
    tags: ['React', 'Tailwind CSS', 'Mobile First', 'Optical Retail', 'Vercel Edge'],
    metrics: [
      { label: 'Mobile Score', value: '98/100' },
      { label: 'Store Leads', value: '+74%' },
      { label: 'Load Time', value: '0.5s' },
    ],
    liveUrl: 'https://eyelux-optics.vercel.app/',
    gradient: 'from-blue-600/30 via-cyan-500/20 to-indigo-600/10',
    previewImage: eyeluxImg,
    imageAlt: 'Eyelux Optics - Official Optical Showroom Website Homepage',
  },
  {
    id: 'sithi-menswear',
    title: 'Sithi Menswear',
    subtitle: "Luxury Bespoke Men's Fashion & Heritage Tailoring",
    projectType: 'Freelance Project',
    category: "Men's Fashion E-Commerce",
    description:
      'Premium bespoke menswear e-commerce experience showcasing heritage master tailoring, rare Giza fabrics, express worldwide shipping, and bespoke tailoring consultation.',
    tags: ['React', 'Tailwind CSS', 'Luxury E-Commerce', 'Bespoke UI', 'Vercel Edge'],
    metrics: [
      { label: 'Engagement', value: '4.6x' },
      { label: 'Catalog Browsing', value: '88%' },
      { label: 'Edge Latency', value: '< 120ms' },
    ],
    liveUrl: 'https://sitthi-menswear.vercel.app/',
    gradient: 'from-emerald-600/30 via-teal-500/20 to-slate-900/10',
    previewImage: sithiImg,
    imageAlt: "Sithi Menswear - Luxury Bespoke Men's Fashion E-Commerce Homepage",
  },
  {
    id: 'jio-menswear',
    title: 'Jio Menswear',
    subtitle: "Haute Couture Men's Fashion & Retail Showroom",
    projectType: 'Freelance Project',
    category: "Men's Fashion Store",
    description:
      'Vibrant modern fashion retail web application highlighting showroom collections, contemporary casuals, and interactive product displays with ultra-fast edge delivery.',
    tags: ['React', 'Tailwind CSS', 'Retail Showcase', 'Vite', 'Vercel Edge'],
    metrics: [
      { label: 'Visual Clarity', value: 'Retina HD' },
      { label: 'Visitor Growth', value: '+65%' },
      { label: 'Bounce Rate', value: '-42%' },
    ],
    liveUrl: 'https://jio-menswear.vercel.app/',
    gradient: 'from-amber-500/30 via-yellow-400/20 to-slate-900/10',
    previewImage: jioImg,
    imageAlt: 'Jio Menswear - Haute Couture Fashion Store Homepage',
  },
  {
    id: 'speakflow',
    title: 'SpeakFlow',
    subtitle: 'AI-Powered English Learning & Speech Mastery Platform',
    projectType: 'Web App',
    category: 'EdTech',
    description:
      'Interactive English learning platform featuring story-based lessons, Watch & Repeat mode and real-time speaking practice with instant AI feedback.',
    tags: ['React', 'Web Speech API', 'Tailwind CSS', 'Node.js', 'Framer Motion'],
    metrics: [
      { label: 'Fluency Growth', value: '+85%' },
      { label: 'Active Learners', value: '12,000+' },
      { label: 'Latency', value: '< 150ms' },
    ],
    liveUrl: 'https://speakflowfinal-status.netlify.app/',
    gradient: 'from-blue-600/30 via-cyan-500/20 to-indigo-600/10',
    codeSnippet: `const session = await SpeakFlow.startLesson({
  mode: 'Watch & Repeat',
  storyId: 'story_fluency_v2',
  aiSpeechEngine: true
});
session.onVoiceInput((score) => renderRealtimeFeedback(score));`,
  },
  {
    id: 'luxara',
    title: 'Luxara',
    subtitle: 'High-Fashion E-Commerce & Luxury Shopping Experience',
    projectType: 'Client Demo',
    category: 'E-Commerce',
    description:
      'Premium fashion e-commerce platform demo with elegant shopping experience, fluid cart interactions, high-resolution visual catalogue, and fast checkout.',
    tags: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Stripe'],
    metrics: [
      { label: 'Conversion', value: '4.8%' },
      { label: 'Page Load', value: '0.6s' },
      { label: 'AOV Boost', value: '+32%' },
    ],
    liveUrl: 'https://madhava-ecommerce-website.netlify.app/',
    gradient: 'from-purple-600/30 via-pink-500/20 to-slate-900/10',
    codeSnippet: `const cart = new LuxaraCart({ currency: 'INR' });
cart.addItem({ id: 'lux_jacket_01', variant: 'Midnight Silk' });
await LuxaraCheckout.processFastPay({ oneClick: true });`,
  },
  {
    id: 'vs-tech',
    title: 'VS Tech',
    subtitle: 'Modern Engineering Showcase & Digital Portfolio',
    projectType: 'Client Demo',
    category: 'Portfolio',
    description:
      'Modern freelancer portfolio website demo showcasing responsive web development, fluid typography, dark mode glassmorphic aesthetics, and high-performance interactive sections.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Vite'],
    metrics: [
      { label: 'FPS Score', value: '60 FPS' },
      { label: 'Lighthouse', value: '99/100' },
      { label: 'Client Inquiries', value: '3.4x' },
    ],
    liveUrl: 'https://vs-tech-freelancer.vercel.app',
    gradient: 'from-cyan-600/30 via-emerald-500/20 to-blue-600/10',
    codeSnippet: `const portfolio = new VSTechPortfolio({
  theme: 'Cinematic Glass',
  responsive: true,
  animations: 'GSAP 60FPS'
});
portfolio.mount("#app-root");`,
  },
];
