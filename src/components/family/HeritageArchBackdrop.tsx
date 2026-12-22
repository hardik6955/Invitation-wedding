import React from 'react';
import { LotusOrnamentSvg } from './LotusOrnamentSvg';

interface HeritageArchBackdropProps {
  /** Whether subtle environmental floral motion is enabled */
  enableMotion?: boolean;
}

export const HeritageArchBackdrop: React.FC<HeritageArchBackdropProps> = ({
  enableMotion = true,
}) => {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Warm ivory textured paper foundation */}
      <div
        className="absolute inset-0 opacity-45 mix-blend-multiply"
        style={{
          backgroundImage: "url('/assets/textures/bridal-white-cotton-paper.webp')",
          backgroundSize: '560px auto',
          backgroundRepeat: 'repeat',
        }}
      />

      {/* Subtle ambient depth: radial center spotlight & subtle edge warm sandstone tint */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 34%, rgba(255,251,240,0.88) 0%, rgba(255,251,240,0.35) 56%, rgba(247,241,223,0.52) 100%)',
        }}
      />

      {/* Top subtle embossed damask/jaali glow band */}
      <div
        className="absolute inset-x-0 top-0 h-32 opacity-20"
        style={{
          background:
            'linear-gradient(180deg, rgba(184,134,11,0.16) 0%, rgba(184,134,11,0.03) 65%, transparent 100%)',
        }}
      />

      {/* Architectural palace sandstone arch & carved lattice silhouette on far right (desktop/tablet landscape) */}
      <div className="hidden lg:block absolute right-0 top-[10%] w-[240px] xl:w-[290px] h-[420px] opacity-[0.26]">
        <img
          src="/assets/backgrounds/palace-hall-ivory-1280.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-right rounded-l-[140px]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 45%, transparent 95%), linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%)',
            WebkitMaskComposite: 'source-in',
            maskImage:
              'linear-gradient(to left, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.35) 45%, transparent 95%), linear-gradient(to bottom, transparent 0%, black 18%, black 80%, transparent 100%)',
            maskComposite: 'intersect',
          }}
        />
      </div>

      {/* Heritage Mughal/Gujarati cusped golden arch header framing the top of the chapter */}
      <svg
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden sm:block absolute inset-x-0 top-0 w-full h-[115px] md:h-[145px] lg:h-[175px]"
      >
        <defs>
          <linearGradient id="familyTopArchGold" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#B8860B" stopOpacity="0.18" />
            <stop offset="20%" stopColor="#B8860B" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#F5D98B" stopOpacity="0.95" />
            <stop offset="80%" stopColor="#B8860B" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#B8860B" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        {/* Outer subtle heritage cusped arch */}
        <path
          d="M 0 198 C 140 198 205 162 270 118 C 315 88 375 94 420 72 C 470 48 530 62 585 36 C 640 10 685 18 720 6 C 755 18 800 10 855 36 C 910 62 970 48 1020 72 C 1065 94 1125 88 1170 118 C 1235 162 1300 198 1440 198"
          stroke="url(#familyTopArchGold)"
          strokeWidth="1.6"
          className="family-arch-stroke"
        />
        {/* Inner delicate companion echo curve */}
        <path
          d="M 40 212 C 165 212 225 174 286 132 C 328 104 385 108 428 88 C 476 64 535 76 588 52 C 642 26 688 32 720 20 C 752 32 798 26 852 52 C 905 76 964 64 1012 88 C 1055 108 1112 104 1154 132 C 1215 174 1275 212 1400 212"
          stroke="url(#familyTopArchGold)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          className="family-arch-stroke"
        />
      </svg>

      {/* Mobile delicate single cusped arch */}
      <svg
        viewBox="0 0 430 130"
        fill="none"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        className="sm:hidden absolute inset-x-0 top-0 w-full h-[108px]"
      >
        <path
          d="M 0 104 C 48 104 72 86 104 64 C 134 44 166 48 190 28 C 204 17 210 12 215 6 C 220 12 226 17 240 28 C 264 48 296 44 326 64 C 358 86 382 104 430 104"
          stroke="#B8860B"
          strokeWidth="1.25"
          strokeOpacity="0.68"
          className="family-arch-stroke"
        />
      </svg>

      {/* Top-left hanging white jasmine spray */}
      <div
        className={`family-floral-corner absolute -top-2 -left-3 sm:-left-1 w-[135px] sm:w-[190px] md:w-[230px] lg:w-[265px] opacity-95 ${
          enableMotion ? 'animate-toran-sway origin-top-left' : ''
        }`}
      >
        <picture>
          <source srcSet="/assets/ornaments/arch-jasmine-corner.webp" type="image/webp" />
          <img
            src="/assets/ornaments/arch-jasmine-corner.webp"
            alt=""
            width={760}
            height={773}
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_10px_18px_rgba(22,59,48,0.14)]"
          />
        </picture>
      </div>

      {/* Bottom warm sandstone hillocks silhouette continuity matching reference bottom band */}
      <div
        className="absolute inset-x-0 bottom-0 h-24 sm:h-32 opacity-35"
        style={{
          background:
            'radial-gradient(ellipse 65% 100% at 15% 100%, rgba(245,217,139,0.45), transparent 70%), radial-gradient(ellipse 65% 100% at 85% 100%, rgba(245,217,139,0.45), transparent 70%)',
        }}
      />

      {/* Lower-left botanical rose & jasmine corner spray */}
      <div
        className="family-floral-corner absolute -bottom-2 -left-3 sm:left-0 w-[105px] sm:w-[145px] md:w-[175px] lg:w-[235px] opacity-95"
      >
        <picture>
          <source srcSet="/assets/ornaments/corner-rose-cluster.webp" type="image/webp" />
          <img
            src="/assets/ornaments/corner-rose-cluster.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(22,59,48,0.16)]"
          />
        </picture>
      </div>

      {/* Lower-right mirrored botanical rose & jasmine corner spray */}
      <div
        className="family-floral-corner absolute -bottom-2 -right-3 sm:right-0 w-[105px] sm:w-[145px] md:w-[175px] lg:w-[235px] opacity-95 -scale-x-100"
      >
        <picture>
          <source srcSet="/assets/ornaments/corner-rose-cluster.webp" type="image/webp" />
          <img
            src="/assets/ornaments/corner-rose-cluster.webp"
            alt=""
            loading="lazy"
            decoding="async"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(22,59,48,0.16)]"
          />
        </picture>
      </div>

      {/* Seamless soft blending feather at top & bottom boundaries into neighboring sections */}
      <div
        className="absolute inset-x-0 top-0 h-8"
        style={{
          background:
            'linear-gradient(180deg, rgba(6,78,59,0.08) 0%, rgba(255,251,240,0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-8"
        style={{
          background:
            'linear-gradient(0deg, rgba(6,78,59,0.08) 0%, rgba(255,251,240,0) 100%)',
        }}
      />

      {/* Centered bottom golden lotus watermark above seamless footer edge */}
      <div className="absolute bottom-2.5 sm:bottom-3 inset-x-0 flex justify-center opacity-85">
        <LotusOrnamentSvg size="md" showFlanks={false} />
      </div>
    </div>
  );
};
