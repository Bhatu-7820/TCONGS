import React, { useState } from 'react';
import IntroVideo from './components/IntroVideo';
import SectionTransition from './components/SectionTransition';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Capabilities from './components/Capabilities';
import Process from './components/Process';
import Showcase from './components/Showcase';
import Growth from './components/Growth';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import FloatingChatWidget from './components/FloatingChatWidget';
import './index.css';

export default function App() {
  const [introFinished, setIntroFinished] = useState(false);
  const [navTransition, setNavTransition] = useState({ active: false, targetName: '' });
  const [selectedServiceId, setSelectedServiceId] = useState(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSectionNavigate = (id, name) => {
    setNavTransition({ active: true, targetName: name });
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        setNavTransition({ active: false, targetName: '' });
      }, 250);
    }, 200);
  };

  const handleSelectService = (serviceId) => {
    setSelectedServiceId(serviceId);
  };

  return (
    <div className="studio-app-root">
      {/* 0. Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* 1. MP4 Metal Door Video + TCONGS Logo Intro */}
      <IntroVideo onComplete={() => setIntroFinished(true)} />

      {/* 2. Internal Navigation Link Transition */}
      <SectionTransition active={navTransition.active} targetName={navTransition.targetName} />

      {/* 3. Sleek Custom Desktop Cursor */}
      <CustomCursor />

      {/* 4. Sticky Header Navbar with Solutions Mega Menu */}
      <Navbar
        onOpenContact={scrollToContact}
        onSectionNavigate={handleSectionNavigate}
        onSelectService={handleSelectService}
      />

      {/* 5. HERO — Dark Charcoal (#0A0D12) */}
      <Hero onOpenContact={scrollToContact} />

      {/* 6. SERVICES — Warm Off-White (#F4F2ED) */}
      <Services onOpenContact={scrollToContact} selectedServiceId={selectedServiceId} />

      {/* 7. ABOUT — Soft Gray (#EAE8E3) */}
      <About onOpenContact={scrollToContact} />

      {/* 8. CAPABILITIES — Deep Cobalt Blue (#0F1B38) */}
      <Capabilities />

      {/* 9. PROCESS — Pure Off-White (#FFFFFF) */}
      <Process />

      {/* 10. SHOWCASE — Image-Led Contrast Showcase */}
      <Showcase onOpenContact={scrollToContact} />

      {/* 11. GROWTH — Minimal Neutral Typographic Banner (#F4F2ED) */}
      <Growth />

      {/* 12. FAQ — Dark Charcoal (#0A0D12) */}
      <FAQ />

      {/* 13. CTA — Deep Black (#030508) */}
      <CTA />

      {/* 14. FOOTER */}
      <Footer />

      {/* 15. FLOATING LIVE CHAT WIDGET */}
      <FloatingChatWidget onOpenContact={scrollToContact} />
    </div>
  );
}
