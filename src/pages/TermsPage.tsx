import React from 'react';
import { Scale, CheckCircle2, AlertTriangle, Code2, Globe, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG, buildAbsoluteUrl } from '../config/siteConfig';
import { GlassCard } from '../components/UI/GlassCard';
import { Link } from '../router/Router';

export const TermsPage: React.FC = () => {
  const lastUpdated = 'December 3, 2026';

  return (
    <div className="space-y-12 pb-16">
      <SEOHead
        title={`Terms & Conditions — ${SITE_CONFIG.SITE_NAME} Websites, Demos & Guides`}
        description="Review the Terms and Conditions governing your use of RajTechIT websites, interactive web app demos, technical tutorials, and freelance service inquiries."
        path="/terms"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Terms & Conditions — ${SITE_CONFIG.SITE_NAME}`,
          url: buildAbsoluteUrl('/terms'),
          dateModified: '2026-12-03',
        }}
      />

      <section className="relative pt-14 sm:pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] font-mono text-xs font-semibold">
              <Scale className="w-3.5 h-3.5" />
              <span>Terms of Service</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#102A43]">
              Terms &amp; Conditions
            </h1>
            <p className="text-[#526477] text-sm sm:text-base max-w-2xl mx-auto">
              Clear rules governing your access to {SITE_CONFIG.SITE_NAME}, our subdomain web applications, live client demos, and technical tutorials.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#526477] bg-white px-3.5 py-1.5 rounded-full border border-[#DCE7F1]">
              <span>Effective &amp; Last Updated:</span>
              <strong className="text-[#102A43]">{lastUpdated}</strong>
            </div>
          </div>

          {/* Content */}
          <GlassCard interactive={false} className="p-6 sm:p-10 space-y-8 border-[#DCE7F1] text-sm sm:text-base text-[#526477] leading-relaxed">
            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>1. Acceptance of Terms</span>
              </h2>
              <p>
                By accessing or using <strong className="text-[#102A43]">{SITE_CONFIG.SITE_URL}</strong>, any interactive web applications hosted on <code className="font-mono text-xs bg-[#F4F8FC] px-1.5 py-0.5 rounded">*.rajtechit.in</code> subdomains, or reading our Guides &amp; Tutorials, you agree to be bound by these Terms &amp; Conditions and our{' '}
                <Link to="/privacy-policy" className="text-[#0878F9] hover:underline font-medium">
                  Privacy Policy
                </Link>
                . If you do not agree with any part of these terms, please discontinue using the site.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <Globe className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>2. Free Web Apps, Interactive Tools &amp; Client Demos</span>
              </h2>
              <p>
                {SITE_CONFIG.SITE_NAME} builds and publishes free mini web apps (such as interactive browser games and utility tools) as well as live client portfolio demonstrations. All free web apps and public demos are provided on an <strong className="text-[#102A43]">&ldquo;as-is&rdquo; and &ldquo;as-available&rdquo;</strong> basis for personal, non-commercial, or evaluation use.
              </p>
              <p>
                We reserve the right to update, modify, pause, or discontinue any free subdomain tool or demo preview at any time without prior notice.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <Code2 className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>3. Intellectual Property Rights</span>
              </h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#102A43]">Website Content &amp; Branding:</strong> All original articles, tutorials, graphics, UI designs, branding assets, and custom source code published on {SITE_CONFIG.SITE_NAME} are the intellectual property of {SITE_CONFIG.SITE_NAME} unless otherwise stated. You may read, share links to, and learn from our Guides, but you may not scrape, republish full articles verbatim, or redistribute our content as your own.
                </li>
                <li>
                  <strong className="text-[#102A43]">Educational Code &amp; DNS Snippets:</strong> Configuration examples (such as DNS record tables, Vercel JSON templates, or sample code snippets inside our Guides) may be freely adapted for your own websites and learning projects.
                </li>
                <li>
                  <strong className="text-[#102A43]">Client Freelance Deliverables:</strong> Ownership and intellectual property transfer for paid freelance software projects are governed separately by the written Statement of Work (SOW) and payment milestones agreed between {SITE_CONFIG.SITE_NAME} and the client.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                4. Acceptable Use Policy
              </h2>
              <p>When using {SITE_CONFIG.SITE_NAME} or any hosted subdomain application, you agree not to:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Attempt to probe, exploit, DDoS, reverse-engineer, or disrupt hosting infrastructure or application endpoints.</li>
                <li>Use automated scrapers or bots to harvest content or submit fraudulent enquiries through our contact channels.</li>
                <li>Engage in invalid ad clicks, artificial traffic generation, or activities that violate advertising partner policies.</li>
                <li>Misrepresent {SITE_CONFIG.SITE_NAME} client demos or third-party brands showcased in our portfolio as your own work.</li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                <span>5. Educational Content Disclaimer</span>
              </h2>
              <p>
                Our Guides &amp; Tutorials cover web development, domain registration, DNS configuration, Vercel hosting, Google Search Console, and Google AdSense best practices. While we verify every technical step thoroughly, third-party registrar dashboards, pricing, and search/ad policies change over time. Always verify DNS settings and billing terms directly inside your domain registrar or cloud provider before applying production changes.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                6. Freelance Enquiries, Estimates &amp; Timelines
              </h2>
              <p>
                Submitting a project request through our Contact page does not create a binding contract until both parties confirm scope, timeline, deliverables, and pricing in writing. Displayed INR package ranges on the Pricing page are indicative starting benchmarks and may vary based on custom features, third-party APIs, and integrations.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                7. Limitation of Liability
              </h2>
              <p>
                To the maximum extent permitted by applicable law, {SITE_CONFIG.SITE_NAME} and its founder ({SITE_CONFIG.FOUNDER_DISPLAY_NAME}) shall not be liable for any indirect, incidental, or consequential damages arising from the use or inability to use our free web tools, tutorials, or third-party links.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                8. Governing Law &amp; Contact
              </h2>
              <p>
                These Terms &amp; Conditions are governed by the laws of India. If you have questions regarding these terms or wish to report a copyright or technical issue, contact us at{' '}
                <a href={`mailto:${SITE_CONFIG.CONTACT_EMAIL}`} className="text-[#0878F9] hover:underline font-medium">
                  {SITE_CONFIG.CONTACT_EMAIL}
                </a>{' '}
                or{' '}
                <a href={`tel:${SITE_CONFIG.CONTACT_PHONE.replace(/\s+/g, '')}`} className="text-[#0878F9] hover:underline font-medium">
                  {SITE_CONFIG.CONTACT_PHONE}
                </a>
                .
              </p>
            </div>
          </GlassCard>

          <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#DCE7F1]">
            <div className="text-xs sm:text-sm text-[#526477]">
              Also review our{' '}
              <Link to="/privacy-policy" className="text-[#0878F9] font-bold hover:underline">
                Privacy Policy
              </Link>{' '}
              for cookie and Google AdSense disclosures.
            </div>
            <Link
              to="/guides"
              className="clay-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold"
            >
              <span>Browse Tech Guides</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
