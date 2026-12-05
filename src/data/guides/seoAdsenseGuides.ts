import type { GuideArticle } from './types';

export const SEO_ADSENSE_GUIDES: GuideArticle[] = [
  {
    id: 'guide-6',
    order: 6,
    slug: 'getting-website-indexed-on-google-search-console',
    title: 'Getting Your Website Indexed on Google Using Google Search Console',
    metaTitle: 'Index Your Site on Google Search Console Step-by-Step | RajTechIT',
    metaDescription:
      'Learn how to verify your domain via DNS TXT in Google Search Console, submit sitemap.xml, use URL Inspection, and rank #1 for your brand name.',
    category: 'SEO & AdSense',
    excerpt:
      'Verify domain ownership via DNS TXT, submit your XML sitemap, inspect key URLs, and monitor indexing health so Google displays your brand at #1.',
    readingTime: '7 min read',
    publishedAt: '2026-11-22',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Choose the Domain property option in Search Console so HTTP/HTTPS and www/non-www data combine cleanly.',
      'Add the Google DNS TXT verification string at your active Nameserver provider.',
      'Submit /sitemap.xml immediately after verification so Google discovers all guides and legal pages.',
      'Use URL Inspection sparingly on your homepage and new guides to accelerate first crawling.',
    ],
    sections: [
      {
        id: 'why-search-console-first',
        heading: 'Why Buying a Domain Alone Does Not Put You on Google',
        paragraphs: [
          'Many beginners launch a site on Vercel, type their brand name into Google five minutes later, and panic when nothing appears. Search engines do not automatically know a brand-new domain exists until a crawler follows an external link or you register the site directly inside **Google Search Console (GSC)**.',
          'Google Search Console is completely free and gives you direct visibility into which pages Google has indexed, which search queries bring clicks, mobile usability issues, and sitemap errors.',
        ],
      },
      {
        id: 'domain-vs-url-prefix',
        heading: 'Step 1: Add a Domain Property via DNS TXT Verification',
        paragraphs: [
          'Open Google Search Console and click **Add Property**. You will see two cards: **Domain** on the left and **URL Prefix** on the right. Choose the **Domain** option and enter your root domain without `https://` (for example, `rajtechit.in`).',
          'Google generates a verification string starting with `google-site-verification=`. Copy that entire line, open your active DNS provider dashboard, and create a new `TXT` record with Host/Name `@` and the copied string as the Value. Wait two to five minutes and click **Verify** inside Search Console.',
        ],
        codeBlock: {
          title: 'Google Search Console DNS TXT Record Example',
          language: 'text',
          code: `Type | Host / Name | Value
-----+-------------+---------------------------------------------------------
TXT  | @           | google-site-verification=YOUR_UNIQUE_VERIFICATION_TOKEN`,
        },
        tip: 'Leave the TXT verification record in your DNS table permanently—Google re-checks verification periodically.',
      },
      {
        id: 'submit-sitemap-and-robots',
        heading: 'Step 2: Verify robots.txt and Submit sitemap.xml',
        paragraphs: [
          'Before submitting your sitemap, open `https://yourdomain.in/robots.txt` and `https://yourdomain.in/sitemap.xml` directly in Chrome to confirm both return valid text/XML—not your React app’s HTML shell. If a SPA rewrite intercepts `/sitemap.xml`, Google Search Console will report "Sitemap could not be read".',
          'Once confirmed, go to **Indexing → Sitemaps** in Search Console, type `sitemap.xml` into the input box, and click **Submit**. Your sitemap should list your homepage, core agency pages, legal pages (`/privacy-policy`, `/terms`), `/guides`, and every individual `/guides/[slug]` article.',
        ],
      },
      {
        id: 'url-inspection-and-indexing',
        heading: 'Step 3: Request Indexing for Core Pages',
        paragraphs: [
          'To give Googlebot an immediate nudge on launch day, paste `https://rajtechit.in/` into the top **Inspect any URL** search bar in Search Console. Click **Test Live URL** to verify Google can render your page cleanly without blocked scripts or `noindex` tags, then click **Request Indexing**.',
          'Repeat this for your `/guides` hub and a few flagship tutorials. Avoid spamming Request Indexing repeatedly—clicking it once per new or substantially updated URL is plenty.',
        ],
      },
      {
        id: 'ranking-first-for-brand-name',
        heading: 'Step 4: How to Rank #1 for Your Brand Name ("rajtechit")',
        paragraphs: [
          'For a unique brand term like "rajtechit", ranking #1 usually happens within one to three weeks once Google indexes your site and sees consistent brand signals. Reinforce your brand signal by matching your homepage `<title>`, `Organization` JSON-LD schema, Instagram bio link, and subdomain footers to the exact same brand spelling and canonical URL.',
          'Over the following weeks, monitor the **Performance** tab in Search Console to watch impressions grow and verify that your site icon and sitelinks appear cleanly beneath your main search result.',
        ],
      },
      {
        id: 'interpreting-indexing-statuses',
        heading: 'Understanding Common Search Console Status Messages',
        paragraphs: [
          'As Google crawls your new site, visit the **Indexing → Pages** report weekly. Two statuses frequently worry beginners needlessly: **"Discovered – currently not indexed"** simply means Google knows the URL exists from your sitemap and has queued it for crawling; **"Crawled – currently not indexed"** means Google read the page and wants stronger internal links or deeper unique content before adding it to the main index.',
          'Whenever you publish a new guide or project showcase, add clear internal links pointing to it from your homepage and related guides. Strong internal linking helps Googlebot revisit important routes faster and signals which pages deserve sitelinks.',
        ],
      },
    ],
  },
  {
    id: 'guide-7',
    order: 7,
    slug: 'essential-pages-every-website-needs-before-google-adsense',
    title: 'Essential Pages Every Website Needs Before Applying for Google AdSense',
    metaTitle: 'Essential Pages Needed Before Applying for Google AdSense | RajTechIT',
    metaDescription:
      'Complete pre-application checklist for Google AdSense: Privacy Policy with DART cookie disclosure, About Us, Contact Us, Terms of Service, and clean navigation.',
    category: 'SEO & AdSense',
    excerpt:
      'Prepare every trust and compliance page Google AdSense reviewers check—including Privacy Policy cookie disclosures, About, Contact, and Terms pages.',
    readingTime: '7 min read',
    publishedAt: '2026-11-24',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Publish dedicated, easily reachable About, Contact, Privacy Policy, and Terms pages.',
      'Your Privacy Policy must explicitly mention third-party vendor cookies and Google Ads opt-out links.',
      'Fix every broken link, placeholder text, and unlinked footer label before submitting for review.',
      'Make sure navigation works cleanly on both desktop and mobile viewports.',
    ],
    sections: [
      {
        id: 'why-trust-pages-matter',
        heading: 'Why AdSense Evaluates Site Trust Before Content Volume',
        paragraphs: [
          'When you submit a website to Google AdSense, automated checks and human policy reviewers evaluate whether the site looks like a genuine, transparent publication run by a real operator. Missing legal pages or dead navigation links are among the fastest ways to trigger a "Site Behavior: Navigation" or policy rejection.',
          'Thankfully, setting up the core trust foundation takes only a couple of hours if you structure every required page intentionally.',
        ],
      },
      {
        id: 'privacy-policy-requirements',
        heading: '1. Privacy Policy (With Google AdSense Cookie Disclosures)',
        paragraphs: [
          'A generic copy-pasted privacy notice that omits advertising cookies is insufficient. Your `/privacy-policy` page should clearly state who operates the website, what information is collected through contact forms or server logs, and how visitors can request data deletion.',
          'Specifically for Google AdSense compliance, include clear disclosures explaining that third-party vendors (including Google) use cookies—such as the DoubleClick DART cookie—to serve ads based on prior visits to your site and other sites on the Internet, along with direct links to `adssettings.google.com` and `aboutads.info/choices` so users can opt out of personalized advertising.',
        ],
      },
      {
        id: 'about-us-page',
        heading: '2. About Us Page (`/about`)',
        paragraphs: [
          'Reviewers and readers alike want to know who stands behind the articles and apps they are viewing. A strong `/about` page introduces your brand story, explains what topics or software products you build, names the founder or editorial author, and shows your engineering standards.',
          'Avoid vague one-paragraph templates. Mention your real tech stack, your focus areas (for example, freelance web development, interactive web tools, and beginner-friendly technical tutorials), and link naturally to your projects and guides.',
        ],
      },
      {
        id: 'contact-page',
        heading: '3. Working Contact Page (`/contact`)',
        paragraphs: [
          'A legitimate publisher must be reachable. Your `/contact` page should provide a working enquiry form (with proper field validation and clear confirmation feedback) alongside direct, verifiable communication details such as an official email address, phone/WhatsApp contact, social handle, and expected response time.',
          'Test your form on mobile and desktop before applying to guarantee there are no console errors or broken submit buttons.',
        ],
      },
      {
        id: 'terms-and-navigation',
        heading: '4. Terms & Conditions (`/terms`) and Clean Navigation',
        paragraphs: [
          'A `/terms` page clarifies acceptable use, intellectual property ownership of your articles and demos, educational disclaimers for tutorials, and liability limits. Link both `/privacy-policy` and `/terms` persistently in your global site footer so they are one click away from every route on your website.',
          'Finally, audit every link in your header navbar, mobile drawer, and footer. Never leave non-clickable text styled like links (`<span>` tags pretending to be policy links), "Coming Soon" placeholders, or broken 404 routes in your menu.',
        ],
        tip: 'Run a full click-through test across every header and footer link on a 375px mobile screen before clicking Submit in your AdSense dashboard.',
      },
      {
        id: 'pre-submission-quality-audit',
        heading: '5. Quick Pre-Submission Audit Checklist for Publishers',
        paragraphs: [
          'Before submitting your custom domain inside Google AdSense, perform one calm final inspection as if you were visiting your own site for the very first time:',
        ],
        bullets: [
          'Confirm every link in the main navigation bar and footer resolves to a complete, useful page with zero "Under Construction" notices.',
          'Ensure your brand name, official email (`rajtechit.in@gmail.com`), and founder details match consistently across About, Contact, Privacy Policy, and Terms.',
          'Verify that your Guides & Tutorials section is visible directly from the top navigation menu so human reviewers immediately see your original editorial depth.',
          'Make sure there are no third-party ad network scripts, aggressive popups, or broken redirects interfering with page rendering.',
        ],
      },
      {
        id: 'common-adsense-mistakes-to-prevent',
        heading: '6. Mistakes That Delay Approval Even When Pages Exist',
        paragraphs: [
          'Having the right URLs is only half the equation; reviewers also inspect consistency across those pages. Avoid linking to empty social media profiles or listing an inquiry email on your Contact page that differs from the email in your Privacy Policy. Keep your footer copyright year current, ensure your site icon loads properly, and never apply while half of your site still displays generic starter templates.',
          'When your brand story, contact information, legal disclosures, and original technical articles all tell one coherent story, Google AdSense reviewers can approve your domain smoothly without follow-up rejections.',
        ],
      },
    ],
  },
  {
    id: 'guide-8',
    order: 8,
    slug: 'on-page-seo-basics-titles-meta-descriptions-favicons-urls',
    title: 'On-Page SEO Basics: Titles, Meta Descriptions, Favicons, and Clean URLs',
    metaTitle: 'On-Page SEO Basics: Titles, Meta Descriptions & Favicons | RajTechIT',
    metaDescription:
      'Learn how Google builds search cards and how to optimize page titles, 140–160 char meta descriptions, 48x48+ favicons, Open Graph tags, and headings.',
    category: 'SEO & AdSense',
    excerpt:
      'Understand how Google builds your search snippet and optimize titles, 140–160 character meta descriptions, 48x48+ favicons, Open Graph tags, and URLs.',
    readingTime: '7 min read',
    publishedAt: '2026-11-26',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Give every route a unique <title> (50–60 chars) and meta description (140–160 chars).',
      'Serve a square favicon at least 48x48 pixels from /public so Google displays your site icon.',
      'Use exactly one descriptive <h1> per page followed by logical <h2> and <h3> headings.',
      'Set Open Graph (og:image 1200x630) so Instagram, WhatsApp, and X links show rich cards.',
    ],
    sections: [
      {
        id: 'anatomy-of-google-card',
        heading: 'How Google Builds Your Search Result Card',
        paragraphs: [
          'When someone searches `"rajtechit"` on Google, the search card displays four key visual pieces: your **Site Icon (Favicon)**, **Site Name & URL Breadcrumb**, **Title Link**, and **Meta Description Snippet**. Optimizing these elements directly improves how trustworthy your link looks and how many searchers click through.',
          'Instead of leaving search engines to guess your page summaries from random navbar text, deliberate on-page metadata gives you clear control over how every single route presents itself in Google Search and social feeds.',
        ],
      },
      {
        id: 'titles-and-meta-descriptions',
        heading: 'Crafting Unique Titles and Meta Descriptions Per Route',
        paragraphs: [
          'In Single-Page Applications (React + Vite), a classic mistake is leaving one static `<title>` inside `index.html` for every route. Instead, update `document.title`, `<meta name="description">`, and `<link rel="canonical">` dynamically whenever the user navigates between `/`, `/about`, `/guides`, and `/guides/[slug]`.',
          'Aim for titles around 50 to 60 characters with the primary topic upfront and your brand name at the end. Keep meta descriptions between **140 and 160 characters**—long enough to explain the concrete benefit of clicking, yet concise enough not to get awkwardly truncated on mobile screens.',
        ],
      },
      {
        id: 'favicon-requirements-google',
        heading: 'Favicon Requirements Google Actually Enforces',
        paragraphs: [
          'Google Search ignores tiny `16x16` favicons or broken `/src/assets/...` paths that fail in production builds. Always place your favicon files inside your `public/` directory so they resolve cleanly at `/favicon.svg` and `/favicon-48x48.png`.',
          'Google’s documentation specifically requires favicons to be a multiple of `48px` square (such as `48x48`, `96x96`, or `192x192`), accessible to `Googlebot-Image`, and visually representative of your brand at small sizes.',
        ],
        codeBlock: {
          title: 'Recommended Head Metadata Block (index.html)',
          language: 'html',
          code: `<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
<link rel="icon" type="image/png" sizes="192x192" href="/favicon-192x192.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="canonical" href="https://rajtechit.in/" />`,
        },
      },
      {
        id: 'open-graph-and-social-previews',
        heading: 'Open Graph & Clean URLs for Social Traffic',
        paragraphs: [
          'When you share a guide or portfolio link in a WhatsApp chat, LinkedIn post, or Instagram DM, apps read `og:title`, `og:description`, `og:url`, and `og:image`. Generating a clean `1200x630` PNG image at `/og-image.png` ensures every shared link renders as a sharp branded card instead of an empty grey box.',
          'Keep URLs short, lowercase, and hyphenated—like `/guides/how-to-connect-custom-domain-to-vercel-dns-ssl` instead of `/guide?id=2` or `/guides/Page_2_Final`. Clean URLs help both human readers and search crawlers understand a page’s topic before opening it.',
        ],
      },
      {
        id: 'semantic-headings',
        heading: 'Semantic Headings & Structured Data',
        paragraphs: [
          'Use a single `<h1>` per page describing the core topic, organize sections under `<h2>`, and place sub-points under `<h3>`. Do not pick heading tags just because you want larger font sizes—style sizes with CSS classes while keeping the HTML outline logically nested.',
          'Pair clean HTML structure with JSON-LD `WebSite`, `Organization`, and `Article` schema so search engines unambiguously understand your brand entity, logo, author, and publish dates.',
        ],
      },
      {
        id: 'canonical-tags-explained',
        heading: 'Why Canonical URLs Protect Multi-URL Sites',
        paragraphs: [
          'Every page can accidentally become reachable via slight URL variations—such as trailing slashes (`/guides/` vs `/guides`), query parameters from Instagram (`?utm_source=ig`), or staging `.vercel.app` mirrors. Adding a self-referencing `<link rel="canonical" href="https://rajtechit.in/..." />` tells Google explicitly which master URL owns the page’s search equity.',
          'Whenever you share a link on Instagram Reels or WhatsApp with tracking tags, canonical tags ensure Google Search consolidates all external signals onto one clean master address instead of indexing duplicate query URLs. Combine canonical tags with an updated `sitemap.xml` and clean internal `<a href="/guides/...">` links so crawlers index your exact preferred URLs every time.',
        ],
      },
    ],
  },
  {
    id: 'guide-11',
    order: 11,
    slug: 'how-to-plan-content-and-ux-for-google-adsense-readiness',
    title: 'How to Plan Content and User Experience for Google AdSense Readiness',
    metaTitle: 'Content & UX Planning for Google AdSense Approval | RajTechIT',
    metaDescription:
      'Avoid Google AdSense Low Value Content rejections by pairing interactive tools with deep original tutorials, fast mobile UX, and clean content hierarchy.',
    category: 'SEO & AdSense',
    excerpt:
      'Avoid "Low Value Content" rejections by balancing interactive apps with original long-form tutorials, readable typography, and fast mobile UX.',
    readingTime: '7 min read',
    publishedAt: '2026-11-30',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'AdSense rejects sites with thin 150-word pages, scraped summaries, or purely promotional landing pages.',
      'Original 700–1,000 word tutorials answering real beginner questions build high editorial value.',
      'Keep typography scannable with short paragraphs, subheadings, code blocks, and generous line height.',
      'Ensure fast page loads, zero broken routes, and zero intrusive popups obstructing first-time visitors.',
    ],
    sections: [
      {
        id: 'understanding-low-value-content',
        heading: 'Why "Low Value Content" Is the #1 AdSense Rejection Reason',
        paragraphs: [
          'For developers running a portfolio or mini-app showcase, getting rejected for **Low Value Content** can feel frustrating—especially when your code and UI look polished. From Google AdSense’s perspective, an application with only marketing slogans, project thumbnails, and short service cards does not offer enough original, text-rich informational value to match contextual ads effectively.',
          'AdSense thrives on pages where visitors actively read, learn, compare options, or solve concrete technical problems. That is why pairing your product showcase with a dedicated **Guides & Tutorials** hub transforms how both Google Search and AdSense evaluate your domain.',
        ],
      },
      {
        id: 'depth-over-volume',
        heading: 'Original Depth Beats High-Volume AI Fluff',
        paragraphs: [
          'Publishing 50 shallow 250-word summaries hurts more than publishing 10 to 15 thorough, genuinely useful guides. Focus each article on one specific problem your audience faces—like connecting a `.in` domain to Vercel DNS or troubleshooting conflicting A and CNAME records—and walk through every step clearly.',
          'Include real command snippets, DNS record tables, common pitfalls, and practical decision rules based on hands-on experience. Original examples and clear reasoning make your guides genuinely valuable to readers.',
        ],
      },
      {
        id: 'ux-and-readability-standards',
        heading: 'Designing Editorial UX That Keeps Visitors Reading',
        paragraphs: [
          'Content quality and user experience work together. Even an insightful 900-word article fails if visitors bounce after five seconds because the font is cramped or horizontal scrolling breaks on mobile phones.',
        ],
        bullets: [
          'Constrain article body width (`max-w-3xl`) with comfortable `16px–18px` body text and generous line spacing.',
          'Include a **Table of Contents** with jump links and estimated reading time at the top of longer guides.',
          'Use clear visual breaks—bullet lists, callout tips, and syntax-styled DNS/code blocks—so mobile readers can scan easily.',
          'Provide internal navigation (Previous/Next Guide links and category filters) so visitors explore multiple pages per session.',
        ],
      },
      {
        id: 'content-clusters-for-audience',
        heading: 'Building Topical Clusters Around Your Core Audience',
        paragraphs: [
          'Rather than writing random disconnected blog posts on unrelated topics like recipes or celebrity news, organize your guides into tight topical clusters that match what your visitors actually search for. On a freelance developer and digital product hub, four cohesive pillars—**Domains & DNS**, **Hosting & Deployment**, **SEO & AdSense**, and **Freelancing**—create natural internal linking between guides.',
          'When a reader finishes learning how to buy a `.in` domain, the next logical click is connecting that domain to Vercel, followed by verifying it in Google Search Console. That natural journey increases session duration and signals high domain authority.',
        ],
      },
      {
        id: 'balancing-tools-and-editorial',
        heading: 'Balancing Interactive Apps, Portfolio Pages, and Ad Placement Hygiene',
        paragraphs: [
          'If your site combines freelance services, mini web apps on subdomains, and educational guides, keep each section focused on user intent. Never force visitors through fake countdown timers, misleading download buttons, or cluttered popups just to view a guide or open an app.',
          'When you later enable AdSense Auto Ads or manual display units, keep generous spacing between ads and clickable navigation buttons so mobile users never suffer accidental clicks—an essential rule for keeping your AdSense account in good standing long-term.',
        ],
        tip: 'Wait until your custom domain (rajtechit.in) is connected, all 12+ guides are indexed in Google Search Console, and every link is verified before submitting your AdSense application.',
      },
      {
        id: 'building-long-term-reader-value',
        heading: 'Maintaining Quality After Approval',
        paragraphs: [
          'AdSense approval is the starting line, not the finish line. Keep updating your tutorials whenever registrar steps, Vercel DNS settings, or Search Console workflows evolve, and display a clear "Last Updated" date at the top of each guide.',
          'Readers who trust your technical accuracy bookmark your guides, share them with fellow developers, and naturally explore your custom web development services and subdomain apps—creating sustainable organic traffic rather than relying solely on short-lived social spikes.',
        ],
      },
    ],
  },
];
