import { lazy, Suspense, useState } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useAmbience } from '@/hooks/useAmbience';
import { useCompactViewport, useReducedMotion, hasWebGL } from '@/hooks/useMediaFlags';
import { usePointerRef } from '@/hooks/usePointerRef';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { CursorRipple } from '@/components/ui/CursorRipple';
import { SceneErrorBoundary } from '@/components/ui/SceneErrorBoundary';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SurfaceButton } from '@/components/ui/SurfaceButton';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Services } from '@/sections/Services';
import { Ads } from '@/sections/Ads';
import { Skills } from '@/sections/Skills';
import { Portfolio as PortfolioSection } from '@/sections/PortfolioSection';
import { Contact } from '@/sections/Contact';
import { FAQ } from '@/sections/FAQ';
import type { SceneQuality } from '@/scene/SceneCanvas';

const SceneCanvas = lazy(() => import('@/scene/SceneCanvas').then((module) => ({ default: module.SceneCanvas })));

const SECTION_IDS = ['home', 'about', 'services', 'ads', 'skills', 'portfolio', 'faq', 'contact'];
const RIPPLE_COLORS = { dark: '#a8c7e8', light: '#2f6291' } as const;

export function Portfolio() {
  const { theme } = useTheme();
  const progressRef = useScrollProgress();
  const pointerRef = usePointerRef();
  const reducedMotion = useReducedMotion();
  const compact = useCompactViewport();
  const [webgl] = useState(hasWebGL);
  const { enabled: soundOn, toggle: toggleSound } = useAmbience(progressRef);
  const activeSection = useActiveSection(SECTION_IDS);

  const quality: SceneQuality = compact ? 'low' : 'high';

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {webgl ? (
        <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
          <SceneErrorBoundary>
            <Suspense fallback={null}>
              <SceneCanvas
                progressRef={progressRef}
                pointerRef={pointerRef}
                theme={theme}
                quality={quality}
                reducedMotion={reducedMotion}
              />
            </Suspense>
          </SceneErrorBoundary>
        </div>
      ) : null}
      <CursorRipple color={RIPPLE_COLORS[theme]} />
      <SurfaceButton />
      <Header activeId={activeSection} soundOn={soundOn} onToggleSound={toggleSound} />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Ads />
        <Skills />
        <PortfolioSection />
        <FAQ />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
