import React from 'react';
import { type Language } from '../../config/weddingConfig';
import { KankotriCardSheet } from './KankotriCardSheet';
import { PhysicalRibbon, type PhysicalRibbonRefs } from './PhysicalRibbon';

interface InteractivePhysicalEnvelopeProps {
  lang: Language;
  reducedMotion: boolean;
  isOpeningToOpen: boolean;
  isStageDOpened: boolean;
  envelopeOuterRef: React.RefObject<HTMLDivElement | null>;
  envelopeShellRef: React.RefObject<HTMLDivElement | null>;
  hoverTiltRef: React.RefObject<HTMLDivElement | null>;
  sheenRef: React.RefObject<HTMLDivElement | null>;
  flapRef: React.RefObject<HTMLDivElement | null>;
  kankotriClipRef: React.RefObject<HTMLDivElement | null>;
  kankotriSheetRef: React.RefObject<HTMLDivElement | null>;
  fullDetailsRef: React.RefObject<HTMLDivElement | null>;
  pocketRef: React.RefObject<HTMLDivElement | null>;
  pocketClaspRef: React.RefObject<HTMLDivElement | null>;
  sealWrapRef: React.RefObject<HTMLDivElement | null>;
  ribbonRefs: PhysicalRibbonRefs;
  onEnvelopeActivate: () => void;
  onMouseMove: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onMouseLeave: () => void;
}

