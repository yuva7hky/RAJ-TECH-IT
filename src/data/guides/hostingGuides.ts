import type { GuideArticle } from './types';

export const HOSTING_GUIDES: GuideArticle[] = [
  {
    id: 'guide-2',
    order: 2,
    slug: 'how-to-connect-custom-domain-to-vercel-dns-ssl',
    title: 'How to Connect a Custom Domain to Vercel (A Record, CNAME, and SSL Setup)',
    metaTitle: 'Connect Custom Domain to Vercel (A Record, CNAME & SSL) | RajTechIT',
    metaDescription:
      'Step-by-step guide to connecting your custom .in or .com domain to Vercel with root A records, www CNAME redirects, DNS propagation checks, and free SSL.',
    category: 'Hosting & Deployment',
    excerpt:
      'Walk through adding root and www domains in Vercel, setting A and CNAME records in BigRock or GoDaddy, verifying DNS propagation, and enabling free HTTPS.',
    readingTime: '7 min read',
    publishedAt: '2026-11-14',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Add both the apex domain (rajtechit.in) and www.rajtechit.in inside Vercel Project Settings > Domains.',
      'Point the apex @ A record to 76.76.21.21 (or the exact IP shown in your Vercel dashboard).',
      'Point www via CNAME to cname.vercel-dns.com and pick one canonical redirect target.',
      'Vercel provisions and renews Let’s Encrypt SSL certificates automatically once DNS matches.',
    ],
    sections: [
      {
        id: 'preparing-vercel-domain',
        heading: 'Step 1: Add Your Domain Inside the Vercel Dashboard',
        paragraphs: [
          'Once your React, Vite, or Next.js project is live on a staging `.vercel.app` URL, open your Vercel dashboard, select your project, and navigate to **Settings → Domains**. Type your root domain (for example, `rajtechit.in`) and click **Add**.',
          'Vercel immediately recommends adding `www.rajtechit.in` as well and redirecting one to the other. Always accept that recommendation. Whether a visitor types `rajtechit.in` or `www.rajtechit.in` from a mobile browser, both addresses should resolve cleanly and redirect to a single canonical URL so Google Search never splits ranking authority across two hostnames.',
        ],
      },
      {
        id: 'configuring-a-and-cname',
        heading: 'Step 2: Configure A and CNAME Records at Your Registrar',
        paragraphs: [
          'After adding the domains in Vercel, Vercel displays a list of exact DNS records to copy. Log in to your domain registrar (such as GoDaddy, BigRock, Namecheap, Hostinger, or Cloudflare) and open the **DNS Management** or **Manage DNS** screen.',
          'First, inspect existing records and delete any default registrar parking `A` records for `@` or conflicting `CNAME` records for `www`. Next, add the two records shown below (checking your own Vercel screen in case Vercel assigns a project-specific IP or CNAME value for newer projects).',
        ],
        codeBlock: {
          title: 'Standard Vercel DNS Records (Apex + WWW)',
          language: 'text',
          code: `Type   | Name / Host | Value / Points To       | TTL
-------+-------------+-------------------------+-----------
A      | @           | 76.76.21.21             | Automatic / 600
CNAME  | www         | cname.vercel-dns.com    | Automatic / 600`,
        },
        tip: 'Note: Recent Vercel accounts sometimes show a dedicated project-specific IP (e.g., 216.198.79.1) or subdomain CNAME target in the Domains UI. Always copy the exact target displayed inside your own Vercel project panel.',
      },
      {
        id: 'apex-vs-www-redirect',
        heading: 'Step 3: Choose Your Canonical Redirect Direction',
        paragraphs: [
          'Inside Vercel’s Domains panel, click **Edit** next to `www.rajtechit.in` and set it to **Redirect to rajtechit.in (308 Permanent Redirect)**—or do the reverse if you prefer `www` as your primary brand URL. Most modern indie tech brands and web apps prefer the shorter root domain (`https://rajtechit.in`) because it looks cleaner on Instagram Reels captions and business cards.',
          'Make sure your `SITE_URL`, `<link rel="canonical">`, `sitemap.xml`, and Google Search Console preferred URL match whichever canonical form you select in Vercel.',
        ],
      },
      {
        id: 'dns-propagation-and-ssl',
        heading: 'Step 4: Wait for Propagation and Verify Automatic SSL',
        paragraphs: [
          'Save your DNS changes and return to Vercel. Click **Refresh** inside Settings → Domains. Most modern registrars update within 2 to 15 minutes, though global ISP caches can occasionally take up to a few hours.',
          'Once Vercel confirms "Valid Configuration", it automatically requests and installs a free TLS/SSL certificate from Let’s Encrypt. During the first 60 seconds, you may briefly see a "Generating SSL Certificate" badge. After that clears, test `https://yourdomain.in`, `http://yourdomain.in`, and `https://www.yourdomain.in` in an incognito browser tab to confirm every variant loads over secure HTTPS with zero certificate warnings.',
        ],
      },
      {
        id: 'spa-routing-vercel-json',
        heading: 'Step 5: Add SPA Rewrites for Vite / React Router Apps',
        paragraphs: [
          'If your site is a Single-Page Application built with React and Vite, connecting the domain is only half the launch setup. Without a rewrite rule, visiting `https://rajtechit.in/guides` directly or refreshing an article page returns a Vercel `404` error because there is no physical `/guides/index.html` file on disk.',
          'Add a `vercel.json` file in your project root that rewrites page routes to `/index.html` while keeping static assets like `/sitemap.xml`, `/robots.txt`, and `/favicon.svg` directly accessible.',
        ],
        codeBlock: {
          title: 'vercel.json (SPA Rewrite Preserving Sitemap & Static Files)',
          language: 'json',
          code: `{
  "rewrites": [
    {
      "source": "/((?!assets/|sitemap\\\\.xml|robots\\\\.txt|favicon.*|og-image.*).*)",
      "destination": "/index.html"
    }
  ]
}`,
        },
      },
    ],
  },
  {
    id: 'guide-4',
    order: 4,
    slug: 'why-subdomains-are-great-for-side-projects-mini-apps',
    title: 'Why Subdomains Are Great for Side Projects and Mini Web Apps',
    metaTitle: 'Why Subdomains Are Great for Mini Web Apps & Demos | RajTechIT',
    metaDescription:
      'Discover how to host unlimited side projects, interactive games, and client demos under one purchased domain for free using CNAME records on Vercel.',
    category: 'Hosting & Deployment',
    excerpt:
      'Learn how to launch multiple independent web apps (like app1.yourdomain.in) under one custom domain for free using clean CNAME routing.',
    readingTime: '6 min read',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'One root domain lets you launch dozens of branded mini apps without buying new domains.',
      'Each subdomain can live in its own GitHub repository and deploy independently on Vercel.',
      'Subdomains look dramatically more trustworthy on Instagram Reels than random .vercel.app URLs.',
      'Your main root domain acts as the central authority hub that captures Google brand searches.',
    ],
    sections: [
      {
        id: 'problem-with-buying-many-domains',
        heading: 'Stop Buying a New Domain for Every Weekend Idea',
        paragraphs: [
          'When you build mini web apps, interactive calculators, games, or client demos—especially to promote via short-form video on Instagram Reels or YouTube Shorts—it is tempting to purchase a brand-new `.com` or `.in` domain for every single idea. Buying ten domains quickly adds ₹8,000 to ₹15,000 every year in renewals before you even validate which app takes off.',
          'Subdomains solve this cleanly. Once you own one strong root domain such as `rajtechit.in`, you own every prefix in front of it (`couplesgame.rajtechit.in`, `2gether.rajtechit.in`, `demo.rajtechit.in`) at **zero additional registrar cost**.',
        ],
      },
      {
        id: 'how-subdomain-architecture-works',
        heading: 'How Multi-Repo Subdomain Architecture Works on Vercel',
        paragraphs: [
          'One of the biggest misconceptions beginners have is thinking every subdomain must live inside the same giant codebase. In reality, DNS lets you route each subdomain to a completely separate GitHub repository and a separate Vercel project.',
          'Your main portfolio and Guides hub sit on `rajtechit.in` (Repository A). Meanwhile, an interactive couples game sits in Repository B and deploys to `couplesgame.rajtechit.in`. A second relationship utility tool sits in Repository C and deploys to `2gether.rajtechit.in`. You can update, break, redesign, or migrate one mini app without ever touching or redeploying your main website.',
        ],
        codeBlock: {
          title: 'Example DNS Mapping for Multi-App Subdomain Funnel',
          language: 'text',
          code: `Subdomain / Host          | Record | Target                 | Purpose
--------------------------+--------+------------------------+-----------------------------
@ (rajtechit.in)          | A      | 76.76.21.21            | Main portfolio, Guides & Hub
couplesgame.rajtechit.in  | CNAME  | cname.vercel-dns.com   | Interactive Couples Game App
2gether.rajtechit.in      | CNAME  | cname.vercel-dns.com   | Shared Relationship Utility
client-demo.rajtechit.in  | CNAME  | cname.vercel-dns.com   | Client Preview Environment`,
        },
      },
      {
        id: 'brand-funnel-effect',
        heading: 'The Instagram Reels to Google Search Brand Funnel',
        paragraphs: [
          'Using branded subdomains creates a compounding brand-recognition loop. When a viewer discovers your tool in an Instagram Reel and sees `couplesgame.rajtechit.in` on screen, they immediately associate the fun experience with the name **RajTechIT**.',
          'Days later, when they want to find that app again—or when a local business owner remembers the brand and searches `"rajtechit"` on Google—they land on your main `rajtechit.in` hub. From there, they can browse all your apps, read your technical guides, check your transparent INR pricing, and message you for custom freelance work.',
        ],
        tip: 'Keep a visible "Built by RajTechIT" link in the footer of every subdomain app pointing back to https://rajtechit.in so users can always jump to your main hub.',
      },
      {
        id: 'step-by-step-subdomain-setup',
        heading: 'Adding a Subdomain in Under Three Minutes',
        paragraphs: [
          'To attach a new app to a subdomain, deploy the app as its own project on Vercel first. Next, open that project’s **Settings → Domains** tab and enter `appname.yourdomain.in`.',
          'Finally, open your DNS provider for `yourdomain.in` and add a single `CNAME` record where Host is `appname` and Target is `cname.vercel-dns.com` (or the Vercel-provided target). Within minutes, Vercel issues a dedicated SSL certificate for that subdomain automatically.',
        ],
      },
      {
        id: 'seo-and-adsense-separation',
        heading: 'Why Subdomains Keep Main-Site SEO & AdSense Clean',
        paragraphs: [
          'Subdomains also protect your main site’s editorial quality. Interactive mini games often contain very little long-form text—if you hosted ten thin game pages inside folders on your main site, automated reviewers could flag your primary domain for low editorial text density.',
          'By keeping lightweight interactive tools on dedicated subdomains while concentrating rich, helpful tutorials, case studies, and legal pages on your primary `rajtechit.in` domain, your root site stays clean, structured, and strongly positioned for both Google Search rankings and AdSense approval.',
        ],
      },
      {
        id: 'managing-multiple-subdomains-cleanly',
        heading: 'Best Practices When Scaling to Five or Ten Subdomains',
        paragraphs: [
          'As your digital product library grows, treat your DNS dashboard like an organized directory. Keep a short naming convention—lowercase, single-word or easy-to-spell names (`couplesgame`, `2gether`, `invoice`) without hyphens—so users watching a quick video can type the URL accurately without autocorrect mistakes.',
          'Finally, link every subdomain app back to a single Showcase page on your root domain (`rajtechit.in/projects`). That way, even if a visitor forgets a specific subdomain name a week later, searching your main brand brings up the complete directory of all your apps in one click.',
        ],
      },
    ],
  },
  {
    id: 'guide-5',
    order: 5,
    slug: 'how-to-deploy-frontend-web-app-on-vercel-free',
    title: 'How to Deploy a Frontend Web App on Vercel for Free Step-by-Step',
    metaTitle: 'Deploy Frontend Web App on Vercel for Free (Step-by-Step) | RajTechIT',
    metaDescription:
      'Complete walkthrough for deploying a React, Vite, or Next.js frontend web app on Vercel Hobby for free: GitHub setup, build settings, env vars, and CI/CD.',
    category: 'Hosting & Deployment',
    excerpt:
      'Go from a local GitHub repository to a live global edge URL on Vercel for free—covering build commands, environment variables, and preview deploys.',
    readingTime: '7 min read',
    publishedAt: '2026-11-20',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Always test `npm run build` locally before pushing so TypeScript or Vite errors never stall deploys.',
      'Connect GitHub to Vercel for automatic production builds on every push to `main`.',
      'Never commit secret API keys; store them in Vercel Project Settings > Environment Variables.',
      'Use automatic Pull Request Preview URLs to show clients live progress safely.',
    ],
    sections: [
      {
        id: 'why-vercel-for-frontends',
        heading: 'Why Vercel Works So Well for React, Vite, and Portfolio Sites',
        paragraphs: [
          'For freelance developers, students, and indie builders, Vercel’s free Hobby tier removes traditional server management headaches. Instead of configuring Nginx, renewing SSL certificates manually, or paying monthly VPS bills before you have revenue, Vercel compiles your frontend project and serves static assets across a global Edge CDN with HTTPS included.',
          'Every time you push a commit to GitHub, Vercel builds your app automatically, checks for errors, and swaps traffic cleanly with zero downtime.',
        ],
      },
      {
        id: 'prepare-github-repo',
        heading: 'Step 1: Verify Local Build and Push to GitHub',
        paragraphs: [
          'Before connecting Vercel, confirm your project builds cleanly on your own computer. Open your terminal in the project root and run your build script. Catching a missing import or strict TypeScript error locally takes five seconds compared to waiting in a remote build queue.',
          'Check that `node_modules` and `dist` are listed inside `.gitignore`, then initialize Git (if you have not already) and push your code to a clean GitHub repository.',
        ],
        codeBlock: {
          title: 'Pre-Deploy Local Check & GitHub Push',
          language: 'bash',
          code: `# 1. Verify TypeScript + Vite production bundle succeeds locally
npm run build

# 2. Initialize and push to GitHub
git add .
git commit -m "Prepare production build"
git push origin main`,
        },
      },
      {
        id: 'import-and-configure-vercel',
        heading: 'Step 2: Import Repository and Verify Build Settings',
        paragraphs: [
          'Sign in to Vercel using your GitHub account, click **Add New → Project**, and select your repository. Vercel inspects `package.json` and auto-detects popular frameworks such as Vite, Next.js, or Astro.',
          'Confirm these four settings before clicking **Deploy**:',
        ],
        bullets: [
          '**Framework Preset:** Vite (or Next.js / Create React App depending on your project).',
          '**Build Command:** `npm run build` (for Vite, this outputs static files into `dist`).',
          '**Output Directory:** `dist` (for Vite) or `.next` (for Next.js).',
          '**Root Directory:** Leave as `./` unless your frontend lives inside a subfolder like `frontend/`.',
        ],
      },
      {
        id: 'environment-variables',
        heading: 'Step 3: Configure Environment Variables Safely',
        paragraphs: [
          'If your app uses EmailJS IDs, public site URLs (`VITE_SITE_URL`), or third-party API keys, expand the **Environment Variables** section before deploying. In Vite apps, variables exposed to browser code must begin with the `VITE_` prefix (for example `VITE_SITE_URL=https://rajtechit.in`).',
          'Never store private database credentials or admin secrets inside `VITE_` variables, because Vite embeds `VITE_*` values directly into client-side JavaScript bundles visible to anyone inspecting browser DevTools.',
        ],
        tip: 'After adding or editing an environment variable in Vercel Settings, trigger a manual Redeploy so the next build picks up the updated value.',
      },
      {
        id: 'preview-deployments-and-workflow',
        heading: 'Step 4: Use Preview Deployments for Safe Client Reviews',
        paragraphs: [
          'Once your initial production deployment finishes, Vercel gives you a live URL and connects Git webhooks automatically. From this point onward, any push to a feature branch or Pull Request creates an isolated **Preview URL** without touching your live `rajtechit.in` site.',
          'For freelance projects, sharing Preview URLs on WhatsApp lets clients test responsive mobile layouts and approve copy changes before you merge to `main` and promote the update to production.',
        ],
      },
      {
        id: 'post-deploy-routing-and-caching',
        heading: 'Step 5: Verify Production Routing, Caching, and Rollbacks',
        paragraphs: [
          'Before celebrating a successful deploy, test at least two deep routes directly in an incognito window and refresh the browser (`Ctrl+R` or `Cmd+R`). Single-Page Applications built with Vite require a `vercel.json` rewrite rule so sub-routes such as `/guides` or `/privacy-policy` serve `index.html` instead of a 404 screen, while still letting `/sitemap.xml` and `/robots.txt` load directly.',
          'Another huge safety net inside Vercel is **Instant Rollbacks**. If you accidentally push a broken CSS update or typo to production, open the **Deployments** tab, click the three dots on your previous healthy build, and choose **Promote to Production**—your site reverts globally in under two seconds without needing a `git revert` wait.',
        ],
      },
      {
        id: 'vercel-free-tier-limits',
        heading: 'Understanding Vercel Hobby Plan Limits for Side Projects',
        paragraphs: [
          'Vercel’s Hobby plan is designed specifically for personal portfolios, open-source documentation, and non-commercial side projects, offering generous edge bandwidth, automatic SSL certificates, and continuous Git deployments for free.',
          'Keep your image and video assets compressed before committing them to Git—serving optimized PNG/WebP images and short compressed MP4 clips keeps your page loads fast on Indian 4G connections and ensures you stay comfortably inside monthly bandwidth quotas even if an Instagram Reel sends thousands of visitors in a single weekend.',
        ],
      },
    ],
  },
];
