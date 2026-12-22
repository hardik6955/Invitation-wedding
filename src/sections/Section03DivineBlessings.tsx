import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { CinematicLighting } from '../components/lighting/CinematicLighting';
import { LotusOrnamentSvg } from '../components/family/LotusOrnamentSvg';
import { ShrineArchPlaque } from '../components/blessings/ShrineArchPlaque';
import { HeritageVenueFrame } from '../components/venue/HeritageVenueFrame';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

gsap.registerPlugin(ScrollTrigger);

interface Section03DivineBlessingsProps {
  lang: Language;
}

export const Section03DivineBlessings: React.FC<Section03DivineBlessingsProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const perf = usePerformanceTier();
  const enableMotion = !perf.reducedMotion && perf.tier !== 'lightweight';

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || perf.reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 80%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.from('.blessings-head > *', {
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      }).from(
        '.blessings-item',
        {
          opacity: 0,
          y: 22,
          duration: 0.72,
          stagger: 0.12,
          clearProps: 'transform,opacity',
        },
        '<0.14'
      );
    }, root);

    return () => ctx.revert();
  }, [enableMotion, perf.reducedMotion]);

  const deities = [
    {
      id: 'swaminarayan',
      invocation: weddingConfig.invocations.swaminarayan[lang],
      title: lang === 'gu' ? 'શ્રી સ્વામિનારાયણ ભગવાન' : 'Bhagwan Swaminarayan',
      webp: '/assets/illustrations/deity-swaminarayan-720.webp',
      webpSmall: '/assets/illustrations/deity-swaminarayan-420.webp',
      fallback: '/assets/illustrations/deity-swaminarayan.jpg',
      alt:
        lang === 'gu'
          ? 'શ્રી સ્વામિનારાયણ ભગવાનનું પવિત્ર ચિત્ર'
          : 'Traditional illustration of Bhagwan Swaminarayan',
      delaySec: 0,
    },
    {
      id: 'ganesha',
      invocation: weddingConfig.invocations.ganesha[lang],
      title: lang === 'gu' ? 'શ્રી ગણેશજી' : 'Lord Shri Ganesha',
      webp: '/assets/illustrations/deity-ganesha-720.webp',
      webpSmall: '/assets/illustrations/deity-ganesha-420.webp',
      fallback: '/assets/illustrations/deity-ganesha.jpg',
      alt:
        lang === 'gu'
          ? 'વિઘ્નહર્તા શ્રી ગણેશજીનું પવિત્ર ચિત્ર'
          : 'Traditional illustration of Lord Ganesha',
      delaySec: -2.2,
    },
  ];

  return (
    <section
      id="blessings"
      ref={sectionRef}
      aria-label={lang === 'gu' ? 'દૈવી આશીર્વાદ' : 'Divine Blessings'}
      className="relative bg-[#FFFBF0] paper-grain py-12 sm:py-16 lg:py-18 px-4 sm:px-8 border-b border-[#B8860B]/25 overflow-x-clip"
    >
      <CinematicLighting variant="temple-halo" />

      {/* Subtle Upper Carved Cusped Arch Outline */}
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none hidden sm:block absolute inset-x-0 top-0 w-full h-[110px] md:h-[145px] opacity-40"
        aria-hidden="true"
      >
        <path
          d="M 0 142 C 130 142 190 108 245 72 C 295 42 355 46 410 24 C 460 6 520 12 585 4 L 855 4 C 920 12 980 6 1030 24 C 1085 46 1145 42 1195 72 C 1250 108 1310 142 1440 142"
          stroke="#B8860B"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
      </svg>

      {/* Delicate Lower-Left & Mirrored Lower-Right White Jasmine Corner Sprigs */}
      <div
        className={`pointer-events-none select-none hidden sm:block absolute bottom-2 left-1 md:left-4 w-[104px] md:w-[132px] lg:w-[148px] opacity-90 -rotate-12 ${
          enableMotion ? 'animate-toran-sway origin-bottom-left' : ''
        }`}
        aria-hidden="true"
      >
        <picture>
          <source srcSet="/assets/ornaments/couple-jasmine-sprig.webp" type="image/webp" />
          <img
            src="/assets/ornaments/couple-jasmine-sprig.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(22,59,48,0.14)]"
          />
        </picture>
      </div>
      <div
        className="pointer-events-none select-none hidden sm:block absolute bottom-2 right-1 md:right-4 w-[104px] md:w-[132px] lg:w-[148px] opacity-90 -scale-x-100 rotate-12"
        aria-hidden="true"
      >
        <div className={enableMotion ? 'animate-toran-sway origin-bottom-left' : ''}>
          <picture>
            <source srcSet="/assets/ornaments/couple-jasmine-sprig.webp" type="image/webp" />
            <img
              src="/assets/ornaments/couple-jasmine-sprig.webp"
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-auto drop-shadow-[0_6px_14px_rgba(22,59,48,0.14)]"
            />
          </picture>
        </div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Heading Area Matching Sacred Shrine Composition */}
        <header className="blessings-head flex flex-col items-center text-center">
          <p className="font-gu-sans text-xs sm:text-sm font-semibold text-[#064E3B]">
            {weddingConfig.invocations.kuldevi[lang]}
          </p>
          <h2
            className="mt-1 font-gu-display font-bold text-[#163B30] leading-[1.16]"
            style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.05rem)' }}
          >
            {lang === 'gu' ? 'દૈવી આશીર્વાદ' : 'Divine Blessings'}
          </h2>
          <LotusOrnamentSvg size="md" showFlanks={true} className="w-44 sm:w-56 mt-2" />
        </header>

        {/* Dual Pointed Scalloped Temple Shrine Plaques */}
        <div className="mt-7 sm:mt-9 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-3xl mx-auto items-stretch">
          {deities.map((deity) => (
            <div key={deity.id} className="blessings-item h-full">
              <ShrineArchPlaque
                enableOrbit={enableMotion}
                orbitDelaySec={deity.delaySec}
                className="h-full"
              >
                <p className="font-gu-sans text-[11px] sm:text-xs font-semibold text-[#064E3B] mb-2">
                  {deity.invocation}
                </p>

                {/* Recessed Inner Sacred Portrait Frame */}
                <div
                  className="w-40 h-40 sm:w-44 sm:h-44 overflow-hidden border border-[#B8860B]/75 bg-gradient-to-b from-[#FFFBF0] to-[#F7F1DF] p-2 shadow-[inset_0_4px_16px_rgba(22,59,48,0.08)]"
                  style={{
                    borderTopLeftRadius: '88px',
                    borderTopRightRadius: '88px',
                    borderBottomLeftRadius: '10px',
                    borderBottomRightRadius: '10px',
                  }}
                >
                  <picture>
                    <source
                      type="image/webp"
                      srcSet={`${deity.webpSmall} 420w, ${deity.webp} 720w`}
                      sizes="(max-width: 640px) 160px, 176px"
                    />
                    <img
                      src={deity.fallback}
                      alt={deity.alt}
                      width={720}
                      height={720}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </picture>
                </div>

                <h3 className="mt-3.5 font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                  {deity.title}
                </h3>
              </ShrineArchPlaque>
            </div>
          ))}
        </div>

        {/* Bottom Cusped Heritage Shloka Banner with Centered Lotus Crest */}
        <div className="blessings-item mt-7 sm:mt-8 max-w-xl mx-auto relative pb-3">
          <HeritageVenueFrame
            enableOrbit={enableMotion}
            orbitDelaySec={-1.1}
            surfaceClassName="px-5 sm:px-8 py-4 sm:py-5 text-center"
            strokeClassName="blessings-draw-stroke"
          >
            <p className="relative z-10 font-gu-serif text-sm sm:text-base text-[#163B30] whitespace-pre-line leading-relaxed">
              {weddingConfig.invocations.mangalShloka[lang]}
            </p>
          </HeritageVenueFrame>

          {/* Centered Bottom Lotus Medallion Straddling Lower Border */}
          <div
            className="pointer-events-none absolute bottom-0.5 left-1/2 -translate-x-1/2 z-20 px-2.5 bg-[#FFFBF0] rounded-full"
            aria-hidden="true"
          >
            <LotusOrnamentSvg size="sm" showFlanks={false} />
          </div>
        </div>
      </div>
    </section>
  );
};
