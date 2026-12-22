import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { GoldenBorderReflection } from './GoldenBorderReflection';

gsap.registerPlugin(ScrollTrigger);

interface RoyalCalendarPlaqueProps {
  lang: Language;
  enableMotion?: boolean;
}

// Multi-cusped Mughal/Gujarati Heritage Plaque SVG Path (pointed crown top + scalloped shoulders + wider lower chamber + pointed ornamental bottom)
const OUTER_PLAQUE_PATH =
  'M 180 5 C 198 26, 226 35, 250 39 C 268 54, 298 60, 318 76 C 334 86, 346 100, 346 122 L 346 408 C 346 426, 332 440, 314 447 C 292 460, 262 464, 242 475 C 218 479, 198 486, 180 496 C 162 486, 142 479, 118 475 C 98 464, 68 460, 46 447 C 28 440, 14 426, 14 408 L 14 122 C 14 100, 26 86, 42 76 C 62 60, 92 54, 110 39 C 134 35, 162 26, 180 5 Z';

const INNER_PLAQUE_PATH =
  'M 180 13 C 196 32, 223 40, 246 44 C 263 58, 292 64, 311 79 C 326 88, 337 101, 337 122 L 337 406 C 337 422, 324 434, 307 441 C 286 453, 257 457, 238 468 C 216 472, 197 478, 180 488 C 163 478, 144 472, 122 468 C 103 457, 74 453, 53 441 C 36 434, 23 422, 23 406 L 23 122 C 23 101, 34 88, 49 79 C 68 64, 97 58, 114 44 C 137 40, 164 32, 180 13 Z';

const GUJ_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

function toGujDigitString(n: number): string {
  return String(n)
    .split('')
    .map((c) => GUJ_DIGITS[Number(c)] ?? c)
    .join('');
}

/**
 * Sculpted ivory handmade-paper architectural calendar plaque featuring double metallic
 * gold rims, travelling golden reflection, Gujarati numeral hierarchy, dynamic January
 * 2027 grid, and an animated heart marker gliding onto 29 January.
 */
