import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { OrnamentalDivider } from '../components/decorative/OrnamentalDivider';
import { MandalaSvg } from '../components/decorative/MandalaSvg';
import { CoupleNameLockup } from '../components/shared/WeddingAmpersand';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

gsap.registerPlugin(ScrollTrigger);

interface Section11GardenInterludeProps {
  lang: Language;
}

const FLOATING_SPARKS = [
  { left: '12%', top: '76%', delay: '0s', dur: '7.5s', size: 5 },
  { left: '24%', top: '62%', delay: '1.4s', dur: '8.8s', size: 4 },
  { left: '38%', top: '82%', delay: '2.6s', dur: '7.2s', size: 6 },
  { left: '63%', top: '78%', delay: '0.8s', dur: '8.4s', size: 5 },
  { left: '77%', top: '66%', delay: '2.1s', dur: '7.9s', size: 4 },
  { left: '88%', top: '80%', delay: '3.2s', dur: '8.6s', size: 5 },
];

export const Section11GardenInterlude: React.FC<Section11GardenInterludeProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const perf = usePerformanceTier();
  const enableMotion = isInView && !perf.reducedMotion && perf.tier !== 'lightweight';

  const { couple } = weddingConfig;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => setIsInView(entries.some((entry) => entry.isIntersecting)),
      { rootMargin: '140px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || perf.reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-garden-reveal]', {
        opacity: 0,
        y: 16,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: root,
          start: 'top 84%',
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, [perf.reducedMotion]);

  return (
    <section
      id="garden"
      ref={sectionRef}
      aria-label={lang === 'gu' ? 'મંગલ સાનિધ્ય' : 'Sacred Union Interlude'}
      className="relative overflow-hidden bg-[#022C22] maroon-velvet text-[#F8F6EF] py-12 sm:py-16 lg:py-18 px-5 sm:px-8 border-y border-[#D4AF37]/35"
    >
      {/* Subtle Top & Bottom Interior Antique Gold Hairlines */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1.5 h-[1px] bg-gradient-to-r from-transparent via-[#F5D98B]/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-1.5 h-[1px] bg-gradient-to-r from-transparent via-[#F5D98B]/45 to-transparent"
        aria-hidden="true"
      />

      {/* Ambient Center Radial Warm Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 64% 68% at 50% 50%, rgba(11, 107, 80, 0.34) 0%, rgba(2, 44, 34, 0) 74%)',
        }}
        aria-hidden="true"
      />

      {/* Continuous Rotating Dual Mandalas Flanking Center & Left/Right */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
        aria-hidden="true"
      >
        <div className={enableMotion ? 'animate-mandala-outer' : ''}>
          <MandalaSvg
            variant="on-maroon"
            animate={false}
            opacity={0.13}
            className="w-[300px] h-[300px] sm:w-[420px] sm:h-[420px]"
          />
        </div>
      </div>

      <div
        className="pointer-events-none hidden md:block absolute -left-24 top-1/2 -translate-y-1/2 select-none"
        aria-hidden="true"
      >
        <div className={enableMotion ? 'animate-mandala-mid' : ''}>
          <MandalaSvg
            variant="on-maroon"
            animate={false}
            opacity={0.14}
            className="w-[260px] h-[260px]"
          />
        </div>
      </div>

      <div
        className="pointer-events-none hidden md:block absolute -right-24 top-1/2 -translate-y-1/2 select-none"
        aria-hidden="true"
      >
        <div className={enableMotion ? 'animate-mandala-mid' : ''}>
          <MandalaSvg
            variant="on-maroon"
            animate={false}
            opacity={0.14}
            className="w-[260px] h-[260px]"
          />
        </div>
      </div>

      {/* Continuous Drifting Golden Diya Sparks */}
      {enableMotion && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          {FLOATING_SPARKS.map((spark, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-[#F5D98B]/75 shadow-[0_0_8px_rgba(245,217,139,0.7)]"
              style={{
                left: spark.left,
                top: spark.top,
                width: `${spark.size}px`,
                height: `${spark.size}px`,
                animation: `float-gentle ${spark.dur} ease-in-out ${spark.delay} infinite`,
              }}
            />
          ))}
        </div>
      )}

      {/* Editorial Blessing & Prelude Copy */}
      <div className="relative z-10 max-w-2xl mx-auto text-center px-2 sm:px-4">
        <p
          data-garden-reveal
          className="font-gu-sans text-xs sm:text-sm font-semibold text-[#F5D98B]"
        >
          {lang === 'gu' ? '॥ મંગલ સાનિધ્ય ॥' : 'SACRED BLESSINGS'}
        </p>

        <h2
          data-garden-reveal
          className="mt-2 font-gu-display font-bold text-[#F8F6EF] leading-[1.25]"
          style={{ fontSize: 'clamp(1.55rem, 3.2vw, 2.4rem)' }}
        >
          {lang === 'gu'
            ? 'ફૂલો, દીવાઓ અને મંગળ મંત્રોની સાક્ષીએ...'
            : 'Beneath Floral Garlands & Sacred Mantras'}
        </h2>

        <div data-garden-reveal>
          <OrnamentalDivider tone="ivory" className="!my-3 sm:!my-3.5 opacity-90" />
        </div>

        <p
          data-garden-reveal
          className="font-gu-serif text-sm sm:text-lg text-[#F8F6EF]/95 leading-[1.75] max-w-xl mx-auto"
        >
          {lang === 'gu' ? (
            <>
              ગલગોટાના તોરણ અને શરણાઈના મધુર સૂર વચ્ચે જ્યાં{' '}
              <CoupleNameLockup
                groom={couple.groomShort.gu}
                bride={couple.brideShort.gu}
                tone="on-dark"
                size="compact"
                className="mx-0.5 font-semibold text-[#F8F6EF]"
              />{' '}
              સાત જન્મના પવિત્ર બંધનમાં જોડાશે.
            </>
          ) : (
            'Where floral garlands, sacred chants, and ancestral blessings unite Hardik & Vandana in lifelong harmony.'
          )}
        </p>
      </div>
    </section>
  );
};
