import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { type Language } from '../../config/weddingConfig';
import { usePerformanceTier } from '../../hooks/usePerformanceTier';
import { useVenueActions } from '../../hooks/useVenueActions';
import { VenueSectionHeading } from './VenueSectionHeading';
import { VenueInformationPanel } from './VenueInformationPanel';
import { InteractiveVenueMap } from './InteractiveVenueMap';
import { ExpandedMapDialog } from './ExpandedMapDialog';

gsap.registerPlugin(ScrollTrigger);

interface WeddingVenueSectionProps {
  lang: Language;
}

/**
 * Modular royal Gujarati Wedding Venue chapter (`લગ્ન સ્થળ`).
 * Desktop renders a compact 40/60 editorial showcase (VenueInformationPanel +
 * InteractiveVenueMap) inside custom SVG heritage frames; mobile stacks
 * cleanly (Heading -> Info & Actions -> Interactive Map + Expand modal trigger).
 */
export const WeddingVenueSection: React.FC<WeddingVenueSectionProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const expandBtnRef = useRef<HTMLButtonElement | null>(null);
  const [mapExpanded, setMapExpanded] = useState(false);

  const perf = usePerformanceTier();
  const enableMotion = !perf.reducedMotion && perf.tier !== 'lightweight';
  const {
    venue,
    locationCopied,
    addressCopied,
    feedback,
    handleShareLocation,
    handleCopyAddress,
  } = useVenueActions(lang);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || perf.reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top 82%',
          once: true,
        },
        defaults: { ease: 'power3.out' },
      });

      tl.from('.venue-heading-group > *', {
        opacity: 0,
        y: 16,
        duration: 0.65,
        stagger: 0.08,
        clearProps: 'transform,opacity',
      })
        .from(
          '.venue-info-panel',
          {
            opacity: 0,
            y: 18,
            duration: 0.72,
            clearProps: 'transform,opacity',
          },
          '<0.14'
        )
        .fromTo(
          '.venue-map-shell',
          {
            opacity: 0,
            y: 14,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '<0.1'
        );

      tl.from(
        '.venue-action-btn',
        {
          opacity: 0,
          y: 10,
          duration: 0.45,
          stagger: 0.07,
          clearProps: 'transform,opacity',
        },
        '<0.18'
      );
    }, root);

    return () => ctx.revert();
  }, [enableMotion, perf.reducedMotion]);

  return (
    <section
      id="venue"
      ref={sectionRef}
      aria-label={venue.heading[lang]}
      className="relative overflow-x-clip bg-[#FFFBF0] paper-grain text-[#163B30] py-14 sm:py-16 lg:py-20 px-4 sm:px-8 md:px-12 lg:px-16"
    >
      {/* Subtle top feather transitioning seamlessly from preceding cinema interlude */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-8"
        style={{
          background: 'linear-gradient(180deg, rgba(184,134,11,0.08) 0%, rgba(255,251,240,0) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px]">
        <VenueSectionHeading eyebrow={venue.eyebrow[lang]} heading={venue.heading[lang]} />

        {/* Balanced ~40% Info Panel + ~60% Interactive Map Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 lg:gap-7 items-stretch">
          <div className="lg:col-span-5">
            <VenueInformationPanel
              lang={lang}
              enableOrbit={enableMotion}
              locationCopied={locationCopied}
              addressCopied={addressCopied}
              feedback={feedback}
              onShareLocation={handleShareLocation}
              onCopyAddress={handleCopyAddress}
            />
          </div>

          <div className="lg:col-span-7">
            <InteractiveVenueMap
              lang={lang}
              enableOrbit={enableMotion}
              onExpand={() => setMapExpanded(true)}
              expandBtnRef={expandBtnRef}
            />
          </div>
        </div>
      </div>

      <ExpandedMapDialog
        lang={lang}
        isOpen={mapExpanded}
        onClose={() => setMapExpanded(false)}
        restoreFocusTo={expandBtnRef}
      />
    </section>
  );
};
