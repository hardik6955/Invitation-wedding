import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Language } from '../../config/weddingConfig';
import { OrnamentalDivider } from '../decorative/OrnamentalDivider';
import { SwastikSvg } from '../decorative/SacredSymbols';
import { FloatingParticles } from '../decorative/FloatingParticles';
import { CinematicLighting } from '../lighting/CinematicLighting';
import { usePerformanceTier } from '../../hooks/usePerformanceTier';
import {
  RoyalWeddingPortraitFrame,
  type RoyalWeddingPortraitProps,
} from './RoyalWeddingPortraitFrame';

gsap.registerPlugin(ScrollTrigger);

export interface RoyalPortraitChapterProps {
  id: string;
  lang: Language;
  subjectRole: 'bride' | 'groom';
  variant: 'on-ivory' | 'on-maroon';
  portraitSide: 'left' | 'right';
  chapterBadgeGu: string;
  chapterBadgeEn: string;
  eyebrow: string;
  familyIdentifier: string;
  sideBadge: string;
  primaryName: string;
  secondaryName: string;
  parentsLine: string;
  origin: string;
  bio: string;
  portrait: RoyalWeddingPortraitProps;
}

const BACKDROP_ASSETS = {
  'on-ivory': '/assets/backgrounds/palace-hall-ivory',
  'on-maroon': '/assets/backgrounds/palace-alcove-maroon',
} as const;

/**
 * Reusable royal Gujarati wedding introduction chapter pairing an alternating
 * ivory/maroon palace backdrop with the identical shared master sandstone frame.
 */
