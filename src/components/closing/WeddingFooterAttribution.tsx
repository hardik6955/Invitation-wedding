import React from 'react';
import { Users } from 'lucide-react';
import { CoupleNameLockup } from '../shared/WeddingAmpersand';
import type { Language } from '../../config/weddingConfig';

interface WeddingFooterAttributionProps {
  lang: Language;
  groomLabel: string;
  brideLabel: string;
}

/**
 * Balanced two-column footer attribution anchored beneath a lotus golden divider.
 */
export const WeddingFooterAttribution: React.FC<WeddingFooterAttributionProps> = ({
  lang,
  groomLabel,
  brideLabel,
}) => {
  return (
    <div data-closing-footer className="w-full max-w-[780px] mx-auto flex flex-col items-center">
      {/* Subtle Horizontal Lotus Separator */}
      <div className="flex items-center justify-center gap-3 w-full mb-3.5 sm:mb-4" aria-hidden="true">
        <span className="h-px flex-1 bg-gradient-to-l from-[#F5D98B]/55 to-transparent" />
        <svg viewBox="0 0 36 22" className="w-6 h-4 shrink-0" fill="none">
          <path d="M18 3 C20.5 8 21 12 18 18 C15 12 15.5 8 18 3 Z" fill="#F5D98B" />
          <path d="M16 6 C11 8 8 13 13 18 C15 15 15.5 11 16 6 Z" fill="#B8860B" opacity="0.9" />
          <path d="M20 6 C25 8 28 13 23 18 C21 15 20.5 11 20 6 Z" fill="#B8860B" opacity="0.9" />
        </svg>
        <span className="h-px flex-1 bg-gradient-to-r from-[#F5D98B]/55 to-transparent" />
      </div>

      {/* Balanced Two-Column Closing Attribution */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-2 sm:gap-4 md:gap-6 text-xs sm:text-[13px] font-gu-sans text-[#F8F6EF]/85 leading-relaxed">
        <div className="inline-flex items-center justify-center gap-2 text-center">
          <Users className="w-3.5 h-3.5 text-[#F5D98B]/90 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'gu' ? 'શુભ નિમંત્રક – ' : 'With Warm Regards – '}
            <CoupleNameLockup groom={groomLabel} bride={brideLabel} tone="on-dark" size="inline" />
          </span>
        </div>

        <span
          className="hidden md:inline-block h-4 w-px bg-[#F5D98B]/45 shrink-0"
          aria-hidden="true"
        />

        <div className="inline-flex items-start sm:items-center justify-center gap-1.5 text-center">
          <Users className="w-3.5 h-3.5 mt-0.5 sm:mt-0 text-[#F5D98B]/90 shrink-0" aria-hidden="true" />
          <span>
            {lang === 'gu'
              ? 'આંકોલિયા અને રામાણી પરિવાર તરફથી સ્નેહભર્યું આમંત્રણ'
              : 'Cordial invitation from the Ankolia & Ramani Families'}
          </span>
        </div>
      </div>
    </div>
  );
};
