import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronsDown, Mouse } from 'lucide-react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { EnvelopeStageBackdrop } from '../components/opening/EnvelopeStageBackdrop';
import { InteractivePhysicalEnvelope } from '../components/opening/InteractivePhysicalEnvelope';
import { SilkCurtainReveal } from '../components/opening/SilkCurtainReveal';
import { type PhysicalRibbonRefs } from '../components/opening/PhysicalRibbon';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useWeddingOpening } from '../hooks/useWeddingOpening';
import { CoupleNameLockup, WeddingAmpersand } from '../components/shared/WeddingAmpersand';

interface Section01OpeningEnvelopeProps {
  lang: Language;
  isOpen: boolean;
  onCompleteOpen: () => void;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

export const Section01OpeningEnvelope: React.FC<Section01OpeningEnvelopeProps> = ({
  lang,
  isOpen,
  onCompleteOpen,
}) => {
  const curtainRef = useRef<HTMLDivElement | null>(null);
  const bgLightRef = useRef<HTMLDivElement | null>(null);
  const envEnvironmentRef = useRef<HTMLDivElement | null>(null);
  const archFrameRef = useRef<HTMLDivElement | null>(null);
  const leftCornerRef = useRef<HTMLDivElement | null>(null);
  const rightCornerRef = useRef<HTMLDivElement | null>(null);
  const leftBellRef = useRef<HTMLDivElement | null>(null);
  const rightBellRef = useRef<HTMLDivElement | null>(null);
  const leftPedestalRef = useRef<HTMLDivElement | null>(null);
  const rightPedestalRef = useRef<HTMLDivElement | null>(null);
  const mandalaWrapRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const envelopeOuterRef = useRef<HTMLDivElement | null>(null);
  const envelopeShellRef = useRef<HTMLDivElement | null>(null);
  const hoverTiltRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const flapRef = useRef<HTMLDivElement | null>(null);
  const kankotriClipRef = useRef<HTMLDivElement | null>(null);
  const kankotriSheetRef = useRef<HTMLDivElement | null>(null);
  const fullDetailsRef = useRef<HTMLDivElement | null>(null);
  const pocketRef = useRef<HTMLDivElement | null>(null);
  const pocketClaspRef = useRef<HTMLDivElement | null>(null);
  const sealWrapRef = useRef<HTMLDivElement | null>(null);
  const warmTransitionRef = useRef<HTMLDivElement | null>(null);
  const curtainLeftWingRef = useRef<HTMLDivElement | null>(null);
  const curtainRightWingRef = useRef<HTMLDivElement | null>(null);
  const curtainSheerVeilRef = useRef<HTMLDivElement | null>(null);
  const ribbonContainerRef = useRef<HTMLDivElement | null>(null);
  const ribbonLeftBandRef = useRef<HTMLDivElement | null>(null);
  const ribbonRightBandRef = useRef<HTMLDivElement | null>(null);
  const ribbonLeftLoopRef = useRef<SVGGElement | null>(null);
  const ribbonRightLoopRef = useRef<SVGGElement | null>(null);
  const ribbonLeftTailRef = useRef<SVGGElement | null>(null);
  const ribbonRightTailRef = useRef<SVGGElement | null>(null);
  const ribbonKnotRef = useRef<SVGGElement | null>(null);
  const footerTextRef = useRef<HTMLDivElement | null>(null);
  const skipBtnRef = useRef<HTMLButtonElement | null>(null);

  const ribbonRefs = useRef<PhysicalRibbonRefs>({
    containerRef: ribbonContainerRef,
    leftBandRef: ribbonLeftBandRef,
    rightBandRef: ribbonRightBandRef,
    leftLoopRef: ribbonLeftLoopRef,
    rightLoopRef: ribbonRightLoopRef,
    leftTailRef: ribbonLeftTailRef,
    rightTailRef: ribbonRightTailRef,
    knotRef: ribbonKnotRef,
  }).current;

  const entranceTlRef = useRef<gsap.core.Timeline | null>(null);
  const progressTweenRef = useRef<gsap.core.Tween | null>(null);
  const progressRef = useRef(0);
  const isCompletingRef = useRef(false);
  const hasPlayedEntranceRef = useRef(false);
  const touchStartYRef = useRef<number | null>(null);

  const [isOpeningToOpen, setIsOpeningToOpen] = useState(false);
  const [isStageDOpened, setIsStageDOpened] = useState(false);

  const perf = usePerformanceTier();
  const { stage: openingStage, syncStageFromProgress } = useWeddingOpening(isOpen);

  /**
   * Master Unified Continuous Physical Opening Timeline (progress 0.00 -> 1.00):
   *  0.00 - 0.14 : Stage A — Wax seal press + multi-part Silk Bow loops/tails untie
   *  0.08 - 0.24 : Satin waistbands part smoothly left/right across the pocket seam
   *  0.16 - 0.38 : Stage B — Physical 3D two-sided upper flap flips behind envelope (-176 deg)
   *  0.28 - 0.54 : Stage C/D — Kankotri rises softly from inside gold pocket (occluded base)
   *  0.58 - 0.84 : Stage E — Velvet wing covers split left/right; full Kankotri centers forward
   *  0.74 - 1.00 : Stage F — Translucent embroidered Ivory Silk Curtain rises upward unveiling Hero video
   */
  const applyOpeningProgress = useCallback(
    (rawP: number) => {
      const p = clamp01(rawP);
      progressRef.current = p;
      syncStageFromProgress(p);

      const isCompact = typeof window !== 'undefined' && window.innerWidth < 640;

      // Stage A: Wax seal press dip -> lift & fade
      const sealT = smoothstep(clamp01(p / 0.13));
      const pressDip = p < 0.045 ? 1 - (p / 0.045) * 0.09 : 0.91 + sealT * 0.16;

      // Physical Ribbon Bow untying & waistband release (0.02 -> 0.24)
      const bowUntieT = smoothstep(clamp01((p - 0.02) / 0.14));
      const bandPartT = smoothstep(clamp01((p - 0.08) / 0.15));

      // Pocket V-seam lotus clasp appears smoothly as flap reveals pocket
      const claspT = smoothstep(clamp01((p - 0.24) / 0.18));

      // Stage B: 3D flap rotation (0deg -> -176deg)
      const flapT = smoothstep(clamp01((p - 0.14) / 0.24));
      const flapDeg = -flapT * 176;

      // Stage C -> D: Kankotri rises cleanly from pocket (`-35%` = seated with highlights visible above V-pocket)
      const kankotriRiseT = smoothstep(clamp01((p - 0.28) / 0.24));

      // Gentle vertical centering nudge for open-flap + card silhouette in Stage D
      const centerNudgeT = smoothstep(clamp01((p - 0.24) / 0.28));
      const nudgeMax = isCompact ? 54 : 84;

      // Stage E: Envelope shell descends cleanly while full Kankotri centers nicely
      const stageET = smoothstep(clamp01((p - 0.62) / 0.16));
      const envFadeOutT = smoothstep(clamp01((p - 0.62) / 0.11));

      // Stage F: Velvet wings split left/right + translucent pleated ivory curtain rises smoothly upward
      const wingSplitT = smoothstep(clamp01((p - 0.66) / 0.2));
      const curtainLiftT = smoothstep(clamp01((p - 0.74) / 0.22));
      const stageFT = smoothstep(clamp01((p - 0.78) / 0.16));
      const exitFadeT = smoothstep(clamp01((p - 0.92) / 0.08));

      // React phase flags updated only when threshold crosses
      setIsStageDOpened((prev) => {
        const next = p >= 0.48 && p < 0.7;
        return prev === next ? prev : next;
      });

      // Seal release
      if (sealWrapRef.current) {
        sealWrapRef.current.style.opacity = (1 - sealT).toFixed(3);
        sealWrapRef.current.style.transform = `translate3d(0, ${(-sealT * 22).toFixed(1)}px, 0) scale(${pressDip.toFixed(3)})`;
      }

      // Multi-part Silk Ribbon & Bow untying physics
      if (ribbonContainerRef.current) {
        ribbonContainerRef.current.style.opacity = (1 - smoothstep(clamp01((p - 0.16) / 0.1))).toFixed(3);
      }
      if (ribbonKnotRef.current) {
        ribbonKnotRef.current.style.transform = `scale(${(1 - bowUntieT * 0.28).toFixed(3)})`;
        ribbonKnotRef.current.style.opacity = (1 - bowUntieT).toFixed(3);
      }
      if (ribbonLeftLoopRef.current) {
        ribbonLeftLoopRef.current.style.transform = `translate3d(${(-bowUntieT * 18).toFixed(1)}px, ${(bowUntieT * 4).toFixed(1)}px, 0) rotate(${(-bowUntieT * 22).toFixed(1)}deg) scaleX(${(1 - bowUntieT * 0.62).toFixed(3)})`;
        ribbonLeftLoopRef.current.style.opacity = (1 - bowUntieT * 0.9).toFixed(3);
      }
      if (ribbonRightLoopRef.current) {
        ribbonRightLoopRef.current.style.transform = `translate3d(${(bowUntieT * 18).toFixed(1)}px, ${(bowUntieT * 4).toFixed(1)}px, 0) rotate(${(bowUntieT * 22).toFixed(1)}deg) scaleX(${(1 - bowUntieT * 0.62).toFixed(3)})`;
        ribbonRightLoopRef.current.style.opacity = (1 - bowUntieT * 0.9).toFixed(3);
      }
      if (ribbonLeftTailRef.current) {
        ribbonLeftTailRef.current.style.transform = `translate3d(${(-bowUntieT * 46).toFixed(1)}px, ${(bowUntieT * 12).toFixed(1)}px, 0) rotate(${(bowUntieT * 18).toFixed(1)}deg)`;
      }
      if (ribbonRightTailRef.current) {
        ribbonRightTailRef.current.style.transform = `translate3d(${(bowUntieT * 46).toFixed(1)}px, ${(bowUntieT * 12).toFixed(1)}px, 0) rotate(${(-bowUntieT * 18).toFixed(1)}deg)`;
      }
      if (ribbonLeftBandRef.current) {
        ribbonLeftBandRef.current.style.transform = `translate3d(0, -50%, 0) scaleX(${(1 - bandPartT).toFixed(3)})`;
      }
      if (ribbonRightBandRef.current) {
        ribbonRightBandRef.current.style.transform = `translate3d(0, -50%, 0) scaleX(${(1 - bandPartT).toFixed(3)})`;
      }

      // Wax clasp at bottom V-notch
      if (pocketClaspRef.current) {
        pocketClaspRef.current.style.opacity = claspT.toFixed(3);
      }

      // Specular sheen flash across wax seal press
      if (sheenRef.current && p > 0.01 && p < 0.22) {
        const pulse = Math.sin((p / 0.22) * Math.PI);
        sheenRef.current.style.opacity = (pulse * 0.75).toFixed(3);
        sheenRef.current.style.background =
        'linear-gradient(120deg, transparent 22%, rgba(245, 217, 139, 0.42) 50%, transparent 78%)';
      } else if (sheenRef.current && p === 0) {
        sheenRef.current.style.opacity = '0';
      }

      // True 3D flap rotation around upper crease; flips behind Kankotri smoothly past -90deg
      // Gently elongates upper open crown past -120deg so pointed apex & lotus emblem clear card top edge cleanly
      if (flapRef.current) {
        const crownStretch = flapDeg < -110 ? 1 + clamp01((-flapDeg - 110) / 66) * 0.42 : 1;
        flapRef.current.style.transform = `perspective(1400px) rotateX(${flapDeg.toFixed(2)}deg) scaleY(${crownStretch.toFixed(3)})`;
        flapRef.current.style.zIndex = flapDeg < -88 ? '4' : '25';
      }

      // Whole centerpiece gentle vertical balance during open hold -> centered gently in Stage E
      if (envelopeOuterRef.current) {
        const baseY = centerNudgeT * nudgeMax * (1 - stageET * 0.6);
        envelopeOuterRef.current.style.transform = `translate3d(0, ${baseY.toFixed(1)}px, 0)`;
      }

      // Envelope Shell & Front Pocket glide down smoothly away in Stage E
      const shellDropY = stageET * 135;
      const shellOpacity = 1 - envFadeOutT;
      if (envelopeShellRef.current) {
        envelopeShellRef.current.style.opacity = shellOpacity.toFixed(3);
        envelopeShellRef.current.style.transform = `translate3d(0, ${shellDropY.toFixed(1)}px, 0)`;
      }
      if (pocketRef.current) {
        pocketRef.current.style.opacity = shellOpacity.toFixed(3);
        pocketRef.current.style.transform = `translate3d(0, ${shellDropY.toFixed(1)}px, 0)`;
      }

      // Kankotri Clip & Sheet motion:
      // Tucked strictly inside pocket (`clipPath`) until Stage E clears the pocket rim!
      if (kankotriClipRef.current) {
        const clearClip = stageET > 0.35;
        kankotriClipRef.current.style.clipPath = clearClip
          ? 'none'
          : 'inset(-260% -24px 0px -24px)';
        kankotriClipRef.current.style.zIndex = stageET > 0.42 ? '34' : '14';
      }

      if (kankotriSheetRef.current) {
        // Closed -> inside pocket (+24%) -> Stage D seated (-15% so 3-column details sit crisp above diagonal V-fold & open flap lotus crowns top!) -> Stage E centered (+6%)
        const closedToOpenY = 24 - kankotriRiseT * 39; // +24% -> -15%
        const stageEY = closedToOpenY + stageET * 21; // -15% -> +6% cleanly centered
        const scaleCard = 0.94 + kankotriRiseT * 0.04 + stageET * (isCompact ? 0.02 : 0.08);
        const cardOpacity =
          p < 0.2 ? 0 : Math.min(1, clamp01((p - 0.22) / 0.16)) * (1 - clamp01((p - 0.9) / 0.09));

        kankotriSheetRef.current.style.opacity = cardOpacity.toFixed(3);
        kankotriSheetRef.current.style.transform = `translate3d(0, ${stageEY.toFixed(1)}%, 0) scale(${scaleCard.toFixed(3)})`;
      }

      // Reveal lower extended Kankotri details smoothly in Stage E
      if (fullDetailsRef.current) {
        fullDetailsRef.current.style.opacity = smoothstep(clamp01((p - 0.66) / 0.18)).toFixed(3);
      }

      // Top eyebrow dims softly as upper flap & Kankotri claim upper crown space
      if (eyebrowRef.current) {
        eyebrowRef.current.style.opacity = (1 - smoothstep(clamp01((p - 0.14) / 0.16))).toFixed(3);
      }

      // Bottom Couple Names & Prompt hold cleanly through Stage D, then fade smoothly for Stage E focus
      if (footerTextRef.current) {
        const footerOut = smoothstep(clamp01((p - 0.62) / 0.14));
        footerTextRef.current.style.opacity = (1 - footerOut).toFixed(3);
        footerTextRef.current.style.transform = `translate3d(0, ${(footerOut * 16).toFixed(1)}px, 0)`;
      }

      // Subtle blur on corner pedestals during Stage E full invitation focus -> outward sweep in Stage F
      const envScale = 1 + stageFT * 0.12;
      const envOpacity = 1 - stageFT;
      if (envEnvironmentRef.current) {
        envEnvironmentRef.current.style.opacity = envOpacity.toFixed(3);
        envEnvironmentRef.current.style.transform = `scale(${envScale.toFixed(3)})`;
      }

      // Stage F Split Velvet Cover Wings + Upward Pleated Silk Curtain Reveal into Live Hero Video
      if (warmTransitionRef.current) {
        const stageFIn = smoothstep(clamp01((p - 0.64) / 0.1));
        warmTransitionRef.current.style.opacity = (stageFIn * (1 - exitFadeT)).toFixed(3);
      }
      if (curtainLeftWingRef.current) {
        curtainLeftWingRef.current.style.transform = `translate3d(${(-wingSplitT * 104).toFixed(1)}%, 0, 0)`;
      }
      if (curtainRightWingRef.current) {
        curtainRightWingRef.current.style.transform = `translate3d(${(wingSplitT * 104).toFixed(1)}%, 0, 0)`;
      }
      if (curtainSheerVeilRef.current) {
        const veilY = -curtainLiftT * 108;
        const veilScaleY = 1 - curtainLiftT * 0.14;
        curtainSheerVeilRef.current.style.transform = `translate3d(0, ${veilY.toFixed(1)}%, 0) scaleY(${veilScaleY.toFixed(3)})`;
      }

      // Skip button fades gently during final dissolve
      if (skipBtnRef.current) {
        skipBtnRef.current.style.opacity = (1 - stageFT).toFixed(3);
      }

      // Smoothly make outer dark emerald backdrop transparent during Stage F curtain lift so Hero video shines cleanly underneath
      if (curtainRef.current) {
        const bgAlpha = 1 - curtainLiftT * 0.96;
        curtainRef.current.style.backgroundColor = `rgba(2, 44, 34, ${bgAlpha.toFixed(3)})`;
        curtainRef.current.style.opacity = (1 - exitFadeT).toFixed(3);
      }
    },
    [syncStageFromProgress]
  );

  const animateProgressTo = useCallback(
    (targetP: number, durationSec: number, completeAfter: boolean) => {
      if (isOpen) return;

      if (entranceTlRef.current) {
        entranceTlRef.current.progress(1);
        entranceTlRef.current.kill();
      }

      if (perf.reducedMotion && completeAfter) {
        window.scrollTo({ top: 0, behavior: 'auto' });
        onCompleteOpen();
        return;
      }

      progressTweenRef.current?.kill();
      setIsOpeningToOpen(true);

      const proxy = { p: progressRef.current };
      if (completeAfter) {
        isCompletingRef.current = true;
      }

      progressTweenRef.current = gsap.to(proxy, {
        p: targetP,
        duration: Math.max(0.45, durationSec),
        ease: 'power2.inOut',
        onUpdate: () => applyOpeningProgress(proxy.p),
        onComplete: () => {
          setIsOpeningToOpen(false);
          if (completeAfter) {
            window.scrollTo({ top: 0, behavior: 'auto' });
            onCompleteOpen();
          }
        },
      });
    },
    [applyOpeningProgress, isOpen, onCompleteOpen, perf.reducedMotion]
  );

  const handleEnvelopeActivate = useCallback(() => {
    if (isCompletingRef.current || isOpen) return;

    // Single click/tap opens the ribbon bow, unfolds 3D flap & Kankotri, parts curtain smoothly into #hero once per refresh
    animateProgressTo(1, progressRef.current < 0.35 ? 2.65 : 1.45, true);
  }, [animateProgressTo, isOpen]);

  const handleSkipIntro = useCallback(() => {
    if (isCompletingRef.current || isOpen) return;
    if (perf.reducedMotion) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      onCompleteOpen();
      return;
    }
    animateProgressTo(1, progressRef.current < 0.4 ? 1.15 : 0.85, true);
  }, [animateProgressTo, isOpen, onCompleteOpen, perf.reducedMotion]);

