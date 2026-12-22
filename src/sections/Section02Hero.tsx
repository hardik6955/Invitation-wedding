import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { HangingDiya } from '../components/decorative/HangingDiya';
import { FloatingParticles } from '../components/decorative/FloatingParticles';
import { CinematicLighting } from '../components/lighting/CinematicLighting';
import { SeamlessVideo } from '../components/shared/SeamlessVideo';
import { CoupleNameLockup } from '../components/shared/WeddingAmpersand';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useIsMobileViewport } from '../hooks/useIsMobileViewport';

interface Section02HeroProps {
  lang: Language;
  envelopeOpened: boolean;
}

export const Section02Hero: React.FC<Section02HeroProps> = ({ lang, envelopeOpened }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedRef = useRef(false);
  const [heroPending, setHeroPending] = useState(true);
  const isMobileViewport = useIsMobileViewport();

  const perf = usePerformanceTier();
  const { heroFilm } = weddingConfig.media;

  // Run coordinated Hero entrance ONCE when envelope opens (zero pre-paint flash & zero replay on state/resize/scroll)
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || hasPlayedRef.current) return undefined;

    if (perf.reducedMotion) {
      hasPlayedRef.current = true;
      setHeroPending(false);
      return undefined;
    }

    if (!envelopeOpened) return undefined;

    hasPlayedRef.current = true;
    const items = gsap.utils.toArray<HTMLElement>('[data-hero-item]', root);
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      items,
      { opacity: 0, y: 14, scale: 0.985 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.68,
        stagger: 0.08,
        clearProps: 'transform,opacity',
        onStart: () => setHeroPending(false),
      }
    );

    return () => {
      if (tl.progress() < 0.98) {
        hasPlayedRef.current = false;
        tl.kill();
      }
    };
  }, [envelopeOpened, perf.reducedMotion]);

  const scrollNext = () => {
    document
      .getElementById('blessings')
      ?.scrollIntoView({ behavior: perf.reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  const videoSrc = isMobileViewport ? heroFilm.mobileMp4 : heroFilm.desktopMp4;
  const posterSrc = isMobileViewport ? heroFilm.mobilePoster : heroFilm.desktopPoster;

  return (
    <section
      id="hero"
      ref={sectionRef}
      data-hero-pending={heroPending && !perf.reducedMotion ? 'true' : 'false'}
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#022C22] text-[#F8F6EF]"
    >
      {/* Layer 0: Seamless Continuously Looping Living Wedding Film */}
      <SeamlessVideo
        src={videoSrc}
        poster={posterSrc}
        enableVideo={perf.enableVideo}
        playMode="immediate"
        preload="auto"
        className="pointer-events-none !absolute inset-0 z-0"
      />

      {/* Layer 1: Centered Radial Editorial Scrim + Top/Bottom Contrast Gradient */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse 68% 54% at 50% 52%, rgba(2, 44, 34, 0.72) 0%, rgba(2, 44, 34, 0.44) 56%, rgba(2, 44, 34, 0.68) 100%), linear-gradient(180deg, rgba(2, 44, 34, 0.56) 0%, transparent 22%, transparent 72%, rgba(2, 44, 34, 0.82) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Layer 2: Dawn Volumetric Sunlight Rays */}
      <CinematicLighting variant="volumetric-dawn" className="z-[2]" />

      <FloatingParticles count={Math.min(10, perf.particleDensity)} variant="gold" className="z-[3]" />

      {/* Hanging Brass Diyas */}
      <HangingDiya className="absolute top-0 left-3 sm:left-10 md:left-14 z-10" chainHeight={84} />
      <HangingDiya className="absolute top-0 right-3 sm:right-10 md:right-14 z-10" chainHeight={84} />

      {/* Top Spacer */}
      <div className="h-16 sm:h-20" aria-hidden="true" />

      {/* Layer 3: Pure Centered Editorial Hero Typography (Zero Overlap, Zero Extra Buttons) */}
      <div className="relative z-20 w-full max-w-3xl mx-auto px-5 sm:px-8 py-8 text-center flex flex-col items-center">
        <p
          data-hero-item
          className="font-gu-sans text-xs sm:text-sm md:text-base text-[#F5D98B] mb-3 drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
        >
          {weddingConfig.invocations.ganesha[lang]}
        </p>

        <p
          data-hero-item
          className="font-gu-display text-xl sm:text-2xl text-[#F8F6EF]/95 mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.5)]"
        >
          {lang === 'gu' ? '॥ શુભ વિવાહ ॥' : 'SHUBH VIVAH'}
        </p>

        <h1
          data-hero-item
          className="font-gu-display font-bold text-[#F8F6EF] leading-[1.18] drop-shadow-[0_6px_28px_rgba(0,0,0,0.65)]"
          style={{ fontSize: 'clamp(2.8rem, 7vw, 5.25rem)' }}
        >
          <CoupleNameLockup
            groom={weddingConfig.couple.groomShort[lang]}
            bride={weddingConfig.couple.brideShort[lang]}
            tone="on-dark"
          />
        </h1>

        <p
          data-hero-item
          className="mt-5 font-gu-serif text-lg sm:text-2xl text-[#F5D98B] font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]"
        >
          {weddingConfig.dateRangeDisplay[lang]}
        </p>

        <p
          data-hero-item
          className="mt-1.5 font-gu-sans text-[13px] sm:text-sm text-[#F8F6EF]/92 max-w-md drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
        >
          {lang === 'gu'
            ? 'રંગોલી ફાર્મ, આર.કે.સી. ઈન્ફ્રાની બાજુમાં, કઠવાડા, અમદાવાદ'
            : 'Rangoli Farm, Next to R.K.C. Infra, Kathwada, Ahmedabad'}
        </p>
      </div>

      {/* Subtle Scroll Indicator & Environmental Gradient Bridge into Section 03 Ivory */}
      <div className="relative z-20 w-full flex flex-col items-center">
        <button
          type="button"
          onClick={scrollNext}
          aria-label={lang === 'gu' ? 'નીચે સ્ક્રોલ કરો' : 'Scroll to wedding invitation'}
          className="cursor-pointer inline-flex flex-col items-center gap-1 min-h-[44px] px-4 py-2 mb-1 text-xs sm:text-sm font-gu-sans text-[#F5D98B]/95 hover:text-[#F8F6EF] transition-colors animate-float-gentle"
        >
          <span>{lang === 'gu' ? 'નીચે સ્ક્રોલ કરો' : 'Scroll Down'}</span>
          <ChevronDown className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Soft gradient dissolve into warm ivory below */}
        <div
          className="pointer-events-none h-7 sm:h-10 w-full"
          style={{
            background: 'linear-gradient(180deg, rgba(255, 251, 240, 0) 0%, rgba(255, 251, 240, 0.45) 58%, #FFFBF0 100%)',
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
};
