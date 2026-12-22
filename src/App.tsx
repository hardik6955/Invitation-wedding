import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig, type Language } from './config/weddingConfig';
import { Section01OpeningEnvelope } from './sections/Section01OpeningEnvelope';
import { Section02Hero } from './sections/Section02Hero';
import { Section03DivineBlessings } from './sections/Section03DivineBlessings';
import { Section04Bride } from './sections/Section04Bride';
import { Section05Groom } from './sections/Section05Groom';
import { Section06Families } from './sections/Section06Families';
import { Section07Countdown } from './sections/Section07Countdown';
import { Section08Kankotri } from './sections/Section08Kankotri';
import { Section10Memories } from './sections/Section10Memories';
import { Section11GardenInterlude } from './sections/Section11GardenInterlude';
import { Section12Venue } from './sections/Section12Venue';
import { Section13Closing } from './sections/Section13Closing';
import { useBackgroundWeddingAudio } from './hooks/useBackgroundWeddingAudio';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const lang: Language = 'gu';
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  // Headless background wedding song (starts cleanly on gesture without competing for critical LCP bandwidth)
  useBackgroundWeddingAudio({ src: weddingConfig.media.backgroundMusic });

  // Sync <html lang>, <title>, and refresh ScrollTrigger once self-hosted fonts finish metric layout
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = weddingConfig.seo.title[lang];

    let cancelled = false;
    if (typeof document !== 'undefined' && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) {
          requestAnimationFrame(() => ScrollTrigger.refresh());
        }
      });
    }
    return () => {
      cancelled = true;
    };
  }, [lang]);

  // Recalculate downstream ScrollTrigger positions & lock initial Hero arrival at y=0 without momentum overshoot
  useEffect(() => {
    if (!envelopeOpened) return undefined;

    window.scrollTo({ top: 0, behavior: 'auto' });
    const absorbMomentum = (e: Event) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    const clampScrollTop = () => {
      if (window.scrollY > 0) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('wheel', absorbMomentum, { passive: false });
    window.addEventListener('touchmove', absorbMomentum, { passive: false });
    window.addEventListener('scroll', clampScrollTop, { passive: true });

    const rafId = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      ScrollTrigger.refresh();
    });

    const releaseTimer = window.setTimeout(() => {
      window.removeEventListener('wheel', absorbMomentum);
      window.removeEventListener('touchmove', absorbMomentum);
      window.removeEventListener('scroll', clampScrollTop);
    }, 650);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(releaseTimer);
      window.removeEventListener('wheel', absorbMomentum);
      window.removeEventListener('touchmove', absorbMomentum);
      window.removeEventListener('scroll', clampScrollTop);
    };
  }, [envelopeOpened]);

  const handleOpenEnvelope = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEnvelopeOpened(true);
  };

  return (
    <div className="relative min-h-screen bg-[#FFFBF0] text-[#163B30]">
      {/* Accessible Skip Link */}
      <a
        href="#hero"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[90] focus:rounded-full focus:bg-[#FFFBF0] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#064E3B] focus:shadow-lg"
      >
        {lang === 'gu' ? 'મુખ્ય સામગ્રી પર જાઓ' : 'Skip to main content'}
      </a>

      {/* Section 01: Fullscreen Interactive Envelope Curtain */}
      <Section01OpeningEnvelope
        lang={lang}
        isOpen={envelopeOpened}
        onCompleteOpen={handleOpenEnvelope}
      />

      <main>
        <Section02Hero lang={lang} envelopeOpened={envelopeOpened} />
        <Section03DivineBlessings lang={lang} />
        <Section04Bride lang={lang} />
        <Section05Groom lang={lang} />
        <Section06Families lang={lang} />
        <Section07Countdown lang={lang} />
        <Section08Kankotri lang={lang} />
        <Section10Memories lang={lang} />
        <Section11GardenInterlude lang={lang} />
        <Section12Venue lang={lang} />
      </main>

      <Section13Closing lang={lang} />
    </div>
  );
}

export default App;
