import React, { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { MandalaSvg } from '../components/decorative/MandalaSvg';
import { HeritageArchBackdrop } from '../components/family/HeritageArchBackdrop';
import { FamilySectionHeading } from '../components/family/FamilySectionHeading';
import { CoupleUnionPortrait } from '../components/family/CoupleUnionPortrait';
import { FamilyDetailsCard } from '../components/family/FamilyDetailsCard';
import { ExtendedFamilyDrawer } from '../components/family/ExtendedFamilyDrawer';
import { useFamilyIntroductionMotion } from '../components/family/FamilyIntroductionAnimations';

interface Section06FamiliesProps {
  lang: Language;
}

export const Section06Families: React.FC<Section06FamiliesProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [showExtended, setShowExtended] = useState(false);
  const perf = usePerformanceTier();
  const { families } = weddingConfig;

  useFamilyIntroductionMotion(sectionRef, {
    reducedMotion: perf.reducedMotion,
    isLightweight: perf.tier === 'lightweight',
  });

  // Re-sync ScrollTrigger positions cleanly whenever extended family details expand or collapse
  useEffect(() => {
    const rafId = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(rafId);
  }, [showExtended]);

  return (
    <section
      id="families"
      ref={sectionRef}
      aria-label={families.heading[lang]}
      className="relative overflow-x-clip bg-[#FFFBF0] text-[#163B30] pt-7 pb-10 sm:pt-9 sm:pb-12 lg:pt-10 lg:pb-14 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Seamless architectural paper texture, Mughal scalloped arch crest & natural floral clusters */}
      <HeritageArchBackdrop enableMotion={!perf.reducedMotion && perf.tier !== 'lightweight'} />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        {/* Lotus crest + પરિવાર પરિચય heading */}
        <FamilySectionHeading title={families.heading[lang]} />

        {/* Circular couple union portrait + jasmine botanical sprays + welcome message */}
        <CoupleUnionPortrait
          lang={lang}
          enableMotion={!perf.reducedMotion && perf.tier !== 'lightweight'}
        />

        {/* Balanced equal-height Bride & Groom family panels with subtle center mandala watermark */}
        <div className="relative mt-4 sm:mt-5 max-w-[1060px] mx-auto">
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center z-0 select-none"
            aria-hidden="true"
          >
            <MandalaSvg
              variant="on-ivory"
              animate={false}
              opacity={0.07}
              className="w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] md:w-[400px] md:h-[400px]"
            />
          </div>

          <div className="family-cards-grid relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 lg:gap-9 items-stretch">
            <FamilyDetailsCard
              side={families.brideSide}
              lang={lang}
              alignDirection="left"
              orbitDelaySec={0}
              enableOrbit={!perf.reducedMotion && perf.tier !== 'lightweight'}
            />
            <FamilyDetailsCard
              side={families.groomSide}
              lang={lang}
              alignDirection="right"
              orbitDelaySec={-2}
              enableOrbit={!perf.reducedMotion && perf.tier !== 'lightweight'}
            />
          </div>
        </div>

        {/* Toggleable Nimantrak, Mosal, Bhanej, Tahuko & Lineage */}
        <ExtendedFamilyDrawer
          lang={lang}
          isOpen={showExtended}
          onToggle={() => setShowExtended((prev) => !prev)}
          enableOrbit={!perf.reducedMotion && perf.tier !== 'lightweight'}
        />
      </div>
    </section>
  );
};
