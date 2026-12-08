/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AppLaunchModal } from './components/AppLaunchModal';
import { AppPreview, type ExtendedPreviewTab } from './components/AppPreview';
import { CTASection } from './components/CTASection';
import { FeaturesSection } from './components/FeaturesSection';
import { Footer } from './components/Footer';
import { Hero, type PreviewTabId } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { Navbar } from './components/Navbar';
import { ProblemSection } from './components/ProblemSection';
import { APP_CONFIG } from './config/appConfig';

export default function App() {
  const [previewTab, setPreviewTab] = useState<ExtendedPreviewTab>('beranda');
  const [launchModalOpen, setLaunchModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTryApp = () => {
    const trimmed = APP_CONFIG.appUrl.trim();
    if (trimmed && /^https?:\/\//i.test(trimmed)) {
      window.location.assign(trimmed);
      return;
    }
    setLaunchModalOpen(true);
  };

  const handleSelectHeroPreview = (tab: PreviewTabId) => {
    setPreviewTab(tab);
    const previewEl = document.getElementById('preview');
    if (previewEl) {
      previewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-hidden bg-[#FBF7E9] text-[#263326]">
        <Navbar onTryApp={handleTryApp} />

        <main>
          <Hero onTryApp={handleTryApp} onSelectPreview={handleSelectHeroPreview} />
          <ProblemSection />
          <AboutSection />
          <FeaturesSection />
          <HowItWorks />
          <AppPreview activeTab={previewTab} onChangeTab={setPreviewTab} />
          <CTASection onTryApp={handleTryApp} />
        </main>

        <Footer />

        <AppLaunchModal
          open={launchModalOpen}
          onClose={() => setLaunchModalOpen(false)}
          onGoToPreview={() => handleSelectHeroPreview('beranda')}
        />

        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Kembali ke atas halaman"
            className="fixed bottom-5 right-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#173F20] text-[#F5E99A] shadow-lg border border-[#FBF7E9]/20 hover:bg-[#23582f] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#477A35] focus-visible:ring-offset-2"
          >
            <ArrowUp className="h-5 w-5" aria-hidden="true" />
          </button>
        )}
      </div>
    </MotionConfig>
  );
}
