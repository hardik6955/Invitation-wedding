import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { weddingConfig, type Language, type MemoryCardItem } from '../config/weddingConfig';
import { SectionHeader } from '../components/shared/SectionHeader';
import { CoupleNameLockup } from '../components/shared/WeddingAmpersand';
import { MemoryFabricCover } from '../components/memories/MemoryFabricCover';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { useSectionReveal } from '../hooks/useScrollReveal';

gsap.registerPlugin(ScrollTrigger);

interface Section10MemoriesProps {
  lang: Language;
}

export const Section10Memories: React.FC<Section10MemoriesProps> = ({ lang }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const perf = usePerformanceTier();
  useSectionReveal(sectionRef);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || perf.reducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const veils = gsap.utils.toArray<HTMLElement>('[data-memory-veil]', root);
      if (veils.length) {
        gsap.fromTo(
          veils,
          { yPercent: 0, scaleY: 1, opacity: 0.96 },
          {
            yPercent: -105,
            scaleY: 0.84,
            opacity: 0,
            duration: 1.05,
            stagger: 0.14,
            ease: 'power3.inOut',
            scrollTrigger: {
              trigger: root.querySelector('.memories-grid') || root,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }
    }, root);

    return () => ctx.revert();
  }, [perf.reducedMotion]);

  const memories = weddingConfig.memories;

  const closeModal = useCallback(() => setActiveIndex(null), []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + memories.length) % memories.length
    );
  }, [memories.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
  }, [memories.length]);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex, closeModal, showPrev, showNext]);

  const activeItem: MemoryCardItem | null =
    activeIndex !== null ? memories[activeIndex] ?? null : null;

  const renderMemoryTitle = (item: MemoryCardItem) =>
    item.id === 'akash-palak-couple' ? (
      <CoupleNameLockup
        groom={weddingConfig.couple.groomShort[lang]}
        bride={weddingConfig.couple.brideShort[lang]}
        tone="on-ivory"
        size="compact"
      />
    ) : (
      item.title[lang]
    );

  return (
    <section
      id="memories"
      ref={sectionRef}
      className="relative bg-[#F7F1DF] paper-grain py-14 sm:py-20 px-3.5 sm:px-8 overflow-x-clip border-t border-[#B8860B]/25"
    >
      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeader
          eyebrow={lang === 'gu' ? 'શુભ ક્ષણો અને પરંપરા' : 'Cherished Traditions & Keepsakes'}
          heading={lang === 'gu' ? 'અમારી યાદો' : 'Our Memories'}
          tone="on-ivory"
        />

        <p
          data-reveal
          className="mt-1 mb-8 text-center text-xs sm:text-sm font-gu-sans text-[#345B4E] max-w-xl mx-auto"
        >
          {lang === 'gu'
            ? 'ચિ. હાર્દિક અને ચિ. વંદનાની સ્નેહભરી તસવીર તથા શુભ પ્રસંગોની ઝલક — પૂર્ણ ચિત્ર જોવા ક્લિક કરો.'
            : 'Genuine portrait of Hardik & Vandana alongside sacred celebration keepsakes — tap any frame to inspect.'}
        </p>

        {/* Hanging String Line (Desktop/Tablet) */}
        <div className="relative pt-4" data-reveal>
          <div
            className="hidden lg:block absolute top-4 left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-[#B8860B] to-transparent"
            aria-hidden="true"
          />

          <div className="memories-grid grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 lg:gap-7 items-start">
            {memories.map((item, idx) => (
              <div key={item.id} className="relative flex flex-col items-center">
                {/* Brass Hanging Clip */}
                <div
                  className="relative z-20 -mb-2 w-4 sm:w-5 h-6 sm:h-7 rounded-sm bg-gradient-to-b from-[#F5D98B] to-[#B8860B] border border-[#022C22]/30 shadow-sm flex items-center justify-center"
                  aria-hidden="true"
                >
                  <span className="w-1 sm:w-1.5 h-3 sm:h-3.5 rounded-full bg-[#022C22]/35" />
                </div>

                {/* Polaroid Card Button (compact 2x2 grid on mobile, gentle tilt & swing on sm+) */}
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`${item.title[lang]} — ${lang === 'gu' ? 'મોટું ચિત્ર જુઓ' : 'View larger'}`}
                  style={{ ['--tilt' as string]: `${item.tiltDeg}deg` }}
                  className="group cursor-pointer w-full max-w-[260px] rounded-md bg-[#FFFBF0] p-2 sm:p-3 pb-3.5 sm:pb-5 border border-[#B8860B]/45 shadow-[0_14px_30px_rgba(22,59,48,0.14)] text-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:[transform:rotate(var(--tilt))] hover:rotate-0 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_rgba(2,44,34,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
                >
                  <div className="relative aspect-square w-full overflow-hidden bg-[#FFFBF0] border border-[#B8860B]/25">
                    <picture>
                      {item.imageSrcSet && (
                        <source
                          type="image/webp"
                          srcSet={item.imageSrcSet}
                          sizes="(max-width: 640px) 44vw, 260px"
                        />
                      )}
                      <img
                        src={item.fallbackSrc}
                        alt={item.title[lang]}
                        width={720}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </picture>

                    {/* Sheer Scalloped Embroidered Veil Lifting Smoothly on Scroll */}
                    <MemoryFabricCover index={idx} reducedMotion={perf.reducedMotion} />
                  </div>

                  <h3 className="mt-2.5 sm:mt-3.5 font-gu-display text-[15px] sm:text-lg font-semibold text-[#163B30] leading-snug">
                    {renderMemoryTitle(item)}
                  </h3>
                  <p className="mt-0.5 text-[11px] sm:text-xs font-gu-sans text-[#064E3B]/88 leading-tight">
                    {item.subtitle[lang]}
                  </p>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Accessible Fullscreen Lightbox */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          onClick={closeModal}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 45) {
              if (dx > 0) showPrev();
              else showNext();
            }
          }}
          className="fixed inset-0 z-[80] bg-[#022C22]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          {/* Close Button */}
          <button
            ref={closeBtnRef}
            type="button"
            onClick={closeModal}
            aria-label={lang === 'gu' ? 'ચિત્ર બંધ કરો' : 'Close gallery view'}
            className="cursor-pointer absolute top-4 right-4 z-20 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#022C22] text-[#F8F6EF] border border-[#D4AF37]/60 hover:bg-[#064E3B] transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Previous Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showPrev();
            }}
            aria-label={lang === 'gu' ? 'અગાઉનું ચિત્ર' : 'Previous memory'}
            className="cursor-pointer hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#022C22]/85 text-[#F8F6EF] border border-[#D4AF37]/60 hover:bg-[#064E3B] transition-colors mr-3 shrink-0"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          {/* Polaroid Lightbox Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-xl bg-[#FFFBF0] p-4 sm:p-6 shadow-[0_28px_72px_rgba(0,0,0,0.55)] border border-[#D4AF37]/65 text-center"
          >
            <div className="aspect-square w-full overflow-hidden rounded-md bg-[#FFFBF0] border border-[#D4AF37]/30">
              <picture>
                <source type="image/webp" srcSet={activeItem.imageSrcSet || activeItem.imageSrc} />
                <img
                  src={activeItem.fallbackSrc}
                  alt={activeItem.title[lang]}
                  className="w-full h-full object-cover"
                />
              </picture>
            </div>

            <p className="mt-4 text-xs font-gu-sans font-semibold text-[#064E3B]">
              {activeItem.subtitle[lang]}
            </p>
            <h3 className="mt-1 font-gu-display text-2xl font-bold text-[#163B30]">
              {renderMemoryTitle(activeItem)}
            </h3>
            <p className="mt-2 font-gu-serif text-sm sm:text-base text-[#345B4E] leading-relaxed">
              {activeItem.caption[lang]}
            </p>

            {/* Mobile Prev / Next controls */}
            <div className="mt-5 flex sm:hidden items-center justify-between gap-3">
              <button
                type="button"
                onClick={showPrev}
                className="cursor-pointer inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-full bg-[#F7F1DF] text-[#064E3B] border border-[#D4AF37] text-xs font-gu-sans font-medium"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{lang === 'gu' ? 'અગાઉ' : 'Prev'}</span>
              </button>
              <span className="text-xs font-gu-sans text-[#345B4E]">
                {(activeIndex ?? 0) + 1} / {memories.length}
              </span>
              <button
                type="button"
                onClick={showNext}
                className="cursor-pointer inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-full bg-[#F7F1DF] text-[#064E3B] border border-[#D4AF37] text-xs font-gu-sans font-medium"
              >
                <span>{lang === 'gu' ? 'આગળ' : 'Next'}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showNext();
            }}
            aria-label={lang === 'gu' ? 'આગળનું ચિત્ર' : 'Next memory'}
            className="cursor-pointer hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#022C22]/85 text-[#F8F6EF] border border-[#D4AF37]/60 hover:bg-[#064E3B] transition-colors ml-3 shrink-0"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};
