import React from 'react';
import { About } from '../components/sections/About';
import { WhyChooseUs } from '../components/sections/WhyChooseUs';
import { Testimonials } from '../components/sections/Testimonials';
import { ArrowRight, CheckCircle2, Code2, Layers, Globe, BookOpen } from 'lucide-react';
import { Link } from '../router/Router';
import { Button } from '../components/UI/Button';
import { GlassCard } from '../components/UI/GlassCard';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG, buildAbsoluteUrl } from '../config/siteConfig';

export const AboutPage: React.FC = () => {
  const coreStack = [
    'React 19 & TypeScript',
    'Next.js & Vite',
    'Tailwind CSS',
    'Node.js & REST APIs',
    'Framer Motion & GSAP',
    'Vercel Edge & DNS',
    'AI & RAG Integrations',
    'Technical SEO & Schema',
  ];

  return (
    <div className="space-y-12 pb-16">
      <SEOHead
        title={`About ${SITE_CONFIG.SITE_NAME} — Freelance Web Agency, Tech Stack & Mission`}
        description="Learn about RajTechIT, founded by Yuvaraj M. Discover our engineering mission, modern React and TypeScript stack, subdomain web apps, and freelance services."
        path="/about"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'AboutPage',
          name: `About ${SITE_CONFIG.SITE_NAME}`,
          url: buildAbsoluteUrl('/about'),
        }}
      />

      {/* 1. Core About & Capabilities */}
      <About />

      {/* 2. Mission, Freelance Services & Tech Stack Summary */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <GlassCard interactive={false} className="lg:col-span-7 p-8 space-y-5 border-[#DCE7F1]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] text-xs font-mono font-bold">
              <Globe className="w-3.5 h-3.5" />
              <span>Mission &amp; Product Ecosystem</span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102A43]">
              Building Fast Web Products &amp; Sharing Real-World Engineering Playbooks
            </h2>
            <p className="text-[#526477] text-sm sm:text-base leading-relaxed">
              Founded by <strong className="text-[#102A43]">{SITE_CONFIG.FOUNDER_DISPLAY_NAME}</strong>, {SITE_CONFIG.SITE_NAME} operates at the intersection of client freelance engineering and original web product creation. Alongside building conversion-focused business websites and e-commerce storefronts, we launch interactive mini web apps on dedicated <code className="font-mono text-xs text-[#0878F9] bg-blue-50 px-1.5 py-0.5 rounded">*.rajtechit.in</code> subdomains and publish practical tutorials to help creators and founders launch with confidence.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0878F9] hover:underline"
              >
                <Layers className="w-4 h-4" />
                <span>Explore Web Apps &amp; Demos</span>
              </Link>
              <Link
                to="/guides"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0878F9] hover:underline"
              >
                <BookOpen className="w-4 h-4" />
                <span>Read Tech Guides</span>
              </Link>
            </div>
          </GlassCard>

          <GlassCard interactive={false} className="lg:col-span-5 p-8 space-y-5 border-[#DCE7F1]">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] text-xs font-mono font-bold">
              <Code2 className="w-3.5 h-3.5" />
              <span>Core Tech Stack</span>
            </div>
            <h3 className="font-display font-bold text-xl text-[#102A43]">
              Production Technologies We Ship With
            </h3>
            <div className="flex flex-wrap gap-2">
              {coreStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono font-medium text-[#102A43] bg-[#F4F8FC] border border-[#DCE7F1] px-3 py-1.5 rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link to="/tech-stack" className="text-xs font-bold text-[#0878F9] hover:underline inline-flex items-center gap-1">
                <span>View Full Technology Radar</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </GlassCard>
        </div>
      </section>

      {/* 3. The RAJ TECH Advantage */}
      <WhyChooseUs />

      {/* 4. Client Testimonials */}
      <Testimonials />

      {/* 5. CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="clay-card p-8 sm:p-12 bg-white border border-[#DCE7F1] text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] font-mono text-xs font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>Direct Partner Engagement</span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#102A43]">
            Partner with {SITE_CONFIG.SITE_NAME}
          </h2>

          <p className="text-[#526477] text-sm sm:text-base max-w-xl mx-auto">
            Experience the difference of handcrafted code, clear architecture, and relentless engineering execution.
          </p>

          <div className="pt-2">
            <Link to="/contact">
              <Button size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Submit Project Inquiry
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