export const InteractivePhysicalEnvelope: React.FC<InteractivePhysicalEnvelopeProps> = ({
  lang,
  isOpeningToOpen,
  isStageDOpened,
  envelopeOuterRef,
  envelopeShellRef,
  hoverTiltRef,
  sheenRef,
  flapRef,
  kankotriClipRef,
  kankotriSheetRef,
  fullDetailsRef,
  pocketRef,
  pocketClaspRef,
  sealWrapRef,
  ribbonRefs,
  onEnvelopeActivate,
  onMouseMove,
  onMouseLeave,
}) => {
  return (
    <div ref={envelopeOuterRef} className="relative w-full will-change-transform">
      {/* Warm Golden Floor Bounce Beneath Envelope */}
      <div
        className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-[78%] h-5 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(245, 217, 139, 0.65) 0%, rgba(212, 175, 55, 0.2) 60%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={onEnvelopeActivate}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        aria-label={
          isStageDOpened
            ? lang === 'gu'
              ? 'સંપૂર્ણ કંકોત્રી વાંચવા આગળ વધો'
              : 'Continue to full wedding invitation'
            : lang === 'gu'
            ? 'નિમંત્રણ જોવા માટે પરબીડિયા પર ક્લિક કરો અથવા નીચે સ્ક્રોલ કરો.'
            : 'Click or scroll to open wedding invitation envelope'
        }
        className="group relative w-[min(86vw,410px)] sm:w-[min(74vw,430px)] md:w-[min(54vw,440px)] lg:w-[440px] mx-auto block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F5D98B] rounded-xl"
      >
        <div
          ref={hoverTiltRef}
          className="relative aspect-[16/10.2] rounded-xl transition-transform duration-300 ease-out"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Envelope Paper Shell (Moves smoothly downward in Stage E while Kankotri stays crisp) */}
          <div
            ref={envelopeShellRef}
            className="pointer-events-none absolute inset-0 rounded-xl shadow-[0_28px_68px_rgba(2,44,34,0.72)] will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* 1. True 2-Sided Hinged Upper Flap (Flips z-25 -> z-4 seamlessly when past -90deg!) */}
            <div
              ref={flapRef}
              className="envelope-flap pointer-events-none absolute inset-x-0 top-0 h-[59%] z-[25]"
              style={{
                transformOrigin: 'top center',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* OUTER CLOSED FLAP FACE (Visible 0deg -> -90deg) */}
              <div
                className="absolute inset-0 overflow-hidden drop-shadow-[0_6px_14px_rgba(2,44,34,0.28)]"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)',
                  backgroundImage: "url('/assets/textures/bridal-white-cotton-paper.webp')",
                  backgroundSize: 'cover',
                  backgroundColor: '#FFFBF0',
                }}
              >
                <svg viewBox="0 0 440 176" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="phase2FlapOuter" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.94" />
                      <stop offset="100%" stopColor="#EFE6CC" stopOpacity="0.90" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2,0 L438,0 L228,168 Q220,174 212,168 Z"
                    fill="url(#phase2FlapOuter)"
                    stroke="#D4AF37"
                    strokeWidth="1.8"
                  />
                  {/* Embossed Antique Gold Lotus Fan on Closed Flap */}
                  <g stroke="#B8860B" strokeWidth="1.05" fill="#F5D98B" fillOpacity="0.24" opacity="0.86">
                    <path d="M220 28 C228 42, 228 58, 220 70 C212 58, 212 42, 220 28 Z" />
                    <path d="M214 68 C202 58, 194 44, 196 34 C206 42, 214 54, 218 68 Z" />
                    <path d="M226 68 C238 58, 246 44, 244 34 C234 42, 226 54, 222 68 Z" />
                    <path d="M196 68 C178 66, 162 56, 154 44 C170 46, 184 56, 196 68 Z" />
                    <path d="M244 68 C262 66, 278 56, 286 44 C270 46, 256 56, 244 68 Z" />
                    <circle cx="220" cy="18" r="2.2" fill="#D4AF37" />
                  </g>
                </svg>
              </div>

              {/* INNER OPENED FLAP LINING (Visible -90deg -> -180deg, pointing upright UP behind Kankotri!) */}
              <div
                className="absolute inset-0 overflow-hidden drop-shadow-[0_-10px_22px_rgba(2,44,34,0.42)]"
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateX(180deg)',
                  clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                  backgroundImage: "url('/assets/textures/antique-cotton-paper.webp')",
                  backgroundSize: 'cover',
                  backgroundColor: '#F7F1DF',
                }}
              >
                <svg viewBox="0 0 440 176" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
                  <defs>
                    <linearGradient id="phase2FlapInner" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.96" />
                      <stop offset="65%" stopColor="#EFE6CC" stopOpacity="0.94" />
                      <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.95" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2,176 L212,10 Q220,3 228,10 L438,176 Z"
                    fill="url(#phase2FlapInner)"
                    stroke="#D4AF37"
                    strokeWidth="2"
                  />
                  {/* Upright Emerald & Antique Gold Embossed Lotus Crest at Open Apex */}
                  <g stroke="#064E3B" strokeWidth="1.05" fill="#B8860B" fillOpacity="0.28" opacity="0.92">
                    <path d="M220 20 C225 28, 225 36, 220 43 C215 36, 215 28, 220 20 Z" />
                    <path d="M217 42 C209 38, 204 30, 206 23 C212 28, 216 34, 218 42 Z" />
                    <path d="M223 42 C231 38, 236 30, 234 23 C228 28, 224 34, 222 42 Z" />
                    <path d="M214 43 C202 44, 194 40, 190 34 C198 34, 206 38, 214 43 Z" />
                    <path d="M226 43 C238 44, 246 40, 250 34 C242 34, 234 38, 226 43 Z" />
                    <circle cx="220" cy="14" r="1.8" fill="#B8860B" stroke="none" />
                  </g>
                </svg>
              </div>
            </div>

            {/* 2. Recessed Champagne-Gold Pocket Cavity Wall Behind Kankotri (z-8) */}
            <div
              className="pointer-events-none absolute inset-0 z-[8] rounded-xl border-2 border-[#F5D98B]/85 overflow-hidden"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 62%, #D4AF37 0%, #B8860B 62%, #8F6808 100%)',
                boxShadow: 'inset 0 18px 34px rgba(2, 44, 34, 0.55)',
              }}
              aria-hidden="true"
            />
          </div>

          {/* 3. Physical Sliding Kankotri Carrier (Independent of downward envelope shell glide in Stage E!) */}
          <div
            ref={kankotriClipRef}
            className="pointer-events-none absolute inset-x-[6.5%] bottom-0 z-[14]"
            style={{
              clipPath: 'inset(-260% -24px 0px -24px)',
            }}
          >
            <div
              ref={kankotriSheetRef}
              className="w-full opacity-0 will-change-transform origin-bottom"
            >
              <KankotriCardSheet lang={lang} fullDetailsRef={fullDetailsRef} />
            </div>
          </div>

          {/* 4. Opaque Front V-Pocket Folds (Attached cleanly inside envelopeShell displacement via ref sync or second pocket layer at z-22!) */}
          <div
            ref={pocketRef}
            className="pointer-events-none absolute inset-0 z-[22] rounded-xl overflow-hidden drop-shadow-[0_-4px_12px_rgba(2,44,34,0.2)] will-change-transform"
            style={{
              clipPath: 'polygon(0% 0%, 50% 54%, 100% 0%, 100% 100%, 0% 100%)',
              backgroundImage: "url('/assets/textures/antique-cotton-paper.webp')",
              backgroundSize: 'cover',
              backgroundColor: '#F7F1DF',
            }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 440 292" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="phase2PocketLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#EFE6CC" stopOpacity="0.99" />
                </linearGradient>
                <linearGradient id="phase2PocketRight" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFBF0" stopOpacity="0.96" />
                  <stop offset="100%" stopColor="#EBE0C2" stopOpacity="0.99" />
                </linearGradient>
                <linearGradient id="phase2PocketBottom" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F7F1DF" stopOpacity="0.98" />
                  <stop offset="100%" stopColor="#E8D8B0" stopOpacity="1" />
                </linearGradient>
              </defs>

              {/* Left, Right & Bottom Opaque Handmade Paper Pocket Wings */}
              <polygon
                points="0,0 222,158 0,292"
                fill="url(#phase2PocketLeft)"
                stroke="#D4AF37"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <polygon
                points="440,0 218,158 440,292"
                fill="url(#phase2PocketRight)"
                stroke="#D4AF37"
                strokeOpacity="0.72"
                strokeWidth="1.4"
              />
              <polygon
                points="0,292 220,140 440,292"
                fill="url(#phase2PocketBottom)"
                stroke="#D4AF37"
                strokeOpacity="0.9"
                strokeWidth="1.6"
              />

              {/* Raised Blind-Debossed Botanical Branches on Left & Right Wings (matching open reference!) */}
              <g stroke="#B8860B" strokeWidth="1.1" fill="#F5D98B" fillOpacity="0.28" opacity="0.82">
                <path d="M16 274 C24 234, 48 206, 86 184 M24 268 C48 260, 74 242, 94 220 M38 226 C32 214, 34 202, 44 196" />
                <circle cx="52" cy="212" r="4.5" />
                <circle cx="72" cy="198" r="3.2" />
                <circle cx="64" cy="238" r="3.8" />
                <path d="M424 274 C416 234, 392 206, 354 184 M416 268 C392 260, 366 242, 346 220 M402 226 C408 214, 406 202, 396 196" />
                <circle cx="388" cy="212" r="4.5" />
                <circle cx="368" cy="198" r="3.2" />
                <circle cx="376" cy="238" r="3.8" />
              </g>

              {/* Subtle Debossed Lotus Emblem Near Bottom V-Center */}
              <g stroke="#B8860B" strokeWidth="1" fill="#F5D98B" fillOpacity="0.32" opacity="0.85">
                <path d="M220 154 C226 164, 226 174, 220 182 C214 174, 214 164, 220 154 Z" />
                <path d="M214 180 C204 174, 198 164, 200 156 C208 162, 214 170, 217 180 Z" />
                <path d="M226 180 C236 174, 242 164, 240 156 C232 162, 226 170, 223 180 Z" />
              </g>
            </svg>

            {/* Small Emerald & Gold Lotus Pocket Clasp Seal Visible in Stage D */}
            <div
              ref={pocketClaspRef}
              className="absolute left-1/2 top-[76%] -translate-x-1/2 -translate-y-1/2 opacity-0 drop-shadow-[0_6px_14px_rgba(2,44,34,0.45)]"
            >
              <svg viewBox="0 0 64 64" className="w-10 h-10 sm:w-12 sm:h-12" aria-hidden="true">
                <defs>
                  <radialGradient id="claspRedGrad" cx="38%" cy="35%" r="65%">
                    <stop offset="0%" stopColor="#0B6B50" />
                    <stop offset="65%" stopColor="#064E3B" />
                    <stop offset="100%" stopColor="#022C22" />
                  </radialGradient>
                </defs>
                <circle cx="32" cy="32" r="28" fill="#D4AF37" />
                <circle cx="32" cy="32" r="24" fill="url(#claspRedGrad)" stroke="#F5D98B" strokeWidth="1" />
                <path
                  d="M32 18 C35 24, 35 30, 32 35 C29 30, 29 24, 32 18 Z M29 35 C23 32, 20 26, 22 21 C26 24, 29 29, 30 35 Z M35 35 C41 32, 44 26, 42 21 C38 24, 35 29, 34 35 Z M27 36 C21 38, 17 34, 16 29 C21 30, 25 32, 27 36 Z M37 36 C43 38, 47 34, 48 29 C43 30, 39 32, 37 36 Z"
                  fill="none"
                  stroke="#F5D98B"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* 5. Specular Moving Gold Sheen Overlay */}
          <div
            ref={sheenRef}
            className="pointer-events-none absolute inset-0 z-[26] rounded-xl opacity-0 transition-opacity duration-300"
            aria-hidden="true"
          />

          {/* 5b. Physical Maroon & Gold Satin Ribbon + Untying Bow Assembly */}
          <PhysicalRibbon refs={ribbonRefs} />

          {/* 6. Main Scalloped Crimson Wax Seal (`શુભ નિમંત્રણ ખોલો`) + Hand Tap Hint */}
          <div
            className="pointer-events-none absolute left-1/2 top-[56%] z-[32]"
            style={{ transform: 'translate3d(-50%, -50%, 6px)' }}
          >
            <div
              ref={sealWrapRef}
              className="relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
            >
              {!isOpeningToOpen && !isStageDOpened && (
                <>
                  <span
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#F5D98B]/75 animate-tap-ripple"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#F8F6EF]/55 animate-tap-ripple"
                    style={{ animationDelay: '0.95s' }}
                    aria-hidden="true"
                  />
                </>
              )}

              <div className="relative w-[88px] h-[88px] sm:w-[100px] sm:h-[100px] flex items-center justify-center drop-shadow-[0_10px_24px_rgba(2,44,34,0.62)]">
                <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="phase2WaxCrimson" cx="38%" cy="34%" r="65%">
                      <stop offset="0%" stopColor="#0B6B50" />
                      <stop offset="48%" stopColor="#064E3B" />
                      <stop offset="88%" stopColor="#033A2C" />
                      <stop offset="100%" stopColor="#022C22" />
                    </radialGradient>
                  </defs>
                  <path
                    d="M60 4 C69 4,74 10,82 10 C90 10,97 16,102 24 C107 32,114 38,114 48 C114 56,118 62,115 72 C112 80,108 90,100 96 C92 103,86 112,76 113 C67 114,61 118,52 115 C42 112,32 109,24 101 C16 93,9 86,8 75 C7 65,3 59,6 49 C9 39,12 30,20 22 C28 14,35 9,45 8 C52 7,54 4,60 4 Z"
                    fill="url(#phase2WaxCrimson)"
                    stroke="#D4AF37"
                    strokeOpacity="0.65"
                    strokeWidth="1.2"
                  />
                  <circle cx="60" cy="60" r="41" fill="none" stroke="#F5D98B" strokeOpacity="0.55" strokeWidth="1.2" />
                  <circle cx="60" cy="60" r="36" fill="none" stroke="#022C22" strokeOpacity="0.5" strokeWidth="1.4" />
                </svg>

                <div className="relative z-10 flex flex-col items-center justify-center text-center text-[#F8F6EF] leading-tight px-2">
                  <span className="font-gu-display text-[11px] sm:text-xs font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                    {lang === 'gu' ? 'શુભ' : 'Open'}
                  </span>
                  <span className="font-gu-display text-[11px] sm:text-xs font-bold drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                    {lang === 'gu' ? 'નિમંત્રણ' : 'Royal'}
                  </span>
                  <span className="font-gu-display text-[11px] sm:text-xs font-bold text-[#F5D98B] drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                    {lang === 'gu' ? 'ખોલો' : 'Invite'}
                  </span>
                </div>
              </div>

              {!isOpeningToOpen && !isStageDOpened && (
                <div
                  className="pointer-events-none absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 z-40 animate-hand-tap drop-shadow-[0_4px_12px_rgba(2,44,34,0.5)]"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 40 44" className="w-9 h-10 sm:w-10 sm:h-11" fill="none">
                    <circle cx="17.7" cy="6.5" r="4.5" fill="#F5D98B" fillOpacity="0.52" />
                    <path
                      d="M15.2 6.5C15.2 5.1 16.3 4 17.7 4C19.1 4 20.2 5.1 20.2 6.5V16.8C20.9 16.3 21.8 16 22.8 16C24.1 16 25.1 16.8 25.4 17.9C26.1 17.5 27 17.3 27.9 17.5C29.2 17.8 30.2 18.9 30.3 20.2C31.2 20.1 32.1 20.4 32.8 21.1C33.5 21.8 33.8 22.8 33.8 23.9V29.2C33.8 34.4 29.6 38.6 24.4 38.6H21.2C17.8 38.6 14.6 36.8 12.8 33.9L9.4 28.4C8.6 27.2 8.9 25.6 10.1 24.8C11.2 24 12.8 24.3 13.7 25.4L15.2 27.3V6.5Z"
                      fill="#F8F6EF"
                      fillOpacity="0.65"
                      stroke="#022C22"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              )}
            </div>
          </div>
        </div>
      </button>
    </div>
  );
};
