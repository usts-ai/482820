import React from 'react';
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { SiteHeader } from '../components/SiteHeader';
import { Hero } from '../components/Hero';
import { TrustStrip } from '../components/TrustStrip';
import { EstimationShowcase } from '../components/EstimationShowcase';
import { AdvisorsShowcase } from '../components/AdvisorsShowcase';
import { ProcessShowcase } from '../components/ProcessShowcase';
import { InsightsShowcase } from '../components/InsightsShowcase';
import { CTASection } from '../components/CTASection';
import { SiteFooter } from '../components/SiteFooter';
import { ScrollProgress } from '../components/ScrollProgress';
import { CursorGlow } from '../components/CursorGlow';

export function HomePage() {
  const reduced = useReducedMotion();

  return (
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
      <div className="min-h-screen bg-[#050A14] text-white selection:bg-[#00AEEF]/30 selection:text-white">
        <CursorGlow />
        <ScrollProgress />
        <SiteHeader />

        <main className="relative">
          <Hero />
          <TrustStrip />
          <EstimationShowcase />
          <AdvisorsShowcase />
          <ProcessShowcase />
          <InsightsShowcase />
          <CTASection />
        </main>

        <SiteFooter />
      </div>
    </MotionConfig>
  );
}

