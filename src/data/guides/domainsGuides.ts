import type { GuideArticle } from './types';

export const DOMAINS_GUIDES: GuideArticle[] = [
  {
    id: 'guide-1',
    order: 1,
    slug: 'how-to-choose-and-buy-domain-name-in-vs-com-vs-online',
    title: 'How to Choose and Buy a Domain Name (.in vs .com vs .online) for Beginners',
    metaTitle: 'How to Choose & Buy a Domain (.in vs .com vs .online) | RajTechIT',
    metaDescription:
      'Compare .in, .com, and .online domain extensions across first-year pricing, renewal costs, audience trust, and checkout traps before buying your first domain.',
    category: 'Domains & DNS',
    excerpt:
      'Compare .in, .com, and .online extensions on pricing, renewal rates, audience trust, and hidden registrar checkout add-ons so you buy once without regret.',
    readingTime: '6 min read',
    publishedAt: '2026-11-12',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Choose .in if your primary clients or traffic are in India, or .com if you target a global audience.',
      'Always check year-2 renewal pricing before falling for a ₹99 or ₹149 first-year promo.',
      'Skip paid hosting, email bundles, and SSL add-ons at checkout when deploying to Vercel.',
      'Pick a short, memorable brand name without hyphens or awkward number substitutions.',
    ],
    sections: [
      {
        id: 'why-domain-choice-matters',
        heading: 'Why Your Domain Name Shapes Brand Trust and Search Recall',
        paragraphs: [
          'Your domain name is the permanent digital address people type into Chrome, recognize on Instagram Reels, and click inside Google Search results. Before you connect hosting or apply for monetization programs like Google AdSense, choosing the right domain extension sets expectations about your credibility and geographic focus.',
          'Many first-time builders start on free platform URLs such as a `.vercel.app` or `.netlify.app` subdomain. While those free subdomains are great for staging and testing, owning a custom domain gives you full brand ownership, clean subdomain routing (`app.yourdomain.in`), higher click-through rates in Google search cards, and independent DNS portability if you ever switch hosting providers.',
        ],
      },
      {
        id: 'comparing-in-com-online',
        heading: 'Comparing .in vs .com vs .online Side by Side',
        paragraphs: [
          'The three extensions beginners compare most often in India and globally are `.in`, `.com`, and `.online`. Each serves a distinct strategic purpose depending on budget, target market, and availability.',
          'A `.com` domain remains the worldwide default for commercial brands. Virtually every user instinctively types `.com` when guessing a company website, and international clients recognize it immediately. However, because `.com` has existed since 1985, short brandable names are heavily contested and standard renewals typically sit higher than local extensions.',
          'A `.in` domain is India’s official country-code top-level domain (ccTLD). For Indian freelance agencies, local businesses, educational portals, and creator tool hubs, `.in` signals clear regional relevance, offers much better short-name availability, and usually costs less in both first-year registration and annual renewals. Google Search treats `.in` as strongly relevant for Indian search queries while still indexing it worldwide.',
          'A `.online` domain is a generic extension often discounted heavily for year one—sometimes advertised for under ₹150. While tempting for quick experiments, `.online` renewals jump sharply in year two (often ₹2,000 to ₹3,200+ per year), and some users hesitate when clicking unfamiliar extensions in search results.',
        ],
        codeBlock: {
          title: 'Typical Domain Comparison (Indicative INR Pricing)',
          language: 'text',
          code: `Extension | Year-1 Promo    | Year-2 Renewal   | Best Use Case
----------+-----------------+------------------+--------------------------------------
.in       | ₹499 – ₹699     | ₹699 – ₹999      | Indian brands, freelancers, tool hubs
.com      | ₹899 – ₹1,199   | ₹1,199 – ₹1,599  | Global SaaS, international agencies
.online   | ₹99 – ₹249      | ₹2,200 – ₹3,400  | Short-term promos (watch renewal!)`,
        },
      },
      {
        id: 'rules-for-naming',
        heading: 'Five Practical Rules for Picking a Clean Brand Domain',
        paragraphs: [
          'When people watch a 15-second Instagram Reel or hear your brand name in conversation, they should be able to spell your domain correctly on the first try. Complexity kills organic brand searches.',
        ],
        bullets: [
          'Keep it under 15 characters whenever possible so it fits cleanly inside mobile browser address bars and social bios.',
          'Avoid hyphens (`raj-tech-it.in`) and random numbers unless they are a deliberate part of your registered brand identity.',
          'Say the domain out loud to a friend; if you have to explain the spelling twice, simplify the word choice.',
          'Think about subdomains early: if you plan to host `couplesgame.yourdomain.in` or `tools.yourdomain.in`, a crisp root brand name looks great ahead of every sub-app.',
          'Verify matching availability on Instagram, GitHub, and Gmail before finalizing payment so your brand handles remain unified.',
        ],
      },
      {
        id: 'checkout-addons-to-avoid',
        heading: 'Registrar Checkout Add-Ons You Should Uncheck',
        paragraphs: [
          'Domain registrars such as GoDaddy, BigRock, Hostinger, or Namecheap earn a large portion of their margin from upsells placed inside the checkout cart. If you plan to host your frontend on Vercel, Netlify, or Cloudflare Pages, almost all of those add-ons are redundant.',
          'During checkout, carefully review every pre-checked box. Uncheck shared web hosting plans, paid SSL certificates (Vercel provides automatic Let’s Encrypt SSL for free), website builder trials, and site backup subscriptions. Most modern registrars include free WHOIS privacy protection; if your registrar charges extra for basic domain privacy, compare total multi-year pricing against Cloudflare Registrar or Porkbun, which include WHOIS privacy at zero extra cost.',
        ],
        tip: 'Check the renewal price on the checkout summary before clicking Pay, and consider registering for 2 years upfront if a multi-year lock lowers your average annual cost.',
      },
      {
        id: 'post-purchase-steps',
        heading: 'What to Do Immediately After Buying Your Domain',
        paragraphs: [
          'Right after payment succeeds, open your registrar’s email inbox and click the ICANN registrant verification link. Failure to verify your email within 15 days can cause your domain to be temporarily suspended until verified.',
          'Next, turn on Registrar Lock (transfer lock) to protect against unauthorized transfers, enable Two-Factor Authentication (2FA) on your registrar account, and leave DNS nameservers clean until you are ready to connect your Vercel deployment. With a reliable `.in` or `.com` domain secured, you now have a durable foundation for your main portfolio, subdomains, and Google Search visibility.',
        ],
      },
    ],
  },
  {
    id: 'guide-3',
    order: 3,
    slug: 'understanding-dns-records-a-cname-txt-nameservers',
    title: 'Understanding DNS Records: A, CNAME, TXT, and Nameservers Explained Simply',
    metaTitle: 'DNS Records Explained: A, CNAME, TXT & Nameservers | RajTechIT',
    metaDescription:
      'Learn how DNS records actually work with simple real-world examples covering A records, CNAME aliases, TXT verification records, and Nameservers.',
    category: 'Domains & DNS',
    excerpt:
      'A clear, jargon-free guide to A records, CNAME aliases, TXT verification entries, and Nameservers with real examples you can use immediately.',
    readingTime: '7 min read',
    publishedAt: '2026-11-15',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Nameservers decide which company controls your DNS zone file.',
      'A records point a domain or subdomain directly to an IPv4 server address.',
      'CNAME records point a hostname (like www or app) to another domain name.',
      'TXT records store plain-text proof used for Google Search Console and email security.',
    ],
    sections: [
      {
        id: 'what-is-dns',
        heading: 'What DNS Does Every Time Someone Opens Your Website',
        paragraphs: [
          'Humans remember names like `rajtechit.in`, while servers and routers communicate using numeric IP addresses such as `76.76.21.21`. The Domain Name System (DNS) acts as the internet’s distributed phonebook, translating human-friendly domain names into exact network destinations in milliseconds.',
          'Whenever a developer connects a custom domain to Vercel, adds a subdomain for a mini app, or verifies ownership in Google Search Console, they are editing rows inside a DNS table (called a DNS zone). Understanding just four record types removes 95% of domain setup confusion.',
        ],
      },
      {
        id: 'nameservers-control',
        heading: '1. Nameservers (NS): Who Holds the Master Phonebook',
        paragraphs: [
          'Before looking at individual DNS records, you need to know where your DNS is managed. Every domain has Nameservers (usually two or four entries like `ns1.vercel-dns.com` and `ns2.vercel-dns.com`, or your registrar’s default nameservers).',
          'Think of Nameservers as the building where your phonebook is stored. If you change your domain’s Nameservers at your registrar to point to Cloudflare or Vercel DNS, any A, CNAME, or TXT records left inside your old registrar dashboard stop taking effect—you must manage all records at the active Nameserver provider.',
        ],
        tip: 'Rule of thumb: Only edit DNS records at the provider listed in your active Nameservers.',
      },
      {
        id: 'a-record-explained',
        heading: '2. A Record: Mapping a Domain to an IPv4 Address',
        paragraphs: [
          'An `A` (Address) record maps a hostname directly to a numeric IPv4 address. It is most commonly used for your root (apex) domain—denoted by `@` in most DNS editors—because standard DNS rules generally disallow CNAME records on the root `@` record.',
          'When you connect `rajtechit.in` to Vercel, Vercel asks you to create an `A` record with Host/Name `@` pointing to `76.76.21.21` (or the dedicated project IP shown in your Vercel Domains tab). Whenever a browser requests `rajtechit.in`, DNS returns that IP address and routes the visitor to Vercel’s edge network.',
        ],
      },
      {
        id: 'cname-record-explained',
        heading: '3. CNAME Record: Pointing One Name to Another Name',
        paragraphs: [
          'A `CNAME` (Canonical Name) record creates an alias from one hostname to another hostname rather than an IP address. This is ideal for `www` and project subdomains such as `couplesgame.rajtechit.in` or `2gether.rajtechit.in`.',
          'Why use CNAME instead of hardcoding IPs for subdomains? Because cloud platforms like Vercel rotate and scale underlying edge servers automatically. By pointing `couplesgame` via CNAME to `cname.vercel-dns.com`, Vercel can route users to the nearest edge node in Mumbai, Singapore, or Frankfurt without you ever updating IP numbers.',
        ],
      },
      {
        id: 'txt-record-explained',
        heading: '4. TXT Record: Verification and Anti-Spam Proof',
        paragraphs: [
          'A `TXT` (Text) record does not route web traffic at all. Instead, it holds short strings of readable text that third-party services inspect to verify you genuinely control the domain.',
          'Common uses for TXT records include proving domain ownership in Google Search Console (`google-site-verification=...`), verifying subdomain ownership in Vercel (`_vercel`), and configuring SPF/DMARC records so emails sent from your domain do not land in spam folders.',
        ],
        codeBlock: {
          title: 'Complete Beginner DNS Zone Example for rajtechit.in',
          language: 'text',
          code: `Type   | Host / Name | Value / Target                         | TTL
-------+-------------+----------------------------------------+------
A      | @           | 76.76.21.21                            | Auto
CNAME  | www         | cname.vercel-dns.com                   | Auto
CNAME  | couplesgame | cname.vercel-dns.com                   | Auto
CNAME  | 2gether     | cname.vercel-dns.com                   | Auto
TXT    | @           | google-site-verification=abc123xyz...  | Auto`,
        },
      },
      {
        id: 'ttl-and-propagation',
        heading: 'What TTL Means and Why Changes Take Time',
        paragraphs: [
          'Every DNS record includes a TTL (Time To Live) measured in seconds—for example `300` (5 minutes) or `3600` (1 hour). TTL tells ISP resolvers and browsers how long they can cache an answer before asking your Nameservers again.',
          'When you add a brand-new subdomain, it often resolves in under two minutes because nothing was cached yet. When you modify an existing record that previously had a 3600-second TTL, some networks keep serving the old value until their cache expires. Lowering TTL to 300 seconds before major migrations makes transitions feel almost instantaneous.',
        ],
      },
    ],
  },
  {
    id: 'guide-10',
    order: 10,
    slug: 'common-domain-and-dns-mistakes-beginners-make',
    title: 'Common Domain & DNS Mistakes Beginners Make (and How to Avoid Them)',
    metaTitle: 'Common Domain & DNS Mistakes Beginners Make | RajTechIT',
    metaDescription:
      'Avoid the most common domain and DNS setup mistakes including conflicting A/CNAME records, trailing dots, wrong nameservers, HTTPS errors, and renewal traps.',
    category: 'Domains & DNS',
    excerpt:
      'Troubleshoot conflicting A/CNAME records, wrong nameserver dashboards, trailing dot typos, SSL mixed-content warnings, and costly renewal traps.',
    readingTime: '6 min read',
    publishedAt: '2026-11-28',
    updatedAt: '2026-12-03',
    author: 'Yuvaraj M (RajTechIT)',
    keyTakeaways: [
      'Delete default registrar "parking" A records before adding your Vercel A record.',
      'Never create both an A record and a CNAME record for the exact same hostname.',
      'Always verify whether your registrar or Cloudflare controls your active Nameservers.',
      'Turn on domain auto-renew or calendar reminders 30 days ahead to avoid redemption fees.',
    ],
    sections: [
      {
        id: 'duplicate-a-records',
        heading: 'Mistake 1: Leaving Old Registrar Parking A Records Behind',
        paragraphs: [
          'The number one reason a newly connected Vercel or Netlify domain intermittently shows a registrar "Domain Parked" page is a leftover `A` record. Many registrars automatically insert a default `@` A record pointing to their parking server when you purchase a domain.',
          'If you add Vercel’s `76.76.21.21` A record without deleting the old parking A record, DNS returns two different IP addresses in round-robin order. Half of your visitors see your real React site while the other half see a GoDaddy or BigRock parking page, and SSL certificate issuance fails.',
        ],
        tip: 'Always ensure there is only ONE `@` A record pointing to your hosting target, unless your host explicitly instructs otherwise.',
      },
      {
        id: 'conflicting-a-and-cname',
        heading: 'Mistake 2: Mixing an A Record and a CNAME on the Same Hostname',
        paragraphs: [
          'DNS specifications forbid placing a `CNAME` record alongside any other record type (such as `A`, `MX`, or `TXT`) on the exact same hostname. Yet beginners frequently leave a default `www` A record in place and try to add a `www` CNAME to `cname.vercel-dns.com`.',
          'Good DNS dashboards block this with a conflict error; older dashboards allow it and cause unpredictable resolution failures. Before creating a CNAME for `www` or a subdomain like `app`, scan your DNS table and delete any existing A or AAAA records using that same host name.',
        ],
      },
      {
        id: 'editing-wrong-nameservers',
        heading: 'Mistake 3: Editing DNS Inside the Wrong Provider Dashboard',
        paragraphs: [
          'Suppose you bought your domain at Namecheap, changed your Nameservers to Cloudflare last month, and today you log back into Namecheap to add a Google Search Console TXT record. Nothing verifies, even after waiting 24 hours.',
          'Once Nameservers point away from your registrar, the registrar’s DNS editor becomes completely inactive. Always check your domain’s active Nameservers first (`NS` lookup) and add records strictly inside the active DNS provider.',
        ],
      },
      {
        id: 'host-field-duplication',
        heading: 'Mistake 4: Typing the Full Domain Inside the Host Field',
        paragraphs: [
          'Different DNS panels interpret the Host/Name box differently. In most panels, entering `couplesgame` automatically appends `.rajtechit.in`, producing `couplesgame.rajtechit.in`. If a beginner types `couplesgame.rajtechit.in` into a panel that auto-appends the root domain, the actual record becomes `couplesgame.rajtechit.in.rajtechit.in`!',
          'Similarly, watch out for trailing dots when copying target values, and verify whether your DNS panel expects `@` or a blank field to represent the root apex domain.',
        ],
        codeBlock: {
          title: 'Quick DNS Sanity Check Commands',
          language: 'bash',
          code: `# Check active A record for root domain
nslookup -type=A rajtechit.in

# Check CNAME resolution for subdomain
nslookup -type=CNAME couplesgame.rajtechit.in

# Check TXT verification record
nslookup -type=TXT rajtechit.in`,
        },
      },
      {
        id: 'ssl-and-mixed-content',
        heading: 'Mistake 5: Mixed-Content HTTP Warnings & Unproxied Redirect Loops',
        paragraphs: [
          'Even after DNS resolves properly, browsers display a "Not Secure" warning if your HTML or JavaScript fetches an image, font, or API over plain `http://` inside an `https://` page. Always use `https://` for every external asset, canonical link, and Open Graph URL.',
          'If you route DNS through Cloudflare in front of Vercel, avoid Cloudflare’s "Flexible" SSL mode, which causes infinite `ERR_TOO_MANY_REDIRECTS` loops because Vercel enforces HTTPS at the origin. Set Cloudflare SSL/TLS mode to **Full (Strict)** or disable the orange proxy cloud (`DNS Only`) while Vercel issues its Let’s Encrypt certificate.',
        ],
      },
      {
        id: 'renewal-and-lock-traps',
        heading: 'Mistake 6: Missing Renewals & Losing Domain Control',
        paragraphs: [
          'Forgetting to renew a domain is far more expensive than a renewal invoice. Once a domain passes its grace period into Redemption Status, registrars often charge ₹6,000 to ₹12,000 in recovery fees—or someone else buys the expired domain and hijacks your SEO authority.',
          'Keep auto-renew enabled on an active payment method, use a permanent personal email (not a disposable inbox) for your registrar login, and set a recurring yearly calendar reminder 30 days ahead of expiration.',
        ],
      },
    ],
  },
];
