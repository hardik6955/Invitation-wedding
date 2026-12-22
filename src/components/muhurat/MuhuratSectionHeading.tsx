import React from 'react';

interface MuhuratSectionHeadingProps {
  subtitle: string;
  heading: string;
  compactTop?: boolean;
}

/**
 * Royal golden lotus crest, scrollwork flourishes, champagne-gold Gujarati heading
 * (`શુભ લગ્ન મુહૂર્ત`), and horizontal hairline-flanked countdown intro.
 */
export const MuhuratSectionHeading: React.FC<MuhuratSectionHeadingProps> = ({
  subtitle,
  heading,
}) => {
  return (
    <header className="muhurat-heading flex flex-col items-center text-center mb-5 sm:mb-6 lg:mb-7">
      {/* Top Golden Lotus Crest Flanked by Delicate Scrollwork Flourishes */}
      <div className="flex items-center justify-center gap-2 sm:gap-3 w-56 sm:w-72 mb-1.5" aria-hidden="true">
        <svg viewBox="0 0 88 22" className="w-16 sm:w-20 h-4 text-[#F5D98B] shrink-0" fill="none">
          <path
            d="M4 11 H34 C44 11, 48 4, 54 6.5 C59 9, 54 15, 62 12 C70 9, 76 4, 84 11"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="48" cy="14.5" r="1.4" fill="#F5D98B" fillOpacity="0.8" />
          <circle cx="71" cy="14" r="1.1" fill="#D4AF37" fillOpacity="0.7" />
        </svg>

        <svg viewBox="0 0 46 30" className="w-9 h-6 sm:w-10 sm:h-7 shrink-0" fill="none">
          <path
            d="M23 2 C26.5 9, 26.5 16, 23 22 C19.5 16, 19.5 9, 23 2 Z"
            fill="#F5D98B"
            stroke="#B8860B"
            strokeWidth="0.75"
          />
          <path
            d="M21 22 C14.5 19.5, 11 13.5, 12.2 8 C16.8 10, 19.5 15, 21 22 Z"
            fill="#D4AF37"
            fillOpacity="0.9"
          />
          <path
            d="M25 22 C31.5 19.5, 35 13.5, 33.8 8 C29.2 10, 26.5 15, 25 22 Z"
            fill="#D4AF37"
            fillOpacity="0.9"
          />
          <path
            d="M19 23 C11.5 23.5, 5.5 20, 3 14.5 C8.8 14, 14 17, 19 23 Z"
            fill="#B8860B"
            fillOpacity="0.82"
          />
          <path
            d="M27 23 C34.5 23.5, 40.5 20, 43 14.5 C37.2 14, 32 17, 27 23 Z"
            fill="#B8860B"
            fillOpacity="0.82"
          />
          <path d="M15 26.5 C20 24.5, 26 24.5, 31 26.5" stroke="#D4AF37" strokeWidth="1.1" strokeLinecap="round" />
        </svg>

        <svg viewBox="0 0 88 22" className="w-16 sm:w-20 h-4 text-[#F5D98B] -scale-x-100 shrink-0" fill="none">
          <path
            d="M4 11 H34 C44 11, 48 4, 54 6.5 C59 9, 54 15, 62 12 C70 9, 76 4, 84 11"
            stroke="currentColor"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          <circle cx="48" cy="14.5" r="1.4" fill="#F5D98B" fillOpacity="0.8" />
          <circle cx="71" cy="14" r="1.1" fill="#D4AF37" fillOpacity="0.7" />
        </svg>
      </div>

      {/* Main Champagne-Gold Gujarati Display Heading (`શુભ લગ્ન મુહૂર્ત`) */}
      <div className="overflow-hidden py-0.5">
        <h2
          className="muhurat-main-title font-gu-display text-[clamp(1.95rem,3.6vw,3.15rem)] font-bold leading-[1.18] tracking-normal"
          style={{
            color: '#F5D98B',
            textShadow: '0 3px 16px rgba(2, 44, 34, 0.72), 0 1px 0 rgba(245, 217, 139, 0.25)',
          }}
        >
          {heading}
        </h2>
      </div>

      {/* Original Gujarati Countdown Introduction Flanked by Thin Gold Rules */}
      <div className="mt-2.5 flex items-center justify-center gap-3 sm:gap-4 w-full max-w-[540px] px-2">
        <span
          className="h-[1px] flex-1 max-w-[64px] sm:max-w-[96px] bg-gradient-to-r from-transparent to-[#D4AF37]/80 muhurat-line-draw"
          aria-hidden="true"
        />
        <p className="font-gu-serif text-[13.5px] sm:text-sm md:text-[15.5px] font-medium text-[#F8F6EF]/95 leading-snug">
          {subtitle}
        </p>
        <span
          className="h-[1px] flex-1 max-w-[64px] sm:max-w-[96px] bg-gradient-to-l from-transparent to-[#D4AF37]/80 muhurat-line-draw"
          aria-hidden="true"
        />
      </div>
    </header>
  );
};
