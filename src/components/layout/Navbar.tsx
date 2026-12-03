import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Phone, MessageSquare, BookOpen } from 'lucide-react';
import { Link, useRouter } from '../../router/Router';
import { SITE_CONFIG } from '../../config/siteConfig';
import logoImg from '../../assets/Raj_Tech_Logo.png';

export const Navbar: React.FC = () => {
  const { currentPath, isActive } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [currentPath]);

  const desktopNavLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects', path: '/projects' },
    { name: 'Guides', path: '/guides', highlight: true },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ];

  const mobileNavLinks = [
    { name: 'Home', path: '/' },
    { name: 'About RajTechIT', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Projects & Apps', path: '/projects' },
    { name: 'Guides & Tutorials', path: '/guides', highlight: true },
    { name: '7-Step Process', path: '/process' },
    { name: 'Tech Stack', path: '/tech-stack' },
    { name: 'Meet Founder', path: '/founder' },
    { name: 'Pricing (INR)', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms & Conditions', path: '/terms' },
  ];

  return (
    <header
      className={`sticky top-0 inset-x-0 z-40 transition-all duration-300 bg-[#EAF6FF] border-b border-[#BFDBFE] ${
        isScrolled
          ? 'shadow-[0_4px_20px_rgba(8,120,249,0.08)]'
          : 'shadow-[0_2px_10px_rgba(8,120,249,0.04)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2 min-[380px]:px-3 sm:px-6 lg:px-8 h-16 sm:h-18 lg:h-20">
        {/* DESKTOP NAVBAR (lg and up) */}
        <div className="hidden lg:flex items-center justify-between gap-4 xl:gap-6 h-full">
          {/* Logo on Left */}
          <Link
            to="/"
            className="h-full px-3 xl:px-4 bg-white flex items-center shrink-0 focus:outline-none"
            aria-label={`${SITE_CONFIG.SITE_NAME} Home`}
          >
            <img
              src={logoImg}
              alt={SITE_CONFIG.SITE_NAME}
              className="h-full w-auto object-contain block"
            />
          </Link>

          {/* Navigation Links in Center */}
          <nav className="flex items-center gap-1 xl:gap-1.5" aria-label="Main Navigation">
            {desktopNavLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`inline-flex items-center gap-1.5 px-3 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold rounded-lg transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'bg-white text-[#0878F9] font-bold border border-[#BFDBFE] shadow-xs'
                      : 'text-[#102A43] hover:text-[#0878F9] hover:bg-white/80'
                  }`}
                >
                  {link.highlight && <BookOpen className="w-3.5 h-3.5 text-[#0878F9]" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Side: Phone Hotline & Start Project Button */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${SITE_CONFIG.CONTACT_PHONE_RAW}`}
              className="flex items-center gap-2 text-xs font-mono font-medium text-[#102A43] hover:text-[#0878F9] bg-white hover:bg-white/90 px-3 py-2.5 rounded-xl border border-[#BFDBFE] shadow-xs transition-all whitespace-nowrap"
              title={`Call ${SITE_CONFIG.SITE_NAME} directly: ${SITE_CONFIG.CONTACT_PHONE_RAW}`}
            >
              <Phone className="w-3.5 h-3.5 text-[#0878F9]" />
              <span className="hidden xl:inline">{SITE_CONFIG.CONTACT_PHONE}</span>
              <span className="xl:hidden">Call</span>
            </a>

            <Link
              to="/contact"
              className="clay-btn-primary inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-xl text-xs xl:text-sm font-bold tracking-wide transition-all duration-300 shadow-md whitespace-nowrap"
            >
              <span>Start Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* MOBILE NAVBAR (< lg) */}
        <div className="lg:hidden flex items-center justify-between w-full h-full gap-1 min-[380px]:gap-2 sm:gap-4">
          <div className="flex items-center justify-start shrink-0">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 min-[380px]:p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-white border border-[#BFDBFE] text-[#102A43] hover:text-[#0878F9] hover:bg-white/90 focus:outline-none transition-colors cursor-pointer shadow-xs"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              ) : (
                <Menu className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
              )}
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center min-w-0 h-full">
            <Link
              to="/"
              className="h-full px-2 min-[380px]:px-3 bg-white flex items-center justify-center focus:outline-none shrink-0"
              aria-label={`${SITE_CONFIG.SITE_NAME} Home`}
            >
              <img
                src={logoImg}
                alt={SITE_CONFIG.SITE_NAME}
                className="h-7 min-[360px]:h-8 min-[390px]:h-9 sm:h-11 w-auto max-w-[110px] min-[360px]:max-w-[125px] min-[390px]:max-w-[145px] sm:max-w-[185px] object-contain block"
              />
            </Link>
          </div>

          <div className="flex items-center justify-end gap-1 min-[380px]:gap-1.5 sm:gap-2 shrink-0">
            <a
              href={`tel:${SITE_CONFIG.CONTACT_PHONE_RAW}`}
              aria-label={`Call ${SITE_CONFIG.SITE_NAME} at ${SITE_CONFIG.CONTACT_PHONE_RAW}`}
              className="p-1.5 min-[380px]:p-2 sm:p-2.5 rounded-lg sm:rounded-xl bg-white hover:bg-white/90 text-[#0878F9] border border-[#BFDBFE] transition-colors shadow-xs shrink-0 flex items-center justify-center"
              title={`Call ${SITE_CONFIG.SITE_NAME}: ${SITE_CONFIG.CONTACT_PHONE_RAW}`}
            >
              <Phone className="w-3.5 h-3.5 min-[380px]:w-4 min-[380px]:h-4 sm:w-4.5 sm:h-4.5 text-[#0878F9]" />
            </a>

            <Link
              to="/contact"
              className="clay-btn-primary flex items-center justify-center px-2 min-[360px]:px-2.5 min-[390px]:px-3.5 sm:px-4 py-1.5 min-[380px]:py-2 sm:py-2.5 rounded-lg sm:rounded-xl text-[10px] min-[360px]:text-[11px] min-[390px]:text-xs font-bold tracking-tight sm:tracking-wide shrink-0 shadow-xs whitespace-nowrap"
            >
              <span>Start Project</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#EAF6FF] border-b border-[#BFDBFE] px-4 pt-3 pb-6 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="mb-3.5">
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="clay-btn-primary flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold text-center w-full shadow-md"
            >
              <span>Start Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-1" aria-label="Mobile Navigation">
            {mobileNavLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    active
                      ? 'bg-white text-[#0878F9] border border-[#BFDBFE] shadow-xs font-bold'
                      : 'text-[#102A43] hover:bg-white/80 hover:text-[#0878F9]'
                  }`}
                >
                  {link.highlight && <BookOpen className="w-4 h-4 text-[#0878F9] shrink-0" />}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 mt-3 border-t border-[#BFDBFE] flex flex-col sm:flex-row gap-2.5">
            <a
              href={`tel:${SITE_CONFIG.CONTACT_PHONE_RAW}`}
              className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-[#BFDBFE] text-xs font-mono font-medium text-[#102A43] hover:bg-white/90 transition-colors shadow-xs"
            >
              <Phone className="w-4 h-4 text-[#0878F9]" />
              <span>Call: {SITE_CONFIG.CONTACT_PHONE_RAW}</span>
            </a>

            <a
              href={SITE_CONFIG.WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center gap-3 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono font-semibold text-emerald-800 hover:bg-emerald-100/60 transition-colors shadow-xs"
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp: {SITE_CONFIG.CONTACT_PHONE_RAW}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
