import eyeluxImg from '../assets/eyelux_Opticals.png';
import sithiImg from '../assets/Sithi_menswear.png';
import jioImg from '../assets/Jio_Menswear.png';

export type ProjectBadgeType = 'Web App' | 'Client Demo' | 'Freelance Project';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  projectType: ProjectBadgeType;
  category: string;
  description: string;
  tags: string[];
  metrics: { label: string; value: string }[];
  liveUrl: string;
  subdomainBadge?: string;
  githubUrl?: string;
  gradient?: string;
  codeSnippet?: string;
  previewImage?: string;
  imageAlt?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'couplesgame',
    title: 'CouplesGame',
    subtitle: 'Interactive Couple Quiz, Truth & Dare & Bond Builder Web App',
    projectType: 'Web App',
    category: 'Interactive Web App',
    subdomainBadge: 'couplesgame.rajtechit.in',
    description:
      'Fast, mobile-first interactive web app built for couples to play curated conversation rounds, memory challenges, and real-time card prompts — engineered for viral Instagram Reels traffic and instant mobile browser play without app installs.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Mobile First', 'Subdomain App'],
    metrics: [
      { label: 'Load Speed', value: '0.4s' },
      { label: 'Mobile UX', value: '100%' },
      { label: 'Host', value: 'Vercel Edge' },
    ],
    liveUrl: 'https://couplesgame.rajtechit.in',
    gradient: 'from-rose-500/20 via-pink-500/15 to-blue-500/10',
    codeSnippet: `const session = createCoupleRoom({
  deck: 'Deep Connection & Fun Prompts',
  players: 2,
  instantPlay: true,
  host: 'couplesgame.rajtechit.in'
});
session.startRound();`,
  },
  {
    id: '2gether',
    title: '2gether',
    subtitle: 'Shared Relationship Space & Interactive Mini Tools Hub',
    projectType: 'Web App',
    category: 'Digital Product',
    subdomainBadge: '2gether.rajtechit.in',
    description:
      'Clean, lightweight web application deployed on a dedicated rajtechit.in subdomain, offering shared checklists, countdown timers, and interactive relationship widgets designed for zero-friction mobile sharing.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Subdomain App'],
    metrics: [
      { label: 'Core Vitals', value: '99/100' },
      { label: 'Bundle Size', value: 'Lightweight' },
      { label: 'SSL / Edge', value: 'Auto TLS' },
    ],
    liveUrl: 'https://2gether.rajtechit.in',
    gradient: 'from-blue-600/25 via-cyan-500/15 to-indigo-600/10',
    codeSnippet: `const workspace = initSharedSpace({
  subdomain: '2gether.rajtechit.in',
  modules: ['Milestones', 'DatePlanner', 'MoodCheck'],
  syncMode: 'Instant Local + Cloud'
});`,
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