export const RoyalPortraitChapter: React.FC<RoyalPortraitChapterProps> = ({
  id,
  lang,
  subjectRole,
  variant,
  portraitSide,
  chapterBadgeGu,
  chapterBadgeEn,
  eyebrow,
  familyIdentifier,
  sideBadge,
  primaryName,
  secondaryName,
  parentsLine,
  origin,
  bio,
  portrait,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const frameWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitLayerRef = useRef<HTMLDivElement | null>(null);
  const curtainLayerRef = useRef<HTMLDivElement | null>(null);
  const garlandLayerRef = useRef<HTMLDivElement | null>(null);
  const accentsLayerRef = useRef<HTMLDivElement | null>(null);

  const [isInView, setIsInView] = useState(true);
  const perf = usePerformanceTier();
  const isIvory = variant === 'on-ivory';
  const backdropBase = BACKDROP_ASSETS[variant];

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
    const root = sectionRef.current;
    if (!root || perf.reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (backdropRef.current) {
        gsap.fromTo(
          backdropRef.current,
          { scale: 1.05, y: -12 },
          {
            scale: 1,
            y: 12,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Subtle stone frame elevation without bending, rotating, or bouncing stone
      if (frameWrapRef.current) {
        gsap.fromTo(
          frameWrapRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: frameWrapRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      // Controlled portrait entrance + gentle vertical parallax depth inside arch
      if (portraitLayerRef.current) {
        gsap.fromTo(
          portraitLayerRef.current,
          { opacity: 0.15, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: 0.12,
            ease: 'power2.out',
            clearProps: 'opacity',
            scrollTrigger: {
              trigger: frameWrapRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          portraitLayerRef.current,
          { y: -6 },
          {
            y: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      // Controlled silk veil lift revealing portrait smoothly inside carved arch
      if (curtainLayerRef.current) {
        gsap.fromTo(
          curtainLayerRef.current,
          { yPercent: 0, opacity: 0.94, scaleY: 1 },
          {
            yPercent: -104,
            scaleY: 0.86,
            opacity: 0,
            duration: 1.08,
            delay: 0.22,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: frameWrapRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      if (garlandLayerRef.current) {
        gsap.fromTo(
          garlandLayerRef.current,
          { opacity: 0, y: -6 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: 0.18,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: frameWrapRef.current,
              start: 'top 85%',
              once: true,
            },
          }
        );
      }

      if (accentsLayerRef.current) {
        gsap.fromTo(
          accentsLayerRef.current,
          { opacity: 0, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            delay: 0.24,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: frameWrapRef.current,
              start: 'top 84%',
              once: true,
            },
          }
        );
      }

      const textItems = gsap.utils.toArray<HTMLElement>('[data-chapter-el]', root);
      if (textItems.length > 0) {
        gsap.fromTo(
          textItems,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: textItems[0],
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [perf.reducedMotion]);

  const portraitOrderClass =
    portraitSide === 'left' ? 'order-1 lg:order-1' : 'order-1 lg:order-2';
  const copyOrderClass =
    portraitSide === 'left' ? 'order-2 lg:order-2' : 'order-2 lg:order-1';

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative overflow-hidden py-12 sm:py-16 lg:py-20 px-4 sm:px-8 ${
        isIvory
          ? 'bg-[#FFFBF0] text-[#163B30]'
          : 'bg-[#022C22] text-[#F8F6EF]'
      }`}
    >
      {/* Layer 0: Parallax Architectural Palace Backdrop */}
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <picture>
          <source
            type="image/webp"
            srcSet={`${backdropBase}-768.webp 768w, ${backdropBase}-1280.webp 1280w`}
            sizes="100vw"
          />
          <img
            src={`${backdropBase}-1280.webp`}
            alt=""
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover object-center ${
              isIvory ? 'opacity-45' : 'opacity-50'
            }`}
          />
        </picture>
      </div>

      {/* Atmospheric Palace Veiling Scrim */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isIvory
            ? 'radial-gradient(ellipse 78% 72% at 50% 50%, rgba(255, 251, 240, 0.74) 0%, rgba(247, 241, 223, 0.58) 62%, rgba(255, 251, 240, 0.92) 100%), linear-gradient(180deg, rgba(255,251,240,0.90) 0%, transparent 18%, transparent 82%, rgba(255,251,240,0.92) 100%)'
            : 'radial-gradient(ellipse 78% 72% at 50% 50%, rgba(2, 44, 34, 0.85) 0%, rgba(2, 44, 34, 0.72) 58%, rgba(2, 44, 34, 0.94) 100%), linear-gradient(180deg, rgba(2,44,34,0.92) 0%, transparent 18%, transparent 82%, rgba(2,44,34,0.94) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Directional Sunlight / Candlelight + Gentle Dust Particles */}
      <CinematicLighting variant={isIvory ? 'volumetric-dawn' : 'twilight-ember'} />
      <FloatingParticles
        count={Math.max(5, Math.round(perf.particleDensity * 0.5))}
        variant={isIvory ? 'gold' : 'petals'}
      />

      {/* Grounding Vignette at Chapter Bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 z-[3]"
        style={{
          background: isIvory
            ? 'linear-gradient(180deg, transparent, rgba(184, 134, 11, 0.14))'
            : 'linear-gradient(180deg, transparent, rgba(2, 44, 34, 0.45))',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-8 sm:gap-10 lg:gap-12 xl:gap-16">
        {/* IDENTICAL MASTER ROYAL SANDSTONE PORTRAIT STAGE */}
        <div className={`${portraitOrderClass} lg:col-span-6 flex justify-center`}>
          <div
            ref={frameWrapRef}
            className="w-full max-w-[330px] sm:max-w-[390px] md:max-w-[420px] lg:max-w-[445px] xl:max-w-[465px]"
          >
            <RoyalWeddingPortraitFrame
              portrait={portrait}
              variant={subjectRole}
              backgroundTheme={variant}
              isActive={isInView}
              reducedMotion={perf.reducedMotion}
              portraitLayerRef={portraitLayerRef}
              curtainLayerRef={curtainLayerRef}
              garlandLayerRef={garlandLayerRef}
              accentsLayerRef={accentsLayerRef}
            />
          </div>
        </div>

        {/* EDITORIAL GUJARATI TYPOGRAPHY & FAMILY HERITAGE PANEL */}
        <div
          className={`${copyOrderClass} lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start px-1 sm:px-4`}
        >
          <div
            data-chapter-el
            className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 border border-[#B8860B]/55 bg-[#B8860B]/10"
          >
            <SwastikSvg className="w-3.5 h-3.5" color={isIvory ? '#064E3B' : '#F5D98B'} />
            <span
              className={`font-gu-sans text-xs sm:text-sm font-semibold ${
                isIvory ? 'text-[#064E3B]' : 'text-[#F5D98B]'
              }`}
            >
              {lang === 'gu' ? chapterBadgeGu : chapterBadgeEn} · {eyebrow}
            </span>
          </div>

          <h2
            data-chapter-el
            className={`mt-3.5 font-gu-display font-bold leading-[1.15] ${
              isIvory
                ? 'text-[#163B30]'
                : 'text-[#F8F6EF] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)]'
            }`}
            style={{ fontSize: 'clamp(2.15rem, 4.3vw, 3.45rem)' }}
          >
            {primaryName}
          </h2>

          <p
            data-chapter-el
            className={`mt-1 font-en-serif italic tracking-wide ${
              isIvory ? 'text-[#064E3B]/92' : 'text-[#F5D98B]'
            }`}
            style={{ fontSize: 'clamp(1.2rem, 2.1vw, 1.65rem)' }}
          >
            {secondaryName}
          </p>

          <div data-chapter-el className="w-full flex justify-center lg:justify-start">
            <OrnamentalDivider
              tone={isIvory ? 'gold' : 'ivory'}
              className="lg:!justify-start !my-3.5 sm:!my-4"
            />
          </div>

          <div
            data-chapter-el
            className={`w-full max-w-xl rounded-xl border px-4 py-3.5 sm:px-5 sm:py-4 text-center lg:text-left ${
              isIvory
                ? 'bg-[#FFFBF0]/80 border-[#B8860B]/45 shadow-[0_10px_28px_rgba(22,59,48,0.06)]'
                : 'bg-[#022C22]/60 border-[#F5D98B]/35 shadow-[0_12px_30px_rgba(2,44,34,0.28)]'
            }`}
          >
            <div className="mb-1.5 inline-flex items-center gap-2">
              <span
                className={`text-[11px] font-gu-sans font-bold px-2.5 py-0.5 rounded-full border ${
                  isIvory
                    ? 'bg-[#F7F1DF] text-[#064E3B] border-[#B8860B]/50'
                    : 'bg-[#064E3B]/65 text-[#F5D98B] border-[#F5D98B]/45'
                }`}
              >
                {sideBadge} · {familyIdentifier}
              </span>
            </div>

            <p
              className={`font-gu-serif text-base sm:text-lg font-semibold leading-relaxed ${
                isIvory ? 'text-[#163B30]' : 'text-[#F8F6EF]'
              }`}
            >
              {parentsLine}
            </p>

            <p
              className={`mt-1 font-gu-sans text-xs sm:text-sm font-medium ${
                isIvory ? 'text-[#064E3B]/90' : 'text-[#F5D98B]/95'
              }`}
            >
              {origin}
            </p>
          </div>

          <p
            data-chapter-el
            className={`mt-4 font-gu-serif text-[15px] sm:text-base leading-[1.75] max-w-lg ${
              isIvory ? 'text-[#345B4E]' : 'text-[#F8F6EF]/90'
            }`}
          >
            {bio}
          </p>
        </div>
      </div>
    </section>
  );
};
