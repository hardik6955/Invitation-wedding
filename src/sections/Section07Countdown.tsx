import React, { useEffect, useRef, useState } from 'react';
import { type Language } from '../config/weddingConfig';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { MuhuratDecorations } from '../components/muhurat/MuhuratDecorations';
import { MuhuratSectionHeading } from '../components/muhurat/MuhuratSectionHeading';
import { RoyalCalendarPlaque } from '../components/muhurat/RoyalCalendarPlaque';
import { LiveWeddingCountdown } from '../components/muhurat/LiveWeddingCountdown';
import { WeddingDateInformation } from '../components/muhurat/WeddingDateInformation';
import { useMuhuratAnimations } from '../components/muhurat/MuhuratAnimations';

interface Section07CountdownProps {
  lang: Language;
}

export const Section07Countdown: React.FC<Section07CountdownProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(false);
  const perf = usePerformanceTier();
  const enableMotion = isInView && !perf.reducedMotion && perf.tier !== 'lightweight';

  useMuhuratAnimations(sectionRef, {
    reducedMotion: perf.reducedMotion,
    isLightweight: perf.tier === 'lightweight',
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const obs = new IntersectionObserver(
      (entries) => setIsInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '140px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="countdown"
      ref={sectionRef}
      aria-label={lang === 'gu' ? 'શુભ લગ્ન મુહૂર્ત' : 'Shubh Lagna Muhurat'}
      className="relative overflow-x-clip bg-[#022C22] text-[#F8F6EF] pt-10 pb-14 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Royal Burgundy Vignette, Corner Palace Arches, Swinging Brass Bells, Edge Mandalas & Bottom Trim */}
      <MuhuratDecorations enableMotion={enableMotion} />

      <div className="relative z-10 max-w-[1240px] mx-auto">
        {/*
          Responsive 2-column Desktop Architecture -> Dedicated Mobile Sequence:
          Mobile (<1024px): 1. Golden Lotus & Heading -> 2. Calendar Plaque -> 3. Countdown Tiles & Buttons
          Desktop (>=1024px): Left (~38%): Calendar Plaque | Right (~62%): Heading + Countdown Tiles + Info + Buttons
        */}
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center gap-y-6 lg:gap-y-0 lg:gap-x-10 xl:gap-x-14">
          {/* Mobile Row 1 / Desktop Right-Col Top */}
          <div className="order-1 lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:self-end">
            <MuhuratSectionHeading
              heading={lang === 'gu' ? 'શુભ લગ્ન મુહૂર્ત' : 'Shubh Lagna Muhurat'}
              subtitle={
                lang === 'gu'
                  ? 'લગ્નનો શ્રેષ્ઠ અને શુભ મુહૂર્તનો પાવન દિવસ...'
                  : 'Counting down to the auspicious wedding ceremony...'
              }
            />
          </div>

          {/* Mobile Row 2 / Desktop Left-Col Full Height Vertically Centered */}
          <div className="order-2 lg:col-start-1 lg:col-span-5 lg:row-start-1 lg:row-span-2 flex justify-center">
            <RoyalCalendarPlaque lang={lang} enableMotion={enableMotion} />
          </div>

          {/* Mobile Row 3 / Desktop Right-Col Bottom */}
          <div className="order-3 lg:col-start-6 lg:col-span-7 lg:row-start-2 lg:self-start flex flex-col items-center">
            <LiveWeddingCountdown lang={lang} reducedMotion={perf.reducedMotion} />
            <WeddingDateInformation lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
};