export const RoyalCalendarPlaque: React.FC<RoyalCalendarPlaqueProps> = React.memo(({
  lang,
  enableMotion = true,
}) => {
  const { mainDayCard, vikramSamvat } = weddingConfig;
  const calendarGridRef = useRef<HTMLDivElement | null>(null);
  const rovingHeartRef = useRef<HTMLDivElement | null>(null);

  const weekdayOnly =
    lang === 'gu'
      ? mainDayCard.weekday.gu.split('·')[0].trim()
      : mainDayCard.weekday.en.split('·')[0].trim();

  const ceremonyTimeLine =
    lang === 'gu'
      ? mainDayCard.weekday.gu.split('·')[1]?.trim() || 'સાંજે ૬:૩૦ કલાકે'
      : mainDayCard.weekday.en.split('·')[1]?.trim() || '6:30 PM IST (Hasta Melap)';

  // Dynamically compute January 2027 calendar layout
  const year = 2027;
  const monthIndex = 0; // January
  const firstWeekday = new Date(year, monthIndex, 1).getDay(); // 5 (Friday)
  const totalDays = new Date(year, monthIndex + 1, 0).getDate(); // 31

  // Measure actual cell positions & animate the roving heart onto cell 29 cleanly
  useEffect(() => {
    const gridEl = calendarGridRef.current;
    const heartEl = rovingHeartRef.current;
    if (!gridEl || !heartEl) return undefined;

    const getCellOffset = (day: number) => {
      const cell = gridEl.querySelector<HTMLElement>(`[data-cal-day="${day}"]`);
      if (!cell) return null;
      const gRect = gridEl.getBoundingClientRect();
      const cRect = cell.getBoundingClientRect();
      return {
        x: cRect.left - gRect.left + cRect.width * 0.72,
        y: cRect.top - gRect.top - cRect.height * 0.08,
      };
    };

    const placeAtWeddingDay = () => {
      const target = getCellOffset(29);
      if (target) {
        gsap.set(heartEl, { x: target.x, y: target.y, opacity: 1, scale: 1 });
      }
    };

    if (!enableMotion) {
      placeAtWeddingDay();
      window.addEventListener('resize', placeAtWeddingDay);
      return () => window.removeEventListener('resize', placeAtWeddingDay);
    }

    const ctx = gsap.context(() => {
      const pStart = getCellOffset(1);
      const pMid1 = getCellOffset(11);
      const pMid2 = getCellOffset(22);
      const pPre = getCellOffset(28);
      const pEnd = getCellOffset(29);

      if (!pEnd) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: gridEl,
          start: 'top 86%',
          once: true,
        },
      });

      if (pStart && pMid1 && pMid2 && pPre) {
        tl.fromTo(
          heartEl,
          { x: pStart.x, y: pStart.y, opacity: 0, scale: 0.7 },
          { opacity: 1, scale: 1, duration: 0.28, ease: 'power2.out' }
        )
          .to(heartEl, { x: pMid1.x, y: pMid1.y, duration: 0.36, ease: 'sine.inOut' })
          .to(heartEl, { x: pMid2.x, y: pMid2.y, duration: 0.36, ease: 'sine.inOut' })
          .to(heartEl, { x: pPre.x, y: pPre.y, duration: 0.32, ease: 'power1.inOut' })
          .to(heartEl, {
            x: pEnd.x,
            y: pEnd.y,
            scale: 1.15,
            duration: 0.34,
            ease: 'back.out(1.9)',
          })
          .to(heartEl, { scale: 1, duration: 0.2, ease: 'power2.out' });
      } else {
        placeAtWeddingDay();
      }
    }, gridEl);

    const onResize = () => placeAtWeddingDay();
    window.addEventListener('resize', onResize);

    return () => {
      ctx.revert();
      window.removeEventListener('resize', onResize);
    };
  }, [enableMotion]);

  return (
    <div
      className="muhurat-plaque relative w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[356px] mx-auto"
      style={{ colorScheme: 'only light', forcedColorAdjust: 'none' }}
    >
      {/* Restrained Ambient Warm Glow Behind Plaque */}
      <div
        className="pointer-events-none absolute -inset-6 opacity-45"
        style={{
          background:
            'radial-gradient(ellipse 68% 66% at 50% 50%, rgba(245, 217, 139, 0.24) 0%, rgba(245, 217, 139, 0) 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative px-7 pt-8 pb-10 sm:px-9 sm:pt-10 sm:pb-10 text-center text-[#064E3B]">
        {/* Handcrafted Cusped Heritage Plaque SVG Surface + Layered Gold Rim */}
        <svg
          viewBox="0 0 360 500"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 w-full h-full"
          style={{ filter: 'drop-shadow(0 22px 40px rgba(2, 44, 34, 0.58))', colorScheme: 'only light' }}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="royalPlaqueIvory" x1="0" y1="0" x2="0" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBF0" />
              <stop offset="52%" stopColor="#FFFBF0" />
              <stop offset="100%" stopColor="#F7F1DF" />
            </linearGradient>
            <linearGradient id="royalPlaqueGoldRim" x1="0" y1="0" x2="360" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D98B" />
              <stop offset="32%" stopColor="#D4AF37" />
              <stop offset="68%" stopColor="#B8860B" />
              <stop offset="100%" stopColor="#D4AF37" />
            </linearGradient>
            <linearGradient id="royalPlaqueGleam" x1="0" y1="0" x2="360" y2="500" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5D98B" stopOpacity="0" />
              <stop offset="48%" stopColor="#FFFFFF" stopOpacity="0.92" />
              <stop offset="55%" stopColor="#F5D98B" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={OUTER_PLAQUE_PATH}
            fill="url(#royalPlaqueIvory)"
            stroke="url(#royalPlaqueGoldRim)"
            strokeWidth="3.2"
            vectorEffect="non-scaling-stroke"
            className="muhurat-plaque-stroke"
          />

          <path
            d={INNER_PLAQUE_PATH}
            stroke="#B8860B"
            strokeOpacity="0.58"
            strokeWidth="1.05"
            vectorEffect="non-scaling-stroke"
          />

          <GoldenBorderReflection
            path={OUTER_PLAQUE_PATH}
            gradientId="royalPlaqueGleam"
            enableMotion={enableMotion}
            strokeWidth={3.2}
            perimeter={1480}
            highlightLength={145}
            durationSec={13}
          />
        </svg>

        {/* Inner Content Stack Matching Reference Proportions */}
        <div className="relative z-10 flex flex-col items-center">
          {/* 1. Top Emerald-and-Gold Lotus Ornament */}
          <div className="muhurat-plaque-item mb-1.5" aria-hidden="true">
            <svg viewBox="0 0 40 24" className="w-8 h-5" fill="none">
              <path d="M20 2 C22.8 8, 22.8 14, 20 19 C17.2 14, 17.2 8, 20 2 Z" fill="#064E3B" />
              <path d="M18.5 19 C13 17, 10 12, 11 7 C15 9, 17 13.5, 18.5 19 Z" fill="#B8860B" fillOpacity="0.88" />
              <path d="M21.5 19 C27 17, 30 12, 29 7 C25 9, 23 13.5, 21.5 19 Z" fill="#B8860B" fillOpacity="0.88" />
              <path d="M16 20 C10 20.5, 6 17.5, 4 13.5 C8.5 13, 12.5 15.5, 16 20 Z" fill="#F5D98B" />
              <path d="M24 20 C30 20.5, 34 17.5, 36 13.5 C31.5 13, 27.5 15.5, 24 20 Z" fill="#F5D98B" />
            </svg>
          </div>

          {/* 2. THE WEDDING DAY */}
          <p className="muhurat-plaque-item font-en-serif text-[10px] sm:text-[11px] uppercase tracking-[0.2em] font-semibold text-[#064E3B]">
            THE WEDDING DAY
          </p>

          {/* 3. JANUARY 2027 Flanked by Thin Gold Hairlines */}
          <div className="muhurat-plaque-item mt-0.5 flex items-center justify-center gap-2 w-full max-w-[235px]">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B8860B]/60" aria-hidden="true" />
            <p className="font-en-display text-sm sm:text-[15px] font-semibold text-[#B8860B] whitespace-nowrap">
              {mainDayCard.monthEn}
            </p>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B8860B]/60" aria-hidden="true" />
          </div>

          {/* 4. Oversized Gujarati Wedding Numeral (૨૯) Flanked by Embossed Gold Botanical Leaves */}
          <div className="muhurat-plaque-item my-1.5 sm:my-2 flex items-center justify-center gap-3 w-full">
            <svg viewBox="0 0 38 36" className="w-7 h-7 sm:w-8 sm:h-8 text-[#D4AF37] opacity-85 shrink-0" fill="none" aria-hidden="true">
              <path d="M32 28 C20 26, 12 18, 6 6 C14 10, 22 16, 26 24 Z" fill="currentColor" fillOpacity="0.45" />
              <path d="M26 26 C18 28, 10 24, 6 18 C14 18, 21 21, 26 26 Z" fill="currentColor" fillOpacity="0.35" />
              <path d="M30 20 C24 14, 21 8, 22 2 C27 7, 29 13, 30 20 Z" fill="currentColor" fillOpacity="0.4" />
            </svg>

            <span className="font-gu-display text-[4.25rem] sm:text-[4.85rem] font-bold text-[#064E3B] leading-none drop-shadow-[0_2px_0_rgba(255,255,255,0.75)]">
              {lang === 'gu' ? mainDayCard.dayNumeralGu : mainDayCard.dayNumeralEn}
            </span>

            <svg viewBox="0 0 38 36" className="w-7 h-7 sm:w-8 sm:h-8 text-[#D4AF37] -scale-x-100 opacity-85 shrink-0" fill="none" aria-hidden="true">
              <path d="M32 28 C20 26, 12 18, 6 6 C14 10, 22 16, 26 24 Z" fill="currentColor" fillOpacity="0.45" />
              <path d="M26 26 C18 28, 10 24, 6 18 C14 18, 21 21, 26 26 Z" fill="currentColor" fillOpacity="0.35" />
              <path d="M30 20 C24 14, 21 8, 22 2 C27 7, 29 13, 30 20 Z" fill="currentColor" fillOpacity="0.4" />
            </svg>
          </div>

          {/* 5. Decorative Double-Outlined Weekday Pill (`✦ શુક્રવાર ✦`) */}
          <div className="muhurat-plaque-item inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#FFFBF0] to-[#F5D98B] border border-[#B8860B]/80 px-5 py-1 shadow-[0_3px_10px_rgba(6,78,59,0.08),inset_0_0_0_2px_rgba(255,255,255,0.65)]">
            <span className="text-[10px] text-[#B8860B]" aria-hidden="true">✦</span>
            <span className="font-gu-serif text-sm sm:text-[15px] font-bold text-[#163B30]">
              {weekdayOnly}
            </span>
            <span className="text-[10px] text-[#B8860B]" aria-hidden="true">✦</span>
          </div>

          {/* 6. Ceremony Time */}
          <p className="muhurat-plaque-item mt-1.5 font-gu-sans text-xs sm:text-[13px] font-semibold text-[#064E3B]">
            {ceremonyTimeLine}
          </p>

          {/* 7. Mini Lotus Divider */}
          <div className="muhurat-plaque-item my-2 flex items-center justify-center gap-1.5 w-32" aria-hidden="true">
            <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B8860B]/70" />
            <svg viewBox="0 0 24 14" className="w-5 h-3 text-[#B8860B]" fill="currentColor">
              <path d="M12 1 C13.5 4.5, 13.5 8, 12 11 C10.5 8, 10.5 4.5, 12 1 Z" />
              <path d="M10.5 11 C7 9.5, 5.5 6.5, 6.2 4 C8.8 5.2, 10 7.8, 10.5 11 Z" fillOpacity="0.7" />
              <path d="M13.5 11 C17 9.5, 18.5 6.5, 17.8 4 C15.2 5.2, 14 7.8, 13.5 11 Z" fillOpacity="0.7" />
            </svg>
            <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B8860B]/70" />
          </div>

          {/* 8. Verified Vikram Samvat & Tithi */}
          <p className="muhurat-plaque-item font-gu-serif text-xs sm:text-[13px] font-bold text-[#163B30]">
            <span className="text-[#B8860B] mx-1.5" aria-hidden="true">❈</span>
            {vikramSamvat[lang]}
            <span className="text-[#B8860B] mx-1.5" aria-hidden="true">❈</span>
          </p>

          {/* 9. Functional Dynamic January 2027 Calendar Grid + Animated Roving Heart Marker */}
          <div className="muhurat-plaque-item relative mt-2.5 w-full max-w-[234px] sm:max-w-[254px] rounded-xl border border-[#B8860B]/40 bg-[#FFFBF0]/92 px-2.5 py-2 shadow-[inset_0_1px_6px_rgba(184,134,11,0.08)]">
            <div className="grid grid-cols-7 gap-0.5 border-b border-[#B8860B]/25 pb-1 mb-1 text-[10px] font-gu-sans font-bold text-[#B8860B]">
              {(lang === 'gu'
                ? ['ર', 'સો', 'મં', 'બુ', 'ગુ', 'શુ', 'શ']
                : ['S', 'M', 'T', 'W', 'T', 'F', 'S']
              ).map((d, i) => (
                <span key={i} className="text-center leading-none">
                  {d}
                </span>
              ))}
            </div>

            <div
              ref={calendarGridRef}
              className="relative grid grid-cols-7 gap-y-0.5 gap-x-0.5 text-[10.5px] font-gu-sans items-center"
            >
              {/* Dynamic leading offset before Jan 1 */}
              {Array.from({ length: firstWeekday }).map((_, i) => (
                <span key={`pad-${i}`} className="w-[23px] h-[23px] mx-auto" aria-hidden="true" />
              ))}

              {Array.from({ length: totalDays }, (_, idx) => {
                const day = idx + 1;
                const isPreFestivity = day === 28;
                const isMainWedding = day === 29;
                const label = lang === 'gu' ? toGujDigitString(day) : String(day);

                return (
                  <span
                    key={day}
                    data-cal-day={day}
                    className={`relative z-10 mx-auto inline-flex items-center justify-center w-[23px] h-[23px] rounded-full tabular-nums leading-none transition-colors ${
                      isMainWedding
                        ? 'bg-[#064E3B] text-[#F8F6EF] font-bold shadow-[0_3px_10px_rgba(6,78,59,0.38)]'
                        : isPreFestivity
                        ? 'bg-[#F5D98B]/28 text-[#064E3B] font-bold border border-[#B8860B]/65'
                        : 'text-[#163B30]/88'
                    }`}
                  >
                    {label}
                    {isMainWedding && (
                      <svg
                        viewBox="0 0 36 36"
                        className="pointer-events-none absolute -inset-[4px] w-[31px] h-[31px] overflow-visible"
                        aria-hidden="true"
                      >
                        <path
                          className="muhurat-calendar-trace"
                          d="M 18 2.5 C 27.5 2.5, 33.5 9, 33.5 18 C 33.5 27.5, 27 33.5, 18 33.5 C 8.5 33.5, 2.5 27, 2.5 18 C 2.5 9.5, 9 3.5, 19.5 3"
                          fill="none"
                          stroke="#B8860B"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </span>
                );
              })}

              {/* Animated Roving Wedding Heart settling onto 29 January */}
              <div
                ref={rovingHeartRef}
                className="pointer-events-none absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 drop-shadow-[0_2px_4px_rgba(2,44,34,0.45)]"
                >
                  <path
                    d="M12 20.5 C5 15, 2 10.5, 4.5 6.8 C6.5 4, 10 4.5, 12 7.5 C14 4.5, 17.5 4, 19.5 6.8 C22 10.5, 19 15, 12 20.5 Z"
                    fill="#0B6B50"
                    stroke="#F8F6EF"
                    strokeWidth="1.6"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* 10. Celebrations begin note (concise single line) */}
          <p className="muhurat-plaque-item mt-2 font-gu-sans text-[10.5px] sm:text-[11px] font-medium text-[#163B30]/90">
            {mainDayCard.festivitiesNote[lang]}
          </p>

          {/* 11. Bottom Emerald-and-Gold Lotus & Botanical Scroll Crest */}
          <div className="muhurat-plaque-item mt-2 flex items-center justify-center" aria-hidden="true">
            <svg viewBox="0 0 120 26" className="w-28 h-6" fill="none">
              <path
                d="M14 14 C24 9, 34 19, 44 13 M76 13 C86 19, 96 9, 106 14"
                stroke="#B8860B"
                strokeWidth="1.15"
                strokeLinecap="round"
                strokeOpacity="0.85"
              />
              <circle cx="24" cy="15.5" r="1.4" fill="#B8860B" />
              <circle cx="96" cy="15.5" r="1.4" fill="#B8860B" />
              <path d="M60 3 C63 9, 63 14.5, 60 20 C57 14.5, 57 9, 60 3 Z" fill="#064E3B" />
              <path d="M58 20 C51.5 18, 48 13, 49.5 7.5 C53.5 9.5, 56 14, 58 20 Z" fill="#B8860B" fillOpacity="0.88" />
              <path d="M62 20 C68.5 18, 72 13, 70.5 7.5 C66.5 9.5, 64 14, 62 20 Z" fill="#B8860B" fillOpacity="0.88" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
});
RoyalCalendarPlaque.displayName = 'RoyalCalendarPlaque';
