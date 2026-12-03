import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Check,
  Lightbulb,
  List,
  User,
  Sparkles,
} from 'lucide-react';
import { getAdjacentGuides, getGuideBySlug, type GuideCategory } from '../data/guides';
import { Link } from '../router/Router';
import { GlassCard } from '../components/UI/GlassCard';
import { Button } from '../components/UI/Button';
import { SEOHead } from '../components/seo/SEOHead';
import { SITE_CONFIG, buildAbsoluteUrl } from '../config/siteConfig';
import { NotFoundPage } from './NotFoundPage';

interface GuideDetailPageProps {
  slug: string;
}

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

/**
 * Safely renders inline **bold** and `code` spans inside prose without dangerouslySetInnerHTML.
 */
function renderFormattedInline(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-[#102A43]">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`')) {
      return (
        <code
          key={idx}
          className="font-mono text-[0.85em] text-[#0878F9] bg-blue-50/90 border border-blue-100 px-1.5 py-0.5 rounded-md break-words"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

const CodeSnippetBox: React.FC<{ title: string; code: string }> = ({ title, code }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <div className="my-5 rounded-2xl overflow-hidden border border-[#DCE7F1] bg-[#0F2137] text-slate-100 shadow-sm">
      <div className="px-4 py-2.5 bg-[#162C46] border-b border-slate-700/60 flex items-center justify-between gap-2">
        <span className="text-xs font-mono font-semibold text-cyan-300 truncate">{title}</span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-200 hover:text-white bg-white/10 hover:bg-white/15 px-2.5 py-1 rounded-lg transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 text-xs sm:text-[13px] font-mono leading-relaxed overflow-x-auto text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export const GuideDetailPage: React.FC<GuideDetailPageProps> = ({ slug }) => {
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const { previous, next } = getAdjacentGuides(guide.slug);
  const articlePath = `/guides/${guide.slug}`;
  const articleUrl = buildAbsoluteUrl(articlePath);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const navbarOffset = 92;
    const top = el.getBoundingClientRect().top + window.scrollY - navbarOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.metaDescription,
      datePublished: guide.publishedAt,
      dateModified: guide.updatedAt,
      author: {
        '@type': 'Person',
        name: SITE_CONFIG.FOUNDER_DISPLAY_NAME,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.SITE_NAME,
        url: SITE_CONFIG.SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: buildAbsoluteUrl(SITE_CONFIG.BRAND_ASSETS.favicon192),
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': articleUrl,
      },
      image: buildAbsoluteUrl(SITE_CONFIG.BRAND_ASSETS.ogImage),
      articleSection: guide.category,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: buildAbsoluteUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Guides',
          item: buildAbsoluteUrl('/guides'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: guide.title,
          item: articleUrl,
        },
      ],
    },
  ];

  return (
    <article className="py-10 sm:py-16">
      <SEOHead
        title={guide.metaTitle}
        description={guide.metaDescription}
        path={articlePath}
        type="article"
        structuredData={structuredData}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs font-mono text-[#526477]">
          <Link to="/" className="hover:text-[#0878F9] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <Link to="/guides" className="hover:text-[#0878F9] transition-colors">
            Guides
          </Link>
          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
          <span className="text-[#102A43] font-semibold truncate max-w-[260px] sm:max-w-md">
            {guide.title}
          </span>
        </nav>

        {/* Article Header Card */}
        <GlassCard interactive={false} className="p-6 sm:p-10 border-[#DCE7F1] space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`text-xs font-mono font-bold px-3.5 py-1 rounded-full border ${getCategoryBadgeClasses(
                guide.category
              )}`}
            >
              {guide.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#526477] bg-[#F8FAFD] px-3 py-1 rounded-full border border-[#DCE7F1]">
              <Clock className="w-3.5 h-3.5 text-[#0878F9]" />
              <span>{guide.readingTime}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#526477] bg-[#F8FAFD] px-3 py-1 rounded-full border border-[#DCE7F1]">
              <Calendar className="w-3.5 h-3.5 text-[#0878F9]" />
              <span>Updated {guide.updatedAt}</span>
            </span>
          </div>

          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-[#102A43] leading-tight">
            {guide.title}
          </h1>

          <p className="text-[#526477] text-base sm:text-lg leading-relaxed">
            {guide.excerpt}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2EBF4] text-xs font-mono text-[#526477]">
            <span className="inline-flex items-center gap-2 text-[#102A43] font-semibold">
              <User className="w-4 h-4 text-[#0878F9]" />
              <span>Written by {guide.author}</span>
            </span>
            <Link to="/guides" className="inline-flex items-center gap-1.5 text-[#0878F9] font-bold hover:underline">
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Guides</span>
            </Link>
          </div>
        </GlassCard>

        {/* Key Takeaways + Table of Contents */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard interactive={false} className="p-6 border-[#DCE7F1] bg-blue-50/40 space-y-3">
            <h2 className="font-display font-bold text-base text-[#102A43] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Key Takeaways</span>
            </h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#526477]">
              {guide.keyTakeaways.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0878F9] mt-2 shrink-0" />
                  <span>{renderFormattedInline(item)}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <GlassCard interactive={false} className="p-6 border-[#DCE7F1] space-y-3">
            <h2 className="font-display font-bold text-base text-[#102A43] flex items-center gap-2">
              <List className="w-4 h-4 text-[#0878F9] shrink-0" />
              <span>Table of Contents</span>
            </h2>
            <ol className="space-y-2 text-xs sm:text-sm text-[#526477]">
              {guide.sections.map((section, idx) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(section.id)}
                    className="text-left hover:text-[#0878F9] hover:underline transition-colors cursor-pointer flex items-start gap-2"
                  >
                    <span className="font-mono text-[#0878F9] font-bold shrink-0">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>
                    <span>{section.heading}</span>
                  </button>
                </li>
              ))}
            </ol>
          </GlassCard>
        </div>

        {/* Main Article Body */}
        <GlassCard interactive={false} className="p-6 sm:p-10 border-[#DCE7F1]">
          <div className="max-w-3xl mx-auto space-y-10">
            {guide.sections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-24 space-y-4">
                <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#102A43] leading-snug">
                  {section.heading}
                </h2>

                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[#526477] text-[15px] sm:text-base leading-[1.75]"
                  >
                    {renderFormattedInline(paragraph)}
                  </p>
                ))}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2.5 pl-1 pt-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-[#526477] text-[15px] sm:text-base leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0878F9] mt-1 shrink-0" />
                        <span>{renderFormattedInline(bullet)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.codeBlock && (
                  <CodeSnippetBox
                    title={section.codeBlock.title}
                    code={section.codeBlock.code}
                  />
                )}

                {section.tip && (
                  <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex items-start gap-3 text-xs sm:text-sm text-[#102A43] leading-relaxed">
                    <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>{renderFormattedInline(section.tip)}</div>
                  </div>
                )}
              </section>
            ))}
          </div>
        </GlassCard>

        {/* Clean Non-Intrusive CTA Card */}
        <div className="clay-card p-6 sm:p-10 bg-gradient-to-br from-blue-50/80 via-white to-cyan-50/60 border border-[#BFDBFE] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-200 text-[#0878F9] font-mono text-[11px] font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Custom Web Engineering by {SITE_CONFIG.SITE_NAME}</span>
            </div>
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-[#102A43]">
              Want a Custom Website or Web App Built for Your Business?
            </h2>
            <p className="text-[#526477] text-xs sm:text-sm leading-relaxed">
              Skip the trial-and-error. We design, develop, connect your custom domain, and deploy fast React websites and interactive tools tailored to your brand.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link to="/contact">
              <Button size="md" icon={<ArrowRight className="w-4 h-4" />}>
                Visit Contact Page
              </Button>
            </Link>
          </div>
        </div>

        {/* Previous / Next Guide Navigation */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {previous ? (
            <Link to={`/guides/${previous.slug}`} className="block group">
              <GlassCard className="p-5 h-full border-[#DCE7F1] flex flex-col justify-between space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0878F9]">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Guide</span>
                </span>
                <span className="font-display font-bold text-sm sm:text-base text-[#102A43] group-hover:text-[#0878F9] transition-colors line-clamp-2">
                  {previous.title}
                </span>
              </GlassCard>
            </Link>
          ) : (
            <Link to="/guides" className="block group">
              <GlassCard className="p-5 h-full border-[#DCE7F1] flex flex-col justify-between space-y-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0878F9]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Browse Directory</span>
                </span>
                <span className="font-display font-bold text-sm sm:text-base text-[#102A43] group-hover:text-[#0878F9] transition-colors">
                  Back to All Guides &amp; Tutorials
                </span>
              </GlassCard>
            </Link>
          )}

          {next ? (
            <Link to={`/guides/${next.slug}`} className="block group">
              <GlassCard className="p-5 h-full border-[#DCE7F1] flex flex-col justify-between space-y-2 sm:text-right sm:items-end">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0878F9]">
                  <span>Next Guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-display font-bold text-sm sm:text-base text-[#102A43] group-hover:text-[#0878F9] transition-colors line-clamp-2">
                  {next.title}
                </span>
              </GlassCard>
            </Link>
          ) : (
            <Link to="/guides" className="block group">
              <GlassCard className="p-5 h-full border-[#DCE7F1] flex flex-col justify-between space-y-2 sm:text-right sm:items-end">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#0878F9]">
                  <span>Explore More</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <span className="font-display font-bold text-sm sm:text-base text-[#102A43] group-hover:text-[#0878F9] transition-colors">
                  View All Guides &amp; Tutorials
                </span>
              </GlassCard>
            </Link>
          )}
        </div>
      </div>
    </article>
  );
};
