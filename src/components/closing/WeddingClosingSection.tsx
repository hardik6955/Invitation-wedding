import React, { useEffect, useRef, useState } from 'react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { usePerformanceTier } from '../../hooks/usePerformanceTier';
import { CalendarActionButtons } from '../shared/CalendarActionButtons';
import { RoyalClosingBackground } from './RoyalClosingBackground';
import { HeritageArchFrame } from './HeritageArchFrame';
import { RealisticFloralDecorations } from './RealisticFloralDecorations';
import { AnimatedBrassLantern } from './AnimatedBrassLantern';
import { WeddingClosingMessage } from './WeddingClosingMessage';
import { WeddingMonogram } from './WeddingMonogram';
import { WeddingDateDisplay } from './WeddingDateDisplay';
import { WeddingFooterAttribution } from './WeddingFooterAttribution';
import { HeritageBottomBorder } from './HeritageBottomBorder';
import { LotusOrnamentSvg } from '../family/LotusOrnamentSvg';
import { initClosingSectionAnimations } from './ClosingSectionAnimations';

interface WeddingClosingSectionProps {
  lang: Language;
}

/**
 * Royal Gujarati closing wedding invitation & footer chapter featuring dark silk
 * maroon ambiance, double-layer scalloped palace arch, botanical jasmine/hibiscus
 * corners, flickering brass lanterns & standing diyas, monogram, and verified calendar actions.
 */
export const WeddingClosingSection: React.FC<WeddingClosingSectionProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);
  const perf = usePerformanceTier();
  const enableMotion = !perf.reducedMotion && perf.tier !== 'lightweight';

  const { closing, couple, dateRangeDisplay, vikramSamvat } = weddingConfig;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || perf.reducedMotion) return undefined;
    return initClosingSectionAnimations(el, enableMotion);
  }, [enableMotion, perf.reducedMotion]);

  return (
    <footer
      id="closing"
      ref={sectionRef}
      aria-label={closing.heading[lang]}
      className="relative overflow-hidden bg-[#022C22] text-[#F8F6EF]"
    >
      {/* Layer 0: Deep Royal Burgundy & Crimson Silk Damask Backdrop */}
      <RoyalClosingBackground />

      {/* Layer 1: Symmetrical Scalloped Palace Heritage Arch Frame */}
      <HeritageArchFrame enableOrbit={isInView && enableMotion} />

      {/* Layer 2: Upper Jasmine Vines & Lower Hibiscus/Jasmine + Lit Standing Diyas */}
      <RealisticFloralDecorations isActive={isInView} reducedMotion={perf.reducedMotion} />

      {/* Layer 3: Pierced Antique Brass Hanging Lanterns Flanking Reading Area */}
      <AnimatedBrassLantern
        side="left"
        isActive={isInView}
        reducedMotion={perf.reducedMotion}
        className="absolute top-[116px] sm:top-[58px] md:top-[68px] left-[6px] sm:left-[28px] md:left-[56px] lg:left-[88px] xl:left-[124px] z-[8] w-[26px] sm:w-[48px] md:w-[62px] lg:w-[74px]"
      />
      <AnimatedBrassLantern
        side="right"
        isActive={isInView}
        reducedMotion={perf.reducedMotion}
        className="absolute top-[116px] sm:top-[58px] md:top-[68px] right-[6px] sm:right-[28px] md:right-[56px] lg:right-[88px] xl:right-[124px] z-[8] w-[26px] sm:w-[48px] md:w-[62px] lg:w-[74px]"
      />

      {/* Main Centered Royal Closing Invitation Stack */}
      <div className="relative z-10 mx-auto w-full max-w-[920px] px-9 sm:px-20 md:px-28 pt-12 sm:pt-14 md:pt-16 pb-32 sm:pb-36 md:pb-32 lg:pb-12 flex flex-col items-center">
        <WeddingClosingMessage
          eyebrow={closing.eyebrow[lang]}
          heading={closing.heading[lang]}
          message={closing.message[lang]}
          groomName={couple.groomShort[lang]}
          brideName={couple.brideShort[lang]}
        />

        {/* Balanced Ornamental Diamond Separator Bridging Couple Names into AP Monogram */}
        <div
          data-closing-el
          className="mt-3.5 sm:mt-4 flex items-center justify-center"
          aria-hidden="true"
        >
          <LotusOrnamentSvg
            variant="diamond"
            size="sm"
            showFlanks={true}
            className="w-40 sm:w-52 opacity-90"
          />
        </div>

        {/* Compact Personalized AP Scalloped Gold Monogram */}
        <div data-closing-monogram className="mt-3.5 sm:mt-4 mb-3.5 sm:mb-4">
          <WeddingMonogram enableShimmer={isInView && enableMotion} />
        </div>

        {/* Verified Wedding Date & Vikram Samvat */}
        <WeddingDateDisplay
          dateText={dateRangeDisplay[lang]}
          samvatText={vikramSamvat[lang]}
        />

        {/* Calendar Actions */}
        <div data-closing-actions className="mt-5 sm:mt-6 w-full sm:w-auto flex justify-center">
          <CalendarActionButtons lang={lang} align="center" />
        </div>

        {/* Balanced Family Footer Attribution */}
        <div className="mt-6 sm:mt-7 w-full">
          <WeddingFooterAttribution
            lang={lang}
            groomLabel={lang === 'gu' ? couple.groomHonorific.gu : couple.groomShort.en}
            brideLabel={lang === 'gu' ? couple.brideHonorific.gu : couple.brideShort.en}
          />
        </div>
      </div>

      {/* Continuous Bottom Antique-Gold Heritage Border (Zero Empty Space Below) */}
      <HeritageBottomBorder />
    </footer>
  );
};
