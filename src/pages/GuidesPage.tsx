import React, { useMemo, useState, useEffect } from 'react';
import { BookOpen, Search, Clock, ArrowRight, Sparkles, X } from 'lucide-react';
import { GUIDES_DATA, GUIDE_CATEGORIES, type GuideCategory } from '../data/guides';
import { Link } from '../router/Router';
import { GlassCard } from '../components/UI/GlassCard';
import { Button } from '../components/UI/Button';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG, buildAbsoluteUrl } from '../config/siteConfig';

function getCategoryBadgeClasses(category: GuideCategory): string {
  switch (category) {
    case 'Domains & DNS':
      return 'text-[#0878F9] bg-blue-50 border-blue-200';
    case 'Hosting & Deployment':
      return 'text-cyan-700 bg-cyan-50 border-cyan-200';
    case 'SEO & AdSense':
      return 'text-emerald-700 bg-emerald-50 border-emerald-200';
    case 'Freelancing':
    default:
      return 'text-indigo-700 bg-indigo-50 border-indigo-200';
  }
}

export const GuidesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | GuideCategory>('All');
  const [searchQuery, setSearchQuery] = useState<string>(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return params.get('q') || '';
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const q = params.get('q');
    if (q !== null) setSearchQuery(q);
  }, []);

  const filteredGuides = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GUIDES_DATA.filter((guide) => {
      const matchesCategory =
        selectedCategory === 'All' || guide.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.excerpt.toLowerCase().includes(q) ||
        guide.category.toLowerCase().includes(q) ||
        guide.keyTakeaways.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div id="guides" className="space-y-12 pb-16">
      <SEOHead
        title={`Guides & Tutorials — Domains, Vercel, DNS, SEO & AdSense | ${SITE_CONFIG.SITE_NAME}`}
        description="Read practical, beginner-friendly tutorials by RajTechIT on buying domains, connecting Vercel DNS, using subdomains, Google Search Console, and AdSense."
        path="/guides"
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: `Guides & Tutorials — ${SITE_CONFIG.SITE_NAME}`,
          description:
            'Practical tutorials on domains, DNS records, free Vercel hosting, Google Search Console, on-page SEO, and Google AdSense readiness.',
          url: buildAbsoluteUrl('/guides'),
          numberOfItems: GUIDES_DATA.length,
        }}
      />

      {/* Hero Section */}
      <section className="relative pt-14 sm:pt-20 pb-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] font-mono text-xs font-semibold">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Knowledge Hub • {GUIDES_DATA.length} In-Depth Tutorials</span>
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#102A43] tracking-tight">
              Web Launch <span className="text-gradient-blue">Guides &amp; Tutorials</span>
            </h1>

            <p className="text-[#526477] text-sm sm:text-base leading-relaxed">
              Practical, step-by-step engineering guides covering choosing domains, DNS records, free Vercel deployment, subdomain web apps, Google Search indexing, SEO, and Google AdSense readiness.
            </p>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="mt-10 max-w-5xl mx-auto space-y-5">
            {/* Search Input */}
            <div className="relative max-w-2xl mx-auto">
              <Search className="w-4 h-4 text-[#526477] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tutorials (e.g. Vercel, CNAME, .in domain, AdSense, Search Console)..."
                aria-label="Search guides and tutorials"
                className="clay-input w-full pl-11 pr-10 py-3.5 rounded-2xl text-sm bg-white"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-[#526477] hover:text-[#102A43] hover:bg-[#F4F8FC] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              {GUIDE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                const count =
                  category === 'All'
                    ? GUIDES_DATA.length
                    : GUIDES_DATA.filter((g) => g.category === category).length;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-2 ${
                      active
                        ? 'clay-btn-primary'
                        : 'bg-white text-[#526477] border border-[#DCE7F1] hover:text-[#0878F9] hover:bg-[#F8FAFD]'
                    }`}
                  >
                    <span>{category}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                        active ? 'bg-white/20 text-white' : 'bg-[#F4F8FC] text-[#526477]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Guides Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredGuides.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGuides.map((guide) => (
              <GlassCard
                key={guide.id}
                className="p-6 flex flex-col justify-between border-[#DCE7F1] group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-mono font-bold px-3 py-1 rounded-full border ${getCategoryBadgeClasses(
                        guide.category
                      )}`}
                    >
                      {guide.category}
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#526477]">
                      <Clock className="w-3.5 h-3.5 text-[#0878F9]" />
                      <span>{guide.readingTime}</span>
                    </span>
                  </div>

                  <h2 className="font-display font-bold text-lg sm:text-xl text-[#102A43] leading-snug group-hover:text-[#0878F9] transition-colors">
                    <Link to={`/guides/${guide.slug}`} className="focus:outline-none">
                      {guide.title}
                    </Link>
                  </h2>

                  <p className="text-[#526477] text-xs sm:text-sm leading-relaxed line-clamp-2">
                    {guide.excerpt}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-[#E2EBF4] flex items-center justify-between">
                  <span className="text-[11px] font-mono text-[#526477]">
                    Updated {guide.updatedAt}
                  </span>

                  <Link
                    to={`/guides/${guide.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0878F9] hover:underline"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        ) : (
          <GlassCard interactive={false} className="p-10 text-center max-w-xl mx-auto space-y-4 border-[#DCE7F1]">
            <p className="font-display font-bold text-lg text-[#102A43]">
              No matching guides found for &ldquo;{searchQuery}&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-[#526477]">
              Try searching for broader keywords such as DNS, Vercel, domain, SEO, or AdSense.
            </p>
            <div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
              >
                Reset Search &amp; Filters
              </Button>
            </div>
          </GlassCard>
        )}
      </section>

      {/* Bottom Freelance CTA Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="clay-card p-8 sm:p-12 bg-gradient-to-br from-blue-50/80 via-white to-cyan-50/60 border border-[#BFDBFE] text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-blue-200 text-[#0878F9] font-mono text-xs font-bold shadow-xs">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Need Hands-On Help?</span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102A43]">
            Want {SITE_CONFIG.SITE_NAME} to Build &amp; Launch Your Website?
          </h2>

          <p className="text-[#526477] text-sm sm:text-base max-w-xl mx-auto">
            From custom React web apps and retail websites to domain DNS setup and Search Console verification, we handle the complete production launch for you.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link to="/contact">
              <Button size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Start Your Project Inquiry
              </Button>
            </Link>
            <Link to="/projects">
              <Button variant="secondary" size="lg">
                View Live Web Apps &amp; Demos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
