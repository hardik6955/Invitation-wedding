import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MailOpen, ArrowRight, X } from 'lucide-react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { SectionHeader } from '../components/shared/SectionHeader';
import { CoupleNameLockup } from '../components/shared/WeddingAmpersand';
import { StandingDiyaPillar } from '../components/decorative/StandingDiyaPillar';
import { KalashSvg, SwastikSvg } from '../components/decorative/SacredSymbols';
import { CinematicLighting } from '../components/lighting/CinematicLighting';
import { SpecularFoilCard } from '../components/animation/SpecularFoilCard';
import {
  RoyalSandeshScroll,
  type RoyalSandeshScrollHandle,
} from '../components/invitation/RoyalSandeshScroll';
import { SandeshCeremonyCards } from '../components/invitation/SandeshCeremonyCards';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useSectionReveal } from '../hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger);

interface Section08KankotriProps {
  lang: Language;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export const Section08Kankotri: React.FC<Section08KankotriProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const envelopeStageRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const bookCoverLeafRef = useRef<HTMLDivElement | null>(null);
  const bellyBandLeftRef = useRef<HTMLDivElement | null>(null);
  const bellyBandRightRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLDivElement | null>(null);
  const peekRef = useRef<HTMLDivElement | null>(null);
  const scrollCollapseRef = useRef<HTMLDivElement | null>(null);
  const scrollStageRef = useRef<HTMLDivElement | null>(null);
  const sandeshRef = useRef<RoyalSandeshScrollHandle | null>(null);

  const progressRef = useRef(0);
  const manualTweenRef = useRef<gsap.core.Tween | null>(null);
  const [isFullyOpen, setIsFullyOpen] = useState(false);

  const perf = usePerformanceTier();
  useSectionReveal(sectionRef);

  /**
   * Drives the Lifafa -> Sandesh physical state between 0 (sealed) and 1 (unrolled):
   * - Tap Open (0 -> 1): Releases wax seal -> Hinges maroon cover & flap -> Expands & unrolls Sandesh scroll
   * - Tap Close (1 -> 0): Rolls Sandesh scroll shut -> Collapses scroll height cleanly -> Re-seals Lifafa
   */
  const applyProgress = useCallback((rawP: number) => {
    const p = clamp01(rawP);
    progressRef.current = p;

    const sealSplit = smoothstep(clamp01(p / 0.16));
    const bandPart = smoothstep(clamp01((p - 0.04) / 0.18));
    const bookSwing = smoothstep(clamp01((p - 0.12) / 0.3));
    const flapOpen = smoothstep(clamp01((p - 0.16) / 0.24));
    const peekRise = smoothstep(clamp01((p - 0.22) / 0.24));
    const envFade = smoothstep(clamp01((p - 0.36) / 0.22));

    const scrollAppear = smoothstep(clamp01((p - 0.32) / 0.22));
    const unroll = clamp01((p - 0.38) / 0.62);

    if (sealRef.current) {
      sealRef.current.style.opacity = (1 - sealSplit).toFixed(3);
      sealRef.current.style.transform = `translate3d(-50%, calc(-50% - ${(sealSplit * 20).toFixed(1)}px), 0) scale(${(1 - sealSplit * 0.22).toFixed(3)})`;
    }

    if (bellyBandLeftRef.current) {
      bellyBandLeftRef.current.style.transform = `translate3d(0, -50%, 0) scaleX(${(1 - bandPart).toFixed(3)})`;
      bellyBandLeftRef.current.style.opacity = (1 - bandPart * 0.85).toFixed(3);
    }

    if (bellyBandRightRef.current) {
      bellyBandRightRef.current.style.transform = `translate3d(0, -50%, 0) scaleX(${(1 - bandPart).toFixed(3)})`;
      bellyBandRightRef.current.style.opacity = (1 - bandPart * 0.85).toFixed(3);
    }

    if (bookCoverLeafRef.current) {
      const leafDeg = -bookSwing * 164;
      bookCoverLeafRef.current.style.transform = `perspective(1500px) rotateY(${leafDeg.toFixed(2)}deg)`;
      bookCoverLeafRef.current.style.zIndex = bookSwing > 0.55 ? '5' : '24';
    }

    if (flapRef.current) {
      flapRef.current.style.transform = `perspective(1200px) rotateX(${(-flapOpen * 168).toFixed(2)}deg)`;
      flapRef.current.style.zIndex = flapOpen > 0.52 ? '4' : '20';
    }

    if (peekRef.current) {
      peekRef.current.style.opacity = peekRise.toFixed(3);
      peekRef.current.style.transform = `translate3d(0, ${(20 - peekRise * 42).toFixed(1)}px, 0) scale(${(0.86 + peekRise * 0.14).toFixed(3)})`;
    }

    if (envelopeStageRef.current) {
      const envOpacity = 1 - envFade;
      envelopeStageRef.current.style.opacity = envOpacity.toFixed(3);
      envelopeStageRef.current.style.transform = `translate3d(0, ${(envFade * 16).toFixed(1)}px, 0) scale(${(1 - envFade * 0.05).toFixed(3)})`;
      envelopeStageRef.current.style.pointerEvents = envOpacity > 0.5 ? 'auto' : 'none';
    }

    if (scrollStageRef.current) {
      scrollStageRef.current.style.opacity = scrollAppear.toFixed(3);
      scrollStageRef.current.style.transform = `translate3d(0, ${((1 - scrollAppear) * 20).toFixed(1)}px, 0) scale(${(0.94 + scrollAppear * 0.06).toFixed(3)})`;
      scrollStageRef.current.style.pointerEvents = scrollAppear > 0.72 ? 'auto' : 'none';
    }

    sandeshRef.current?.setUnroll(unroll);

    const openNow = p >= 0.88;
    setIsFullyOpen((prev) => (prev === openNow ? prev : openNow));
  }, []);

