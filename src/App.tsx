import { useState, lazy, Suspense } from 'react';
import { Router, useRouter } from './router/Router';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { FloatingContact } from './components/layout/FloatingContact';
import { IntroVideo } from './components/layout/IntroVideo';
import { MobileBottomNav } from './components/layout/MobileBottomNav';

// Core Primary Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ContactPage } from './pages/ContactPage';

// Lazy-loaded Secondary & Content Hub Pages (keeps initial homepage bundle fast)
const GuidesPage = lazy(() =>
  import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage }))
);
const GuideDetailPage = lazy(() =>
  import('./pages/GuideDetailPage').then((m) => ({ default: m.GuideDetailPage }))
);
const ProcessPage = lazy(() =>
  import('./pages/ProcessPage').then((m) => ({ default: m.ProcessPage }))
);
const TechStackPage = lazy(() =>
  import('./pages/TechStackPage').then((m) => ({ default: m.TechStackPage }))
);
const FounderPage = lazy(() =>
  import('./pages/FounderPage').then((m) => ({ default: m.FounderPage }))
);
const PricingPage = lazy(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="flex-1 flex items-center justify-center py-24 px-4">
      <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-white border border-[#DCE7F1] shadow-xs text-xs font-mono text-[#526477]">
        <span className="w-2.5 h-2.5 rounded-full bg-[#0878F9] animate-ping" />
        <span>Loading page...</span>
      </div>
    </div>
  );
}

function AppContent() {
  const { currentPath } = useRouter();
  const [introCompleted, setIntroCompleted] = useState(() => {
    try {
      return sessionStorage.getItem('raj_tech_intro_played_session') === 'true';
    } catch {
      return true;
    }
  });

  const renderActiveRoute = () => {
    if (currentPath.startsWith('/guides/')) {
      const slug = currentPath.slice('/guides/'.length).split('/')[0];
      return slug ? <GuideDetailPage slug={slug} /> : <GuidesPage />;
    }

    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/services':
        return <ServicesPage />;
      case '/projects':
        return <ProjectsPage />;
      case '/guides':
        return <GuidesPage />;
      case '/process':
        return <ProcessPage />;
      case '/tech-stack':
        return <TechStackPage />;
      case '/founder':
        return <FounderPage />;
      case '/pricing':
        return <PricingPage />;
      case '/contact':
        return <ContactPage />;
      case '/privacy-policy':
        return <PrivacyPolicyPage />;
      case '/terms':
        return <TermsPage />;
      default:
        return <NotFoundPage />;
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-[#F4F8FC] text-[#102A43] overflow-x-hidden pb-16 md:pb-0">
      {/* 1. Intro Video Experience (Plays on first visit of browser session) */}
      {!introCompleted && (
        <IntroVideo onComplete={() => setIntroCompleted(true)} />
      )}

      {/* 2. Main Navigation Bar */}
      <Navbar />

      {/* 3. Active Page Route Container */}
      <main className="flex-1 flex flex-col">
        <Suspense fallback={<RouteLoadingFallback />}>
          {renderActiveRoute()}
        </Suspense>
      </main>

      {/* 4. Shared Footer */}
      <Footer />

      {/* 5. Floating Quick Contact Shortcut */}
      <FloatingContact />

      {/* 6. Mobile Bottom Navigation Bar (Mobile only) */}
      <MobileBottomNav />
    </div>
  );
}

export function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
