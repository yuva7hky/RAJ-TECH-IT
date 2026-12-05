import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Monitor, Sparkles, CheckCircle2, Globe, Film, Mic, Lock } from 'lucide-react';
import { PROJECTS_DATA, type ProjectItem, type ProjectBadgeType } from '../../data/projects';
import { GlassCard } from '../UI/GlassCard';
import { Button } from '../UI/Button';

const TYPE_FILTERS: Array<'All' | ProjectBadgeType> = [
  'All',
  'Web App',
  'Client Demo',
  'Freelance Project',
];

function getBadgeStyle(projectType: ProjectBadgeType): string {
  switch (projectType) {
    case 'Web App':
      return 'text-cyan-700 bg-cyan-50 border-cyan-200';
    case 'Client Demo':
      return 'text-indigo-700 bg-indigo-50 border-indigo-200';
    case 'Freelance Project':
    default:
      return 'text-[#0878F9] bg-blue-50 border-blue-200';
  }
}

export const FeaturedProjects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectBadgeType>('All');

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.projectType === activeFilter);

  return (
    <section id="projects" className="relative py-16 sm:py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#0878F9] font-mono text-xs font-semibold">
            <Monitor className="w-3.5 h-3.5" />
            <span>Apps, Subdomains &amp; Client Showcase</span>
          </div>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#102A43]">
            Web Apps, Demos &amp; <span className="text-gradient-blue">Client Projects</span>
          </h1>
          <p className="text-[#526477] text-sm sm:text-base leading-relaxed">
            Explore live interactive web applications hosted on{' '}
            <code className="font-mono text-[#0878F9] bg-blue-50 px-1.5 py-0.5 rounded">
              *.rajtechit.in
            </code>{' '}
            subdomains, custom client builds, and production-ready demos.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {TYPE_FILTERS.map((filter) => {
            const count =
              filter === 'All'
                ? PROJECTS_DATA.length
                : PROJECTS_DATA.filter((p) => p.projectType === filter).length;
            return (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 sm:px-5 py-2 rounded-xl text-xs font-mono font-bold transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  activeFilter === filter
                    ? 'clay-btn-primary'
                    : 'bg-white text-[#526477] border border-[#DCE7F1] hover:text-[#0878F9] hover:bg-[#F8FAFD]'
                }`}
              >
                <span>{filter}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    activeFilter === filter ? 'bg-white/20 text-white' : 'bg-[#F4F8FC] text-[#526477]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Real Projects Cards Stack */}
        <div className="space-y-10 sm:space-y-12">
          {filteredProjects.map((project: ProjectItem, idx: number) => {
            const primaryCtaText =
              project.ctaLabel ||
              (project.projectType === 'Web App' ? 'Launch Web App' : 'Visit Live Website');

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.08, 0.25) }}
              >
                <GlassCard className="p-6 sm:p-8 lg:p-10 border-[#DCE7F1] group shadow-[0_4px_20px_rgba(16,42,67,0.04)] hover:shadow-[0_12px_32px_rgba(8,120,249,0.08)] transition-all">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                    {/* Left Column: Project Info & Badges (6 Cols) */}
                    <div className="lg:col-span-6 space-y-5 order-2 lg:order-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xs font-mono border px-3.5 py-1 rounded-full uppercase tracking-wider font-bold ${getBadgeStyle(
                            project.projectType
                          )}`}
                        >
                          {project.badgeLabel || project.projectType}
                        </span>
                        <span className="text-xs font-mono text-[#526477] bg-[#F8FAFD] border border-[#DCE7F1] px-3 py-1 rounded-full font-semibold">
                          {project.category}
                        </span>
                        <span className="text-[11px] font-mono text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200 font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                          LIVE
                        </span>
                      </div>

                      <div>
                        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#102A43] mb-1 group-hover:text-[#0878F9] transition-colors">
                          {project.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#06B6D4] font-mono font-semibold">
                          {project.subtitle}
                        </p>
                      </div>

                      {project.subdomainBadge && (
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-mono text-[#0878F9] font-semibold">
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                          <span>Subdomain: {project.subdomainBadge}</span>
                        </div>
                      )}

                      <p className="text-[#526477] text-xs sm:text-sm leading-relaxed">
                        {project.description}
                      </p>

                      {/* Technology Badges */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-mono text-[#102A43] bg-[#F4F8FC] px-3 py-1 rounded-lg border border-[#DCE7F1] shadow-xs font-medium"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Metrics Bar */}
                      <div className="grid grid-cols-3 gap-3 sm:gap-4 p-3.5 sm:p-4 rounded-xl bg-[#F8FAFD] border border-[#DCE7F1] text-center">
                        {project.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-display font-black text-base sm:text-lg text-[#0878F9]">
                              {m.value}
                            </div>
                            <div className="text-[10px] text-[#526477] uppercase tracking-wider font-semibold">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Primary Action Buttons */}
                      <div className="pt-2 flex flex-wrap items-center gap-4">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block"
                        >
                          <Button size="md" icon={<ExternalLink className="w-4 h-4" />}>
                            {primaryCtaText}
                          </Button>
                        </a>

                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-mono font-bold text-[#0878F9] hover:underline inline-flex items-center gap-1"
                        >
                          <span>Open Site</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Right Column: Screenshot Preview OR Visual Landing Card OR Interactive Code Snippet (6 Cols) */}
                    <div className="lg:col-span-6 relative order-1 lg:order-2">
                      <div className="rounded-2xl bg-[#F8FAFD] border border-[#DCE7F1] p-2.5 sm:p-3.5 shadow-md overflow-hidden group-hover:scale-[1.01] transition-transform duration-300">
                        {/* Browser Top Navigation Header */}
                        <div className="px-3.5 py-2.5 bg-white rounded-xl border border-[#E2EBF4] flex items-center justify-between shadow-xs mb-3">
                          <div className="flex items-center gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                          </div>
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[11px] font-mono text-[#0878F9] font-semibold truncate max-w-[190px] sm:max-w-[260px] hover:underline flex items-center gap-1"
                            title="Open live website in new tab"
                          >
                            <span>{project.liveUrl.replace('https://', '').replace(/\/$/, '')}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                          <Sparkles className="w-3.5 h-3.5 text-[#0878F9]" />
                        </div>

                        {/* Display Mode: Screenshot vs Rich Visual Preview vs Code Snippet */}
                        {project.previewImage ? (
                          <div className="space-y-3">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`block relative rounded-xl overflow-hidden bg-slate-900/5 border border-[#E2EBF4] group/img cursor-pointer ${
                                project.imageFit === 'cover-top' ? 'p-0' : 'p-2 sm:p-3'
                              }`}
                              title={`Open ${project.title} live website`}
                            >
                              <img
                                src={project.previewImage}
                                alt={project.imageAlt || project.title}
                                loading="lazy"
                                className={
                                  project.imageFit === 'cover-top'
                                    ? 'w-full h-[320px] sm:h-[380px] object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.02]'
                                    : 'w-auto h-auto max-h-[380px] sm:max-h-[460px] max-w-full rounded-lg shadow-sm object-contain mx-auto transition-transform duration-300 group-hover/img:scale-[1.02]'
                                }
                              />
                              <div className="absolute inset-0 bg-[#0878F9]/10 opacity-0 group-hover/img:opacity-100 transition-opacity duration-200 flex items-center justify-center rounded-xl">
                                <span className="bg-white/95 text-[#0878F9] font-mono text-xs font-bold px-3.5 py-2 rounded-full shadow-lg border border-blue-100 flex items-center gap-2">
                                  <span>{primaryCtaText}</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </a>

                            <div className="p-3 rounded-xl bg-white border border-[#DCE7F1] flex items-center justify-between">
                              <span className="text-[11px] text-[#526477] flex items-center gap-2 font-mono">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Live Production Storefront
                              </span>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-[#0878F9] font-bold font-mono hover:underline flex items-center gap-1"
                              >
                                <span>Open Site</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ) : project.visualPreview ? (
                          <div className="space-y-3">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block relative rounded-xl overflow-hidden bg-gradient-to-br from-[#1A0B16] via-[#2D0E22] to-[#120714] border border-rose-900/40 p-6 sm:p-8 text-white shadow-inner group/cinema"
                              title={`Launch ${project.title} at ${project.liveUrl}`}
                            >
                              <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-rose-500/20 blur-2xl pointer-events-none" />
                              <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-amber-400/15 blur-2xl pointer-events-none" />

                              <div className="relative z-10 space-y-5 text-center">
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-200 text-[10px] font-mono font-bold tracking-wider uppercase">
                                  <Film className="w-3.5 h-3.5 text-amber-300" />
                                  <span>{project.visualPreview.badge}</span>
                                </div>

                                <div className="space-y-2">
                                  <div className="font-display font-black text-2xl sm:text-3xl tracking-tight text-white">
                                    {project.title}
                                  </div>
                                  <div className="text-sm sm:text-base font-semibold text-amber-200">
                                    {project.visualPreview.headline}
                                  </div>
                                  <p className="text-xs text-rose-100/80 max-w-md mx-auto leading-relaxed">
                                    {project.visualPreview.subheadline}
                                  </p>
                                </div>

                                {/* Plush Velvet Cinema Seat Visual Motif */}
                                <div className="flex items-center justify-center gap-3 pt-1">
                                  <div className="px-3 py-2 rounded-xl bg-rose-900/60 border border-rose-400/30 text-[11px] font-mono text-rose-100 flex items-center gap-1.5">
                                    <Mic className="w-3.5 h-3.5 text-amber-300" />
                                    <span>P2P Voice</span>
                                  </div>
                                  <div className="px-3 py-2 rounded-xl bg-rose-900/60 border border-rose-400/30 text-[11px] font-mono text-rose-100 flex items-center gap-1.5">
                                    <Lock className="w-3.5 h-3.5 text-amber-300" />
                                    <span>Private Room</span>
                                  </div>
                                </div>

                                <div className="flex flex-wrap justify-center gap-2 pt-1">
                                  {project.visualPreview.highlights.map((item) => (
                                    <span
                                      key={item}
                                      className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-rose-100"
                                    >
                                      {item}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            </a>

                            <div className="p-3 rounded-xl bg-white border border-[#DCE7F1] flex items-center justify-between">
                              <span className="text-[11px] text-[#526477] flex items-center gap-2 font-mono">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                {project.visualPreview.footerLabel}
                              </span>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-[#0878F9] font-bold font-mono hover:underline flex items-center gap-1"
                              >
                                <span>Open Site</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 sm:p-5 font-mono text-xs text-[#102A43] bg-gradient-to-br from-blue-50/40 via-white to-cyan-50/30 rounded-xl border border-[#E2EBF4] flex flex-col justify-between gap-4">
                            <div className="p-4 rounded-xl bg-white border border-[#DCE7F1] shadow-xs">
                              <div className="text-[10px] text-[#0878F9] font-bold mb-1.5 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                                <span>Verified Production Architecture</span>
                              </div>
                              <pre className="text-[11px] text-[#102A43] overflow-x-auto leading-relaxed">
                                {project.codeSnippet}
                              </pre>
                            </div>

                            <div className="p-3 rounded-xl bg-white border border-[#DCE7F1] flex items-center justify-between">
                              <span className="text-[11px] text-[#526477] flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                {project.subdomainBadge
                                  ? `Subdomain Route: ${project.subdomainBadge}`
                                  : 'Active Vercel / Netlify Edge Cluster'}
                              </span>
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[11px] text-[#0878F9] font-bold hover:underline flex items-center gap-1"
                              >
                                <span>Open Site</span>
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
