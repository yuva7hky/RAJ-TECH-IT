import React from 'react';
import { ShieldCheck, Cookie, Lock, Mail, Eye, FileText, ArrowRight } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG, buildAbsoluteUrl } from '../config/siteConfig';
import { GlassCard } from '../components/UI/GlassCard';
import { Link } from '../router/Router';

export const PrivacyPolicyPage: React.FC = () => {
  const lastUpdated = 'December 3, 2026';

  return (
    <div className="space-y-12 pb-16">
      <SEOHead
        title={`Privacy Policy & Cookie Disclosures — ${SITE_CONFIG.SITE_NAME}`}
        description="Read the RajTechIT Privacy Policy covering data collection, analytics, Google AdSense third-party vendor cookies (DART cookie), and your privacy rights."
        path="/privacy-policy"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `Privacy Policy — ${SITE_CONFIG.SITE_NAME}`,
          url: buildAbsoluteUrl('/privacy-policy'),
          dateModified: '2026-12-03',
        }}
      />

      <section className="relative pt-14 sm:pt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] font-mono text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Trust &amp; Compliance</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#102A43]">
              Privacy Policy
            </h1>
            <p className="text-[#526477] text-sm sm:text-base max-w-2xl mx-auto">
              How {SITE_CONFIG.SITE_NAME} ({SITE_CONFIG.SITE_URL}) collects, uses, and protects your information across our portfolio, web apps, and educational guides.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-[#526477] bg-white px-3.5 py-1.5 rounded-full border border-[#DCE7F1]">
              <span>Effective &amp; Last Updated:</span>
              <strong className="text-[#102A43]">{lastUpdated}</strong>
            </div>
          </div>

          {/* Policy Sections */}
          <GlassCard interactive={false} className="p-6 sm:p-10 space-y-8 border-[#DCE7F1] text-sm sm:text-base text-[#526477] leading-relaxed">
            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <FileText className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>1. Introduction &amp; Scope</span>
              </h2>
              <p>
                Welcome to <strong className="text-[#102A43]">{SITE_CONFIG.SITE_NAME}</strong> (operated by {SITE_CONFIG.FOUNDER_DISPLAY_NAME}, accessible at{' '}
                <a href={SITE_CONFIG.SITE_URL} className="text-[#0878F9] hover:underline font-medium">
                  {SITE_CONFIG.SITE_URL}
                </a>{' '}
                and associated subdomains such as <code className="font-mono text-xs bg-[#F4F8FC] px-1.5 py-0.5 rounded">*.rajtechit.in</code>). Your privacy is important to us. This Privacy Policy explains what information we collect when you visit our website, read our Guides &amp; Tutorials, test our interactive web apps or client demos, or submit a freelance project enquiry.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <Eye className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>2. Information We Collect</span>
              </h2>
              <p>We collect only the minimum information required to operate our website and respond to client enquiries:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-[#102A43]">Contact &amp; Enquiry Details:</strong> When you fill out our project request form or email us directly at{' '}
                  <a href={`mailto:${SITE_CONFIG.CONTACT_EMAIL}`} className="text-[#0878F9] hover:underline">
                    {SITE_CONFIG.CONTACT_EMAIL}
                  </a>
                  , you voluntarily provide your name, business name, email address, phone number, project requirements, and budget range. Note that our project form formats your details locally in your browser so you can review and send them directly via WhatsApp.
                </li>
                <li>
                  <strong className="text-[#102A43]">Standard Server Log Data:</strong> Like most websites hosted on modern edge networks (such as Vercel), standard technical logs may automatically record your IP address, browser type, Internet Service Provider (ISP), referring/exit pages, date/time stamp, and device viewport for security, uptime monitoring, and abuse prevention.
                </li>
                <li>
                  <strong className="text-[#102A43]">Browser Local/Session Storage:</strong> Certain interactive web apps and UI features (such as intro playback state or app preferences) use lightweight browser <code className="font-mono text-xs bg-[#F4F8FC] px-1.5 py-0.5 rounded">sessionStorage</code> or <code className="font-mono text-xs bg-[#F4F8FC] px-1.5 py-0.5 rounded">localStorage</code> strictly to improve usability on your device.
                </li>
              </ul>
            </div>

            <div className="space-y-3 p-5 rounded-2xl bg-blue-50/60 border border-blue-200">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <Cookie className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>3. Google AdSense, Third-Party Vendors &amp; Advertising Cookies (DART Cookie)</span>
              </h2>
              <p>
                To keep our technical guides and free interactive web apps accessible without paywalls, {SITE_CONFIG.SITE_NAME} may display advertisements served by <strong className="text-[#102A43]">Google AdSense</strong> and Google-certified third-party ad networks.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  Third-party vendors, including <strong className="text-[#102A43]">Google</strong>, use cookies (such as the DoubleClick DART cookie) to serve ads based on a user&apos;s prior visits to <code className="font-mono text-xs bg-white px-1.5 py-0.5 rounded">{SITE_CONFIG.SITE_URL}</code> or other websites on the Internet.
                </li>
                <li>
                  Google&apos;s use of advertising cookies enables it and its partners to serve personalized ads to visitors based on their browsing activity across this site and other sites.
                </li>
                <li>
                  Users may opt out of personalized advertising at any time by visiting{' '}
                  <a
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0878F9] hover:underline font-medium"
                  >
                    Google Ads Settings (adssettings.google.com)
                  </a>
                  . Alternatively, visitors may opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0878F9] hover:underline font-medium"
                  >
                    www.aboutads.info/choices
                  </a>
                  .
                </li>
                <li>
                  {SITE_CONFIG.SITE_NAME} has no direct access to or control over the cookies placed by third-party advertising partners. You can also manage or disable cookies globally through your individual web browser settings.
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <Lock className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>4. How We Use Information &amp; Analytics</span>
              </h2>
              <p>Any information you share with us is used strictly for:</p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Responding to freelance project enquiries, preparing scope proposals, and delivering contracted software services.</li>
                <li>Understanding aggregated traffic trends (e.g., via Google Search Console or privacy-conscious analytics) to improve tutorial quality and page performance.</li>
                <li>Detecting and preventing spam, automated abuse, or security threats.</li>
              </ul>
              <p>
                We <strong className="text-[#102A43]">never sell, rent, or trade</strong> your personal contact information (email address, phone number, or project details) to third-party marketers or data brokers.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                5. Third-Party Links &amp; External Platforms
              </h2>
              <p>
                Our website links to external demo sites, subdomain apps, WhatsApp (<code className="font-mono text-xs bg-[#F4F8FC] px-1.5 py-0.5 rounded">wa.me</code>), Instagram, and third-party documentation resources mentioned in our Guides. Once you leave {SITE_CONFIG.SITE_NAME}, we encourage you to review the privacy policy of each destination site, as we are not responsible for the privacy practices of external platforms.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                6. Children&apos;s Information
              </h2>
              <p>
                {SITE_CONFIG.SITE_NAME} does not knowingly collect any personally identifiable information from children under the age of 13. If you believe a child has submitted personal information through our contact channels, please contact us immediately at{' '}
                <a href={`mailto:${SITE_CONFIG.CONTACT_EMAIL}`} className="text-[#0878F9] hover:underline">
                  {SITE_CONFIG.CONTACT_EMAIL}
                </a>{' '}
                and we will promptly delete it.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43]">
                7. Your Privacy Rights &amp; Data Requests
              </h2>
              <p>
                Depending on your jurisdiction (including India&apos;s DPDP Act, GDPR, or CCPA), you have the right to request access to personal information we hold about you, ask for corrections, withdraw consent, or request deletion of prior project enquiry correspondence. You can exercise these rights anytime by emailing{' '}
                <a href={`mailto:${SITE_CONFIG.CONTACT_EMAIL}`} className="text-[#0878F9] hover:underline font-medium">
                  {SITE_CONFIG.CONTACT_EMAIL}
                </a>
                .
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-xl text-[#102A43] flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-[#0878F9] shrink-0" />
                <span>8. Updates &amp; Contact Information</span>
              </h2>
              <p>
                We may update this Privacy Policy periodically as we launch new web tools or comply with updated regulatory or advertising guidelines. Any changes take effect upon posting on this page with an updated effective date.
              </p>
              <div className="p-4 rounded-xl bg-[#F8FAFD] border border-[#DCE7F1] text-xs sm:text-sm space-y-1 font-mono text-[#102A43]">
                <div>Operator: {SITE_CONFIG.SITE_NAME} ({SITE_CONFIG.FOUNDER_DISPLAY_NAME})</div>
                <div>Email: {SITE_CONFIG.CONTACT_EMAIL}</div>
                <div>Phone / WhatsApp: {SITE_CONFIG.CONTACT_PHONE}</div>
                <div>Website: {SITE_CONFIG.SITE_URL}</div>
              </div>
            </div>
          </GlassCard>

          {/* Bottom Cross-Links */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-[#DCE7F1]">
            <div className="text-xs sm:text-sm text-[#526477]">
              Looking for our service usage rules? Read our{' '}
              <Link to="/terms" className="text-[#0878F9] font-bold hover:underline">
                Terms &amp; Conditions
              </Link>
              .
            </div>
            <Link
              to="/contact"
              className="clay-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold"
            >
              <span>Contact RajTechIT</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
