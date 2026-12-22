import React, { useState } from 'react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { HeritagePlaqueFrame } from './HeritagePlaqueFrame';

type FamilySideData = typeof weddingConfig.families.brideSide;

interface FamilyDetailsCardProps {
  side: FamilySideData;
  lang: Language;
  alignDirection: 'left' | 'right';
  orbitDelaySec?: number;
  enableOrbit?: boolean;
}

const LotusHorizontalDivider: React.FC<{ widthClass?: string }> = ({
  widthClass = 'w-44 sm:w-52',
}) => (
  <div
    className={`family-card-reveal relative z-10 mx-auto my-2.5 sm:my-3.5 flex items-center justify-center gap-2 ${widthClass}`}
    aria-hidden="true"
  >
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B8860B]/80 to-[#B8860B]" />
    <svg viewBox="0 0 36 16" className="w-7 h-3 text-[#B8860B] shrink-0" fill="none">
      <circle cx="4" cy="9" r="1.1" fill="currentColor" fillOpacity="0.65" />
      <path d="M18 1.5 C20 5.5, 20 8.5, 18 12 C16 8.5, 16 5.5, 18 1.5 Z" fill="#F5D98B" fillOpacity="0.45" stroke="currentColor" strokeWidth="1" />
      <path d="M17 12 C12.5 10.5, 10.5 7, 11.5 4 C14.5 5.5, 16 8, 17 12 Z" fill="#F5D98B" fillOpacity="0.28" stroke="currentColor" strokeWidth="0.9" />
      <path d="M19 12 C23.5 10.5, 25.5 7, 24.5 4 C21.5 5.5, 20 8, 19 12 Z" fill="#F5D98B" fillOpacity="0.28" stroke="currentColor" strokeWidth="0.9" />
      <circle cx="32" cy="9" r="1.1" fill="currentColor" fillOpacity="0.65" />
    </svg>
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B8860B]/80 to-[#B8860B]" />
  </div>
);

const OrnamentalSideLabel: React.FC<{ text: string }> = ({ text }) => (
  <div className="family-card-label relative z-30 mx-auto -mb-[20px] min-w-[148px] sm:min-w-[162px] h-[40px] flex items-center justify-center px-6">
    {/* Double-Bordered Scalloped Crest Label SVG */}
    <svg
      viewBox="0 0 180 44"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 w-full h-full drop-shadow-[0_4px_10px_rgba(22,59,48,0.10)]"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sideBadgeFill" x1="0" y1="0" x2="0" y2="44" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFDF6" />
          <stop offset="55%" stopColor="#FFFBF0" />
          <stop offset="100%" stopColor="#F7F1DF" />
        </linearGradient>
      </defs>
      {/* Outer crest with subtle upward central lotus peak */}
      <path
        d="M 22 9 L 76 9 C 82 9, 86 5, 90 2 C 94 5, 98 9, 104 9 L 158 9 C 169 9, 177 15, 177 24 C 177 33, 169 39, 158 39 L 22 39 C 11 39, 3 33, 3 24 C 3 15, 11 9, 22 9 Z"
        fill="url(#sideBadgeFill)"
        stroke="#B8860B"
        strokeWidth="1.4"
      />
      {/* Inner delicate gold hairline */}
      <path
        d="M 24 12.5 L 77 12.5 C 83 12.5, 86.5 9, 90 6.5 C 93.5 9, 97 12.5, 103 12.5 L 156 12.5 C 165 12.5, 172 17, 172 24 C 172 31, 165 35.5, 156 35.5 L 24 35.5 C 15 35.5, 8 31, 8 24 C 8 17, 15 12.5, 24 12.5 Z"
        stroke="#F5D98B"
        strokeOpacity="0.72"
        strokeWidth="0.85"
      />
    </svg>

    <span className="relative z-10 mt-1 flex items-center justify-center gap-2">
      <span className="h-1 w-1 rounded-full bg-[#B8860B]" aria-hidden="true" />
      <span className="font-gu-sans text-[13.5px] sm:text-[14.5px] font-semibold text-[#064E3B] leading-none whitespace-nowrap">
        {text}
      </span>
      <span className="h-1 w-1 rounded-full bg-[#B8860B]" aria-hidden="true" />
    </span>
  </div>
);

export const FamilyDetailsCard: React.FC<FamilyDetailsCardProps> = ({
  side,
  lang,
  alignDirection,
  orbitDelaySec = 0,
  enableOrbit = true,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className={`family-card family-card-${alignDirection} relative h-full flex flex-col pt-3 transition-transform duration-300 ease-out md:hover:-translate-y-[2px]`}
      aria-label={side.heading[lang]}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Integrated Scalloped Ornamental Crest Label */}
      <OrnamentalSideLabel text={side.badge[lang]} />

      {/* Shaped Ivory Plaque Body */}
      <div className="relative flex-1 flex flex-col justify-start text-center px-5 pt-7 pb-6 sm:px-7 sm:pt-8 sm:pb-7 lg:px-10 lg:pt-8 lg:pb-8">
        <HeritagePlaqueFrame
          orbitDelaySec={orbitDelaySec}
          enableOrbit={enableOrbit}
          isHovered={isHovered}
        />

        {/* Deep Royal Emerald Family Surname */}
        <h3 className="family-card-reveal relative z-10 font-gu-display text-[clamp(1.62rem,2.45vw,2.25rem)] font-bold text-[#064E3B] leading-snug">
          {side.heading[lang]}
        </h3>

        {/* Native Village & City */}
        <p className="family-card-reveal relative z-10 mt-1.5 font-gu-sans text-[clamp(0.92rem,1.22vw,1.08rem)] font-medium text-[#064E3B]/92">
          {side.village[lang]}
        </p>

        {/* First Golden Lotus Horizontal Separator */}
        <LotusHorizontalDivider />

        {/* Structured Family Member Details */}
        <div className="relative z-10 flex-1 flex flex-col justify-center">
          {side.members.map((member, index) => (
            <div key={member.role.en} className="family-card-reveal family-member-item">
              {index > 0 && <LotusHorizontalDivider widthClass="w-36 sm:w-44" />}
              <div className="font-gu-sans text-[clamp(0.94rem,1.25vw,1.12rem)] font-semibold text-[#064E3B] mb-1">
                {member.role[lang]}
              </div>
              <div className="font-gu-serif text-[clamp(1.06rem,1.45vw,1.28rem)] font-medium text-[#163B30] leading-[1.5]">
                {member.name[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};
