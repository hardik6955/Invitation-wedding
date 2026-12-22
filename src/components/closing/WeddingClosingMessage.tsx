import React from 'react';
import { CoupleNameLockup } from '../shared/WeddingAmpersand';

interface WeddingClosingMessageProps {
  eyebrow: string;
  heading: string;
  message: string;
  groomName: string;
  brideName: string;
}

const LotusDividerIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-5' }) => (
  <svg viewBox="0 0 40 28" className={className} fill="none" aria-hidden="true">
    <path d="M20 4 C23 10 24 15 20 22 C16 15 17 10 20 4 Z" fill="#F5D98B" />
    <path d="M17.5 8 C11 10 8 16 14 22 C16 18 17 14 17.5 8 Z" fill="#F5D98B" opacity="0.92" />
    <path d="M22.5 8 C29 10 32 16 26 22 C24 18 23 14 22.5 8 Z" fill="#F5D98B" opacity="0.92" />
    <path d="M14 13 C6 13 3 18 9 23 C12 20 13 17 14 13 Z" fill="#D4AF37" opacity="0.82" />
    <path d="M26 13 C34 13 37 18 31 23 C28 20 27 17 26 13 Z" fill="#D4AF37" opacity="0.82" />
    <circle cx="20" cy="24.5" r="1.6" fill="#F8F6EF" />
  </svg>
);

const GoldBotanicalSprig: React.FC<{ flip?: boolean; className?: string }> = ({
  flip = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 64 20"
    className={`w-10 sm:w-14 h-auto ${className}`}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M58 10 Q38 10 8 10"
      stroke="#F5D98B"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path d="M44 10 C40 4 33 3 31 8 C35 9 40 10 44 10 Z" fill="#F5D98B" fillOpacity="0.85" />
    <path d="M44 10 C40 16 33 17 31 12 C35 11 40 10 44 10 Z" fill="#F5D98B" fillOpacity="0.85" />
    <path d="M30 10 C26 5 20 4 18 9 C22 10 26 10 30 10 Z" fill="#FAF0C8" fillOpacity="0.88" />
    <path d="M30 10 C26 15 20 16 18 11 C22 10 26 10 30 10 Z" fill="#FAF0C8" fillOpacity="0.88" />
    <circle cx="10" cy="10" r="2.2" fill="#FAF0C8" />
    <circle cx="58" cy="10" r="1.5" fill="#F5D98B" opacity="0.7" />
  </svg>
);

/**
 * Centered editorial Gujarati invitation message, lotus separator drawing reveal,
 * and symmetrically ornamented Akash & Palak lockup.
 */
export const WeddingClosingMessage: React.FC<WeddingClosingMessageProps> = ({
  eyebrow,
  heading,
  message,
  groomName,
  brideName,
}) => {
  return (
    <div className="flex flex-col items-center text-center">
      {/* Golden Eyebrow with Flanking Lines & Diamonds */}
      <div
        data-closing-el
        className="inline-flex items-center justify-center gap-2.5 sm:gap-3.5"
      >
        <span className="hidden xs:inline-block w-8 sm:w-14 h-px bg-gradient-to-l from-[#F5D98B]/85 to-transparent" />
        <span className="w-1.5 h-1.5 rotate-45 bg-[#FAF0C8] shrink-0" aria-hidden="true" />
        <p className="font-gu-sans text-xs sm:text-sm font-medium text-[#F5D98B]">
          {eyebrow}
        </p>
        <span className="w-1.5 h-1.5 rotate-45 bg-[#FAF0C8] shrink-0" aria-hidden="true" />
        <span className="hidden xs:inline-block w-8 sm:w-14 h-px bg-gradient-to-r from-[#F5D98B]/85 to-transparent" />
      </div>

      {/* Main Ceremonial Heading */}
      <h2
        data-closing-el
        className="mt-2 sm:mt-2.5 font-gu-display font-bold text-[#F8F6EF] leading-[1.2] drop-shadow-[0_4px_18px_rgba(2,44,34,0.45)]"
        style={{ fontSize: 'clamp(1.38rem, 4.4vw, 3.15rem)' }}
      >
        {heading}
      </h2>

      {/* Lotus Ornamental Divider */}
      <div
        data-closing-divider
        className="mt-3.5 sm:mt-4 mb-3 sm:mb-4 flex items-center justify-center gap-2.5 w-full max-w-[260px]"
        aria-hidden="true"
      >
        <span className="h-px flex-1 bg-gradient-to-l from-[#F5D98B]/80 to-transparent" />
        <span className="w-1 h-1 rounded-full bg-[#F5D98B]/90" />
        <LotusDividerIcon className="w-7 h-5 shrink-0" />
        <span className="w-1 h-1 rounded-full bg-[#F5D98B]/90" />
        <span className="h-px flex-1 bg-gradient-to-r from-[#F5D98B]/80 to-transparent" />
      </div>

      {/* Verified Gujarati Closing Message */}
      <p
        data-closing-el
        className="font-gu-serif text-[16px] sm:text-[18px] md:text-[19px] text-[#F8F6EF]/92 leading-[1.7] max-w-[560px]"
      >
        {message}
      </p>

      {/* Couple Names with Calligraphic Ampersand & Gold Botanical Sprigs */}
      <div
        data-closing-el
        className="mt-4 sm:mt-5 inline-flex items-center justify-center gap-2.5 sm:gap-4"
      >
        <GoldBotanicalSprig />
        <p
          className="font-gu-display font-bold text-[#F8F6EF] leading-none"
          style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.35rem)' }}
        >
          <CoupleNameLockup groom={groomName} bride={brideName} tone="on-dark" size="display" />
        </p>
        <GoldBotanicalSprig flip />
      </div>
    </div>
  );
};