  useEffect(() => {
    // Initialize strictly in closed tap-to-open state with zero collapsed void
    applyProgress(0);
    if (scrollCollapseRef.current) {
      gsap.set(scrollCollapseRef.current, {
        height: 0,
        opacity: 0,
        overflow: 'hidden',
        visibility: 'hidden',
      });
    }
    if (envelopeStageRef.current) {
      gsap.set(envelopeStageRef.current, { height: 'auto', overflow: 'visible' });
    }
    return () => {
      manualTweenRef.current?.kill();
    };
  }, [applyProgress]);

  const animateToTargetRef = useRef<(t: 0 | 1) => void>(() => {});

  useEffect(() => {
    const onOpenCeremonies = () => {
      if (progressRef.current < 0.9) {
        animateToTargetRef.current(1);
      }
    };
    window.addEventListener('kankotri:open-ceremonies', onOpenCeremonies);
    return () => window.removeEventListener('kankotri:open-ceremonies', onOpenCeremonies);
  }, []);

  const animateToTarget = (target: 0 | 1) => {
    const envEl = envelopeStageRef.current;
    const colEl = scrollCollapseRef.current;

    manualTweenRef.current?.kill();
    if (colEl) gsap.killTweensOf(colEl);
    if (envEl) gsap.killTweensOf(envEl);

    if (perf.reducedMotion) {
      if (target === 0 && sectionRef.current) {
        sectionRef.current.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      if (colEl) {
        gsap.set(colEl, {
          height: target === 1 ? 'auto' : 0,
          opacity: target,
          overflow: target === 1 ? 'visible' : 'hidden',
          visibility: target === 1 ? 'visible' : 'hidden',
        });
      }
      if (envEl) {
        gsap.set(envEl, {
          height: target === 0 ? 'auto' : 0,
          opacity: target === 0 ? 1 : 0,
          overflow: target === 0 ? 'visible' : 'hidden',
        });
      }
      applyProgress(target);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    const proxy = { p: progressRef.current };

    if (target === 1) {
      if (colEl) {
        gsap.set(colEl, { visibility: 'visible', height: 'auto', opacity: 1 });
        const targetScrollH = colEl.getBoundingClientRect().height || scrollStageRef.current?.scrollHeight || 1600;
        gsap.set(colEl, { height: 0, overflow: 'hidden', opacity: 0, contain: 'layout style' });
        gsap.to(colEl, {
          height: targetScrollH,
          opacity: 1,
          duration: 0.92,
          delay: 0.24,
          ease: 'power3.inOut',
          onComplete: () => {
            if (progressRef.current >= 0.95 && scrollCollapseRef.current) {
              scrollCollapseRef.current.style.height = 'auto';
              scrollCollapseRef.current.style.overflow = 'visible';
              scrollCollapseRef.current.style.contain = 'none';
              ScrollTrigger.refresh();
            }
          },
        });
      }
      if (envEl) {
        gsap.to(envEl, {
          height: 0,
          overflow: 'hidden',
          duration: 0.46,
          delay: 0.34,
          ease: 'power2.inOut',
        });
      }

      manualTweenRef.current = gsap.to(proxy, {
        p: 1,
        duration: 1.08,
        ease: 'power3.inOut',
        onUpdate: () => applyProgress(proxy.p),
      });
    } else {
      // Lockless 60fps synchronized scroll-up + collapse so closing never fights browser scroll clamps
      const startY = window.scrollY;
      const targetY = sectionRef.current
        ? Math.max(0, startY + sectionRef.current.getBoundingClientRect().top - 12)
        : startY;
      const curH = colEl ? colEl.offsetHeight || scrollStageRef.current?.offsetHeight || 0 : 0;

      if (colEl) {
        gsap.set(colEl, { height: curH, overflow: 'hidden', contain: 'layout style' });
      }
      if (envEl) {
        gsap.set(envEl, { height: 0, overflow: 'hidden' });
      }

      const naturalEnvH = envEl ? Math.max(envEl.scrollHeight, 330) : 330;
      const startP = proxy.p;

      manualTweenRef.current = gsap.to(proxy, {
        p: 0,
        duration: 0.86,
        ease: 'power3.inOut',
        onUpdate: () => {
          applyProgress(proxy.p);
          const norm = startP > 0 ? 1 - proxy.p / startP : 1;
          if (colEl) {
            colEl.style.height = `${Math.max(0, curH * (1 - norm)).toFixed(1)}px`;
            colEl.style.opacity = `${Math.max(0, 1 - norm * 1.15).toFixed(3)}`;
          }
          if (envEl) {
            const envT = clamp01((norm - 0.32) / 0.68);
            envEl.style.height = `${(naturalEnvH * envT).toFixed(1)}px`;
          }
          if (Math.abs(startY - targetY) > 2) {
            window.scrollTo({ top: startY + (targetY - startY) * norm, behavior: 'auto' });
          }
        },
        onComplete: () => {
          if (colEl) {
            colEl.style.height = '0px';
            colEl.style.opacity = '0';
            colEl.style.overflow = 'hidden';
            colEl.style.visibility = 'hidden';
            colEl.style.contain = 'layout style';
          }
          if (envEl) {
            envEl.style.height = 'auto';
            envEl.style.overflow = 'visible';
          }
          if (Math.abs(window.scrollY - targetY) > 2) {
            window.scrollTo({ top: targetY, behavior: 'auto' });
          }
          ScrollTrigger.refresh();
        },
      });
    }
  };
  animateToTargetRef.current = animateToTarget;

  const { kankotriLetter } = weddingConfig;

  return (
    <section
      id="kankotri"
      ref={sectionRef}
      className="relative bg-[#FFFBF0] paper-grain py-12 sm:py-20 px-2.5 sm:px-6 md:px-8 overflow-x-clip"
    >
      <CinematicLighting variant="paper-lamp" />

      {/* Bottom Standing Brass-Marigold Pillars (Desktop Only to Preserve Mobile Cleanliness) */}
      <StandingDiyaPillar className="hidden lg:block absolute bottom-2 left-4 md:left-10 z-[5]" />
      <StandingDiyaPillar className="hidden lg:block absolute bottom-2 right-4 md:right-10 z-[5]" flip />

      <div className="relative z-10 max-w-4xl mx-auto">
        <SectionHeader
          eyebrow={kankotriLetter.subheading[lang]}
          heading={kankotriLetter.heading[lang]}
          tone="on-ivory"
        />

        {/* Dynamic Tap-Triggered Container: Collapses Completely When Closed (Zero Blank Space) */}
        <div className="relative mt-6 sm:mt-8 flex flex-col items-center">
          {/* LAYER A: Sealed Maroon Stitched Lifafa (Tap/Click Only) */}
          <div
            ref={envelopeStageRef}
            className="relative z-20 flex flex-col items-center w-full max-w-[460px] will-change-transform"
          >
            <SpecularFoilCard enabled={perf.enableSpecularFoil} className="rounded-2xl">
              <button
                type="button"
                onClick={() => animateToTarget(1)}
                aria-label={kankotriLetter.tapPrompt[lang]}
                className="group envelope-stage cursor-pointer focus-visible:outline-2 focus-visible:outline-[#064E3B] rounded-2xl block"
              >
                <div className="relative w-[min(90vw,460px)] aspect-[4/2.65] rounded-2xl shadow-[0_26px_58px_rgba(2,44,34,0.34)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
                  <div className="absolute inset-0 rounded-2xl maroon-velvet border border-[#D4AF37]/65" />

                  {/* Peeking Walnut Spindle Scroll Crown */}
                  <div
                    ref={peekRef}
                    className="pointer-events-none absolute left-[10%] right-[10%] top-[24%] h-14 z-[6] flex items-center justify-center will-change-transform"
                    aria-hidden="true"
                  >
                    <div className="w-full flex items-center">
                      <span className="sandesh-finial-cone left" style={{ width: 16, height: 18 }} />
                      <span className="sandesh-walnut-shaft" style={{ width: 12, height: 14 }} />
                      <span className="sandesh-paper-sleeve h-7 flex-1" />
                      <span className="sandesh-walnut-shaft" style={{ width: 12, height: 14 }} />
                      <span className="sandesh-finial-cone right" style={{ width: 16, height: 18 }} />
                    </div>
                  </div>

                  {/* Pocket Folds */}
                  <svg
                    viewBox="0 0 460 305"
                    className="pointer-events-none absolute inset-0 w-full h-full z-10 rounded-2xl"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id="maroonFoldSide" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#064E3B" />
                        <stop offset="100%" stopColor="#022C22" />
                      </linearGradient>
                      <linearGradient id="maroonFoldBottom" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0B6B50" />
                        <stop offset="100%" stopColor="#064E3B" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="0,0 232,162 0,305"
                      fill="url(#maroonFoldSide)"
                      stroke="#D4AF37"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <polygon
                      points="460,0 228,162 460,305"
                      fill="url(#maroonFoldSide)"
                      stroke="#D4AF37"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <polygon
                      points="0,305 230,142 460,305"
                      fill="url(#maroonFoldBottom)"
                      stroke="#D4AF37"
                      strokeOpacity="0.6"
                      strokeWidth="1.2"
                    />
                    <rect
                      x="12"
                      y="12"
                      width="436"
                      height="281"
                      rx="10"
                      fill="none"
                      stroke="#F5D98B"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                      strokeDasharray="5 4"
                    />
                  </svg>

                  {/* Hinged 3D Emerald Upper Flap */}
                  <div
                    ref={flapRef}
                    className="envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[58%] will-change-transform"
                    style={{ transformOrigin: 'top center' }}
                  >
                    <svg
                      viewBox="0 0 460 178"
                      className="w-full h-full drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="maroonTopFlap" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#0B6B50" />
                          <stop offset="100%" stopColor="#064E3B" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M2,0 L458,0 L240,170 Q230,177 220,170 Z"
                        fill="url(#maroonTopFlap)"
                        stroke="#F5D98B"
                        strokeOpacity="0.65"
                        strokeWidth="1.3"
                      />
                      <path
                        d="M22,8 L438,8 L230,162 Z"
                        fill="none"
                        stroke="#F5D98B"
                        strokeOpacity="0.4"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                      />
                    </svg>
                  </div>

                  {/* Horizontal Champagne-Gold Booklet Belly Band */}
                  <div
                    ref={bellyBandLeftRef}
                    className="pointer-events-none absolute left-0 top-[53%] w-1/2 h-4 sm:h-[18px] z-[26] origin-left will-change-transform rounded-l-[3px]"
                    style={{
                      background: 'linear-gradient(180deg, #F5D98B 0%, #D4AF37 50%, #B8860B 100%)',
                      borderTop: '1px solid #FAF0C8',
                      borderBottom: '1px solid rgba(2,44,34,0.45)',
                    }}
                    aria-hidden="true"
                  />
                  <div
                    ref={bellyBandRightRef}
                    className="pointer-events-none absolute right-0 top-[53%] w-1/2 h-4 sm:h-[18px] z-[26] origin-right will-change-transform rounded-r-[3px]"
                    style={{
                      background: 'linear-gradient(180deg, #F5D98B 0%, #D4AF37 50%, #B8860B 100%)',
                      borderTop: '1px solid #FAF0C8',
                      borderBottom: '1px solid rgba(2,44,34,0.45)',
                    }}
                    aria-hidden="true"
                  />

                  {/* Hinged 3D Left-Spine Folio Cover Leaf (Rotates 0 -> -164deg to reveal inner pocket) */}
                  <div
                    ref={bookCoverLeafRef}
                    className="pointer-events-none absolute inset-0 z-[24] rounded-2xl will-change-transform"
                    style={{
                      transformOrigin: 'left center',
                      transformStyle: 'preserve-3d',
                    }}
                    aria-hidden="true"
                  >
                    {/* Front Embossed Booklet Cover */}
                    <div
                      className="absolute inset-0 rounded-2xl maroon-velvet border border-[#F5D98B]/75 flex flex-col items-center justify-center p-4 shadow-[0_12px_28px_rgba(2,44,34,0.45)]"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                      }}
                    >
                      <div className="w-full h-full rounded-xl border border-[#F5D98B]/55 flex flex-col items-center justify-between py-4 px-3">
                        <span className="font-gu-sans text-[11px] sm:text-xs font-semibold text-[#F5D98B] tracking-wide">
                          {lang === 'gu' ? '॥ શુભ લગ્ન પત્રિકા ॥' : 'ROYAL INVITATION FOLIO'}
                        </span>
                        <span className="font-gu-display text-lg sm:text-xl font-bold text-[#F8F6EF]">
                          {kankotriLetter.heading[lang]}
                        </span>
                        <span className="font-gu-sans text-[10px] sm:text-[11px] text-[#F5D98B]/85">
                          {weddingConfig.dateRangeDisplay[lang]}
                        </span>
                      </div>
                    </div>

                    {/* Inner Reverse Ivory Lining (Visible past -90deg as leaf opens left) */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FFFBF0] via-[#F7F1DF] to-[#EFE6CC] border border-[#D4AF37]/80 shadow-inner"
                      style={{
                        backfaceVisibility: 'hidden',
                        WebkitBackfaceVisibility: 'hidden',
                        transform: 'rotateY(180deg)',
                      }}
                    />
                  </div>

                  {/* Antique Gold Wax Seal */}
                  <div
                    ref={sealRef}
                    className="absolute left-1/2 top-[53%] z-30 will-change-transform"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#F5D98B] via-[#D4AF37] to-[#B8860B] p-1.5 shadow-[0_8px_22px_rgba(2,44,34,0.45)] border border-[#F8F6EF]/60 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <div className="w-full h-full rounded-full border border-[#022C22]/35 flex flex-col items-center justify-center text-[#163B30]">
                        <MailOpen className="w-4 h-4 mb-0.5 text-[#064E3B]" aria-hidden="true" />
                        <span className="font-gu-display text-xs sm:text-sm font-bold leading-none">
                          {lang === 'gu' ? 'ખોલો' : 'OPEN'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            </SpecularFoilCard>

            <p className="mt-4 sm:mt-5 font-gu-sans text-xs sm:text-sm text-[#064E3B] font-medium text-center px-3">
              {lang === 'gu'
                ? 'કંકોત્રી ખોલવા અહીં સ્પર્શ કરો ↓'
                : 'Tap the seal above to unroll the Sandesh Kankotri ↓'}
            </p>
          </div>

          {/* LAYER B: Collapsible Royal Gujarati Sandesh Scroll Container */}
          <div ref={scrollCollapseRef} className="w-full">
            <div ref={scrollStageRef} className="relative z-10 w-full will-change-transform">
            <RoyalSandeshScroll
              ref={sandeshRef}
              sealLabel={lang === 'gu' ? 'હા·વ' : 'H·V'}
              showBottomSeal={false}
            >
              {/* Sacred Header Crest */}
              <div className="flex items-center justify-center gap-3 mb-2 pt-1">
                <SwastikSvg className="w-5 h-5" color="#064E3B" />
                <KalashSvg className="w-10 h-12" />
                <SwastikSvg className="w-5 h-5" color="#064E3B" />
              </div>

              <p className="font-gu-sans text-xs sm:text-sm text-[#064E3B] font-semibold">
                {weddingConfig.invocations.swaminarayan[lang]} &nbsp;·&nbsp;{' '}
                {weddingConfig.invocations.ganesha[lang]}
              </p>

              {/* Heading Flanked by Golden Ornamental Swirls (`॥ મંગલ પરિણય ॥`) */}
              <div className="mt-2.5 flex items-center justify-center gap-2 sm:gap-3">
                <svg viewBox="0 0 42 16" className="w-5 sm:w-10 h-3 sm:h-3.5 shrink-0 text-[#D4AF37]" fill="none" aria-hidden="true">
                  <path d="M40 8 C30 8, 26 2, 16 4 C9 5.5, 4 12, 11 13 C16 13.5, 19 9, 15 7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                </svg>
                <h3
                  className="font-gu-display font-bold text-[#163B30] whitespace-nowrap"
                  style={{ fontSize: 'clamp(1.25rem, 4.4vw, 2.35rem)' }}
                >
                  {lang === 'gu' ? '॥ મંગલ પરિણય ॥' : 'Sacred Wedding Invitation'}
                </h3>
                <svg viewBox="0 0 42 16" className="w-5 sm:w-10 h-3 sm:h-3.5 shrink-0 text-[#D4AF37] -scale-x-100" fill="none" aria-hidden="true">
                  <path d="M40 8 C30 8, 26 2, 16 4 C9 5.5, 4 12, 11 13 C16 13.5, 19 9, 15 7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
                </svg>
              </div>

              {/* Framed Authentic Invitation Letter Panel + Couple Pill */}
              <div className="mt-4 rounded-2xl border border-[#D4AF37]/75 bg-gradient-to-b from-[#FFFBF0]/92 to-[#F7F1DF]/88 px-3.5 py-4 sm:px-7 sm:py-6 shadow-[inset_0_1px_12px_rgba(212,175,55,0.12)]">
                <div className="space-y-2.5 sm:space-y-3 text-[13.5px] sm:text-[15.5px] font-gu-serif text-[#163B30] leading-relaxed text-justify sm:text-center">
                  {kankotriLetter.bodyParagraphs[lang].map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Inline Couple Pill Inside Letter Frame */}
                <div className="mt-4 sm:mt-5 inline-flex items-center justify-center rounded-full bg-[#F7F1DF] border border-[#D4AF37] px-5 sm:px-7 py-2 shadow-sm">
                  <CoupleNameLockup
                    groom={lang === 'gu' ? weddingConfig.couple.groomHonorific.gu : weddingConfig.couple.groomShort.en}
                    bride={lang === 'gu' ? weddingConfig.couple.brideHonorific.gu : weddingConfig.couple.brideShort.en}
                    tone="on-ivory"
                    className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]"
                  />
                </div>
              </div>

              {/* Centered Lotus Crest Separator */}
              <div className="mt-5 flex items-center justify-center gap-3" aria-hidden="true">
                <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                <svg viewBox="0 0 32 20" className="w-6 h-4 text-[#D4AF37]" fill="currentColor">
                  <path d="M16 2 C18 6, 18 10, 16 14 C14 10, 14 6, 16 2 Z" />
                  <path d="M14.5 14 C10 12, 8 8, 9 4.5 C12 6.5, 14 9.5, 14.5 14 Z" fillOpacity="0.68" />
                  <path d="M17.5 14 C22 12, 24 8, 23 4.5 C20 6.5, 18 9.5, 17.5 14 Z" fillOpacity="0.68" />
                </svg>
                <span className="h-[1px] w-16 sm:w-24 bg-gradient-to-l from-transparent to-[#D4AF37]" />
              </div>

              {/* Six Confirmed Ceremony Framed Photograph Cards (2x3 Desktop, 1-col Mobile) */}
              <SandeshCeremonyCards lang={lang} />

              {/* Bottom Summary Plaque: Dates, Samvat & Confirmed Venue Address */}
              <div className="mt-5 sm:mt-6 rounded-2xl border border-[#D4AF37]/75 bg-gradient-to-b from-[#FFFBF0]/92 to-[#F7F1DF]/90 px-3.5 py-3.5 sm:px-6 sm:py-4">
                <p className="font-gu-display text-sm sm:text-base font-bold text-[#163B30]">
                  {weddingConfig.dateRangeDisplay[lang]} &nbsp;·&nbsp; {weddingConfig.vikramSamvat[lang]}
                </p>
                <p className="mt-1 font-gu-sans text-xs sm:text-sm text-[#345B4E]">
                  {weddingConfig.venue.name[lang]}, {weddingConfig.venue.address[lang]}
                </p>
              </div>

              {/* Primary Memories Jump CTA + Close Kankotri Toggle */}
              <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('memories')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="cursor-pointer inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-r from-[#064E3B] via-[#0B6B50] to-[#022C22] text-[#F8F6EF] border border-[#F5D98B]/75 font-gu-sans text-xs sm:text-sm font-semibold shadow-[0_8px_20px_rgba(2,44,34,0.3)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>{lang === 'gu' ? 'અમારી યાદો અને આગળ જુઓ' : 'Explore Memories & Venue'}</span>
                  <ArrowRight className="w-4 h-4 text-[#F5D98B]" aria-hidden="true" />
                </button>

                {isFullyOpen && (
                  <button
                    type="button"
                    onClick={() => animateToTarget(0)}
                    className="cursor-pointer inline-flex items-center justify-center gap-1.5 min-h-[44px] w-full sm:w-auto px-5 py-2.5 rounded-full bg-[#FFFBF0] text-[#064E3B] border border-[#D4AF37] font-gu-sans text-xs sm:text-sm font-medium transition-colors duration-200 hover:bg-[#064E3B] hover:text-[#F8F6EF]"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                    <span>{kankotriLetter.closeLabel[lang]}</span>
                  </button>
                )}
              </div>
            </RoyalSandeshScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