  // Choreographed Multi-Stage Cinematic Entrance via useLayoutEffect (applies initial states BEFORE first frame paint)
  useLayoutEffect(() => {
    if (isOpen || perf.reducedMotion || hasPlayedEntranceRef.current) return undefined;
    hasPlayedEntranceRef.current = true;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    entranceTlRef.current = tl;

    tl.fromTo(bgLightRef.current, { opacity: 0.35 }, { opacity: 1, duration: 0.45 }, 0)
      .fromTo(
        [archFrameRef.current, leftCornerRef.current, rightCornerRef.current],
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, clearProps: 'transform' },
        0.08
      )
      .fromTo(
        [leftBellRef.current, rightBellRef.current, leftPedestalRef.current, rightPedestalRef.current],
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.52, stagger: 0.04, clearProps: 'transform' },
        0.16
      )
      .fromTo(
        mandalaWrapRef.current,
        { opacity: 0, scale: 0.92 },
        { opacity: 1, scale: 1, duration: 0.55, clearProps: 'transform' },
        0.18
      )
      .fromTo(
        envelopeOuterRef.current,
        { opacity: 0, y: 20, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, clearProps: 'transform' },
        0.2
      )
      .fromTo(
        sealWrapRef.current,
        { opacity: 0, scale: 0.84 },
        { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.4)' },
        0.38
      )
      .fromTo(
        [eyebrowRef.current, footerTextRef.current, skipBtnRef.current],
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, clearProps: 'transform' },
        0.42
      );

    return () => {
      tl.kill();
      progressTweenRef.current?.kill();
      if (!isCompletingRef.current && progressRef.current === 0) {
        hasPlayedEntranceRef.current = false;
      }
    };
  }, [isOpen, perf.reducedMotion]);

  // Reversible Bidirectional Scroll / Touch / Keyboard Timeline Control (0% <-> 100%)
  useEffect(() => {
    if (isOpen) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return undefined;
    }

    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    window.scrollTo({ top: 0, behavior: 'auto' });

    const scrubByDelta = (deltaPx: number) => {
      if (isCompletingRef.current) return;

      if (entranceTlRef.current && entranceTlRef.current.isActive()) {
        entranceTlRef.current.progress(1);
        entranceTlRef.current.kill();
      }

      if (progressTweenRef.current && progressTweenRef.current.isActive()) {
        progressTweenRef.current.kill();
        setIsOpeningToOpen(false);
      }

      const next = clamp01(progressRef.current + deltaPx / 900);
      applyOpeningProgress(next);

      if (next >= 0.985) {
        isCompletingRef.current = true;
        animateProgressTo(1, 0.35, true);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (Math.abs(e.deltaY) > 2) {
        scrubByDelta(e.deltaY);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (touchStartYRef.current === null) return;
      e.preventDefault();
      const currentY = e.touches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - currentY;
      touchStartYRef.current = currentY;
      if (Math.abs(dy) > 2) {
        scrubByDelta(dy * 1.35);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        scrubByDelta(225);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        scrubByDelta(-225);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [animateProgressTo, applyOpeningProgress, isOpen]);

  // Subtle Desktop Hover Tilt & Foil Sheen (Only when idle)
  const handleEnvelopeMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!perf.enableSpecularFoil || isOpeningToOpen || progressRef.current > 0.08 || !hoverTiltRef.current)
      return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    hoverTiltRef.current.style.transform = `perspective(1200px) rotateY(${(nx * 7).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg) translateY(-4px)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(circle 220px at ${((nx + 0.5) * 100).toFixed(1)}% ${((ny + 0.5) * 100).toFixed(1)}%, rgba(245, 217, 139, 0.34), transparent 72%)`;
    }
  };

  const handleEnvelopeMouseLeave = () => {
    if (hoverTiltRef.current) {
      hoverTiltRef.current.style.transform = '';
    }
    if (sheenRef.current && progressRef.current === 0) {
      sheenRef.current.style.opacity = '0';
    }
  };

  if (isOpen) return null;

  return (
    <div
      ref={curtainRef}
      role="dialog"
      aria-modal="true"
      data-opening-stage={openingStage}
      aria-label={lang === 'gu' ? 'કંકોત્રી પ્રવેશ દ્વાર' : 'Wedding Invitation Envelope'}
      className="fixed inset-0 z-[60] bg-[#022C22] flex flex-col items-center justify-between px-4 py-5 sm:py-8 overflow-hidden select-none"
      style={{
        minHeight: '100dvh',
        paddingTop: 'max(1.2rem, env(safe-area-inset-top))',
        paddingBottom: 'max(1.2rem, env(safe-area-inset-bottom))',
      }}
    >
      {/* Unified Maroon Architectural Palace, Florals, Brass Bells, Diya Pedestals & Particles */}
      <EnvelopeStageBackdrop
        particleDensity={perf.particleDensity}
        reducedMotion={perf.reducedMotion}
        bgLightRef={bgLightRef}
        envEnvironmentRef={envEnvironmentRef}
        archFrameRef={archFrameRef}
        leftCornerRef={leftCornerRef}
        rightCornerRef={rightCornerRef}
        leftBellRef={leftBellRef}
        rightBellRef={rightBellRef}
        leftPedestalRef={leftPedestalRef}
        rightPedestalRef={rightPedestalRef}
        mandalaWrapRef={mandalaWrapRef}
      />

      {/* Stage F Split Velvet Wings & Upward-Lifting Pleated Ivory-Gold Silk Curtain Reveal */}
      <SilkCurtainReveal
        curtainContainerRef={warmTransitionRef}
        leftWingRef={curtainLeftWingRef}
        rightWingRef={curtainRightWingRef}
        sheerVeilRef={curtainSheerVeilRef}
      />

      {/* Top-Right Skip / Proceed Button (`આગળ વધો →`) */}
      <button
        ref={skipBtnRef}
        type="button"
        onClick={handleSkipIntro}
        className="cursor-pointer absolute top-4 right-4 z-[55] inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-[#022C22]/82 text-[#F8F6EF]/95 border border-[#D4AF37]/65 text-xs sm:text-sm font-gu-sans transition-colors duration-200 hover:bg-[#064E3B] hover:border-[#F5D98B]"
      >
        <span>{lang === 'gu' ? 'આગળ વધો →' : 'Skip Intro →'}</span>
      </button>

      {/* Top Ceremonial Heading (`✦ સ્નેહભર્યું આમંત્રણ ✦`) */}
      <div ref={eyebrowRef} className="relative z-10 text-center pt-10 sm:pt-3">
          <p className="font-gu-sans text-sm sm:text-base text-[#F5D98B] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            <span className="mx-2 text-[#D4AF37]" aria-hidden="true">✦</span>
            {lang === 'gu' ? 'સ્નેહભર્યું આમંત્રણ' : 'Cordial Wedding Invitation'}
            <span className="mx-2 text-[#D4AF37]" aria-hidden="true">✦</span>
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-2 opacity-80" aria-hidden="true">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#F5D98B]" />
            <span className="w-1.5 h-1.5 rotate-45 bg-[#D4AF37]" />
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#F5D98B]" />
          </div>
      </div>

      {/* CENTERPIECE: Physical Ivory Envelope + Strictly Occluded Emerging Kankotri */}
      <div className="relative z-20 flex flex-col items-center justify-center my-auto w-full max-w-[500px]">
        <InteractivePhysicalEnvelope
          lang={lang}
          reducedMotion={perf.reducedMotion}
          isOpeningToOpen={isOpeningToOpen}
          isStageDOpened={isStageDOpened}
          envelopeOuterRef={envelopeOuterRef}
          envelopeShellRef={envelopeShellRef}
          hoverTiltRef={hoverTiltRef}
          sheenRef={sheenRef}
          flapRef={flapRef}
          kankotriClipRef={kankotriClipRef}
          kankotriSheetRef={kankotriSheetRef}
          fullDetailsRef={fullDetailsRef}
          pocketRef={pocketRef}
          pocketClaspRef={pocketClaspRef}
          sealWrapRef={sealWrapRef}
          ribbonRefs={ribbonRefs}
          onEnvelopeActivate={handleEnvelopeActivate}
          onMouseMove={handleEnvelopeMouseMove}
          onMouseLeave={handleEnvelopeMouseLeave}
        />
      </div>

      {/* Bottom Couple Names + Flourishes + English Subtitle + Context-Aware Instruction Pill */}
      <div ref={footerTextRef} className="relative z-20 pb-14 sm:pb-2 text-center flex flex-col items-center">
        <div className="flex items-center justify-center gap-3">
            <svg viewBox="0 0 38 16" className="hidden sm:block w-8 h-3.5 text-[#D4AF37]/80" fill="none" aria-hidden="true">
              <path d="M36 8 C26 8, 22 2, 13 4 C7 5.5, 4 12, 10 13 C14 13.5, 16 10, 13 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
            <h1
              className="font-gu-display font-bold text-[#F8F6EF] drop-shadow-[0_4px_16px_rgba(0,0,0,0.55)]"
              style={{ fontSize: 'clamp(1.85rem, 4.2vw, 3.05rem)' }}
            >
              <CoupleNameLockup
                groom={weddingConfig.couple.groomShort[lang]}
                bride={weddingConfig.couple.brideShort[lang]}
                tone="on-dark"
              />
            </h1>
              <svg viewBox="0 0 38 16" className="hidden sm:block w-8 h-3.5 text-[#D4AF37]/80 -scale-x-100" fill="none" aria-hidden="true">
                <path d="M36 8 C26 8, 22 2, 13 4 C7 5.5, 4 12, 10 13 C14 13.5, 16 10, 13 8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>

            <div className="mt-1 flex items-center justify-center gap-3">
                <span className="h-[1px] w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]/80" aria-hidden="true" />
                <p className="font-en-serif italic text-sm sm:text-lg text-[#F5D98B]/95 tracking-wide">
                  Hardik<WeddingAmpersand tone="on-dark" size="inline" />Vandana Wedding Invitation
                </p>
                <span className="h-[1px] w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]/80" aria-hidden="true" />
            </div>

            <button
              type="button"
              onClick={handleEnvelopeActivate}
              className="cursor-pointer mt-3 max-w-[92vw] min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#022C22]/88 border border-[#D4AF37]/65 px-4 sm:px-5 py-2 text-[11px] sm:text-xs font-gu-sans text-[#F8F6EF]/92 shadow-[0_6px_18px_rgba(0,0,0,0.45)] text-center leading-snug transition-colors hover:bg-[#064E3B]"
            >
              {isStageDOpened ? (
                <>
                  <ChevronsDown className="w-4 h-4 text-[#F5D98B] shrink-0" aria-hidden="true" />
                  <span>
                    {lang === 'gu'
                      ? 'લગ્નનું આમંત્રણ જોવા માટે નીચે સ્ક્રોલ કરો અથવા આગળ વધો'
                      : 'Scroll down or tap to view the full invitation'}
                  </span>
                </>
              ) : (
                <>
                  <Mouse className="w-3.5 h-3.5 text-[#F5D98B] shrink-0 hidden sm:inline-block" aria-hidden="true" />
                  <span className="text-[#D4AF37] hidden sm:inline-block" aria-hidden="true">|</span>
                  <span>
                    {lang === 'gu'
                      ? 'નિમંત્રણ જોવા માટે પરબીડિયા પર ક્લિક કરો અથવા નીચે સ્ક્રોલ કરો.'
                      : 'Click the envelope or scroll down to view invitation.'}
                  </span>
                </>
              )}
            </button>

            {/* Bottom Subtle Lotus Ornament */}
            <div className="mt-2.5 flex items-center justify-center gap-2 opacity-70" aria-hidden="true">
                <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
                <svg viewBox="0 0 28 18" className="w-5 h-3.5 text-[#D4AF37]" fill="none">
                  <path d="M14 2 C16 6, 16 10, 14 14 C12 10, 12 6, 14 2 Z M11 13 C7 11, 5 7, 6 4 C9 6, 11 9, 12 13 Z M17 13 C21 11, 23 7, 22 4 C19 6, 17 9, 16 13 Z" stroke="currentColor" strokeWidth="1.1" />
                </svg>
                <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>
        </div>
      </div>
      );
};
