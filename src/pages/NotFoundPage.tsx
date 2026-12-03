import React from 'react';
import { Home, BookOpen, Briefcase, Mail, AlertCircle } from 'lucide-react';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG } from '../config/siteConfig';
import { Link } from '../router/Router';
import { Button } from '../components/UI/Button';
import { GlassCard } from '../components/UI/GlassCard';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="py-20 px-4 sm:px-6 lg:px-8">
      <SEOHead
        title={`Page Not Found — ${SITE_CONFIG.SITE_NAME}`}
        description={`The page you requested could not be found on ${SITE_CONFIG.SITE_NAME}. Explore our web apps, freelance services, or technical guides instead.`}
        path="/404"
        noindex
      />

      <div className="max-w-2xl mx-auto">
        <GlassCard interactive={false} className="p-8 sm:p-12 text-center space-y-6 border-[#DCE7F1]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] font-mono text-xs font-bold">
            <AlertCircle className="w-4 h-4" />
            <span>404 — Route Not Found</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-[#102A43]">
            This page doesn&apos;t exist on {SITE_CONFIG.SITE_NAME}
          </h1>

          <p className="text-[#526477] text-sm sm:text-base leading-relaxed">
            The URL may have moved or been mistyped. Use one of the verified destinations below to continue exploring our web apps, freelance services, and tutorials.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link to="/">
              <Button size="md" icon={<Home className="w-4 h-4" />} iconPosition="left">
                Back to Home
              </Button>
            </Link>
            <Link to="/guides">
              <Button variant="secondary" size="md" icon={<BookOpen className="w-4 h-4 text-[#0878F9]" />} iconPosition="left">
                Read Tech Guides
              </Button>
            </Link>
            <Link to="/projects">
              <Button variant="secondary" size="md" icon={<Briefcase className="w-4 h-4 text-[#0878F9]" />} iconPosition="left">
                View Projects
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="md" icon={<Mail className="w-4 h-4 text-[#0878F9]" />} iconPosition="left">
                Contact Us
              </Button>
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
