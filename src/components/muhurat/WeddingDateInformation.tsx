import React from 'react';
import { CalendarDays, Clock, MapPin, ArrowRight } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';

interface WeddingDateInformationProps {
  lang: Language;
}

/**
 * Displays verified wedding date/time/venue info row with delicate vertical gold rules,
 * centered lotus divider, and side-by-side royal Directions & Event Schedule action pills.
 */
export const WeddingDateInformation: React.FC<WeddingDateInformationProps> = ({ lang }) => {
  const { venue } = weddingConfig;

  const handleOpenCeremonies = () => {
    window.dispatchEvent(new CustomEvent('kankotri:open-ceremonies'));
    const target = document.getElementById('kankotri');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="muhurat-fade-item w-full mt-6 sm:mt-7 flex flex-col items-center text-center">
      {/* Structured Info Row with Icons & Thin Vertical Gold Dividers */}
      <div className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-2 sm:gap-x-4 text-[#F8F6EF]/95 font-gu-sans text-xs sm:text-[13.5px] leading-relaxed max-w-[650px]">
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <CalendarDays className="w-3.5 h-3.5 text-[#F5D98B] shrink-0" aria-hidden="true" />
          <span>
            {lang === 'gu'
              ? 'તા. ૨૮-૦૧-૨૦૨૭, પોષ વદ ૮ (ગુરુવાર)'
              : 'Thu, 28 Jan 2027 (Posh Vad 8)'}
          </span>
        </span>

        <span
          className="hidden sm:inline-block h-3.5 w-[1px] bg-[#F5D98B]/40"
          aria-hidden="true"
        />

        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <Clock className="w-3.5 h-3.5 text-[#F5D98B] shrink-0" aria-hidden="true" />
          <span>{lang === 'gu' ? 'બપોરે ૧૨:૧૦ (IST)' : '12:10 PM (IST)'}</span>
        </span>

        <span
          className="hidden sm:inline-block h-3.5 w-[1px] bg-[#F5D98B]/40"
          aria-hidden="true"
        />

        <span className="inline-flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#F5D98B] shrink-0" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ' : 'Sahajanand Society, Bhavnagar Road, Botad'}</span>
        </span>
      </div>

      {/* Subtle Centered Lotus Separator */}
      <div
        className="my-4 sm:my-5 flex items-center justify-center gap-3 w-full max-w-[520px]"
        aria-hidden="true"
      >
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#B8860B]/65 to-[#F5D98B]/80" />
        <svg viewBox="0 0 32 20" className="w-6 h-3.5 text-[#F5D98B] shrink-0" fill="currentColor">
          <path d="M16 2 C18 6, 18 10, 16 14 C14 10, 14 6, 16 2 Z" />
          <path d="M14.5 14 C10 12, 8 8, 9 4.5 C12 6.5, 14 9.5, 14.5 14 Z" fillOpacity="0.72" />
          <path d="M17.5 14 C22 12, 24 8, 23 4.5 C20 6.5, 18 9.5, 17.5 14 Z" fillOpacity="0.72" />
        </svg>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#B8860B]/65 to-[#F5D98B]/80" />
      </div>

      {/* Dual Royal Action Buttons */}
      <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
        {/* Primary Embossed Ivory-Gold Venue Directions Pill */}
        <a
          href={venue.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative overflow-hidden cursor-pointer inline-flex items-center justify-center gap-2.5 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-gradient-to-b from-[#FFFBF0] via-[#F5D98B] to-[#D4AF37] text-[#064E3B] border border-[#F5D98B] font-gu-sans text-[13.5px] sm:text-sm font-bold shadow-[0_8px_22px_rgba(2,44,34,0.45),inset_0_0_0_2px_rgba(184,134,11,0.38)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(2,44,34,0.52)] focus-visible:outline-2 focus-visible:outline-[#F5D98B]"
        >
          <span
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/55 to-transparent"
            aria-hidden="true"
          />
          <MapPin className="relative z-10 w-4 h-4 text-[#064E3B] shrink-0" aria-hidden="true" />
          <span className="relative z-10 whitespace-nowrap">
            {lang === 'gu' ? 'લગ્ન સ્થળ — દિશા નિર્દેશ' : 'Wedding Venue — Directions'}
          </span>
          <ArrowRight
            className="relative z-10 w-4 h-4 text-[#064E3B] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
            aria-hidden="true"
          />
        </a>

        {/* Secondary Transparent Emerald-Gold Event Schedule Pill */}
        <button
          type="button"
          onClick={handleOpenCeremonies}
          className="group relative overflow-hidden cursor-pointer inline-flex items-center justify-center gap-2.5 min-h-[46px] w-full sm:w-auto px-6 py-2.5 rounded-full bg-[#022C22]/65 text-[#F8F6EF] border border-[#F5D98B]/80 font-gu-sans text-[13.5px] sm:text-sm font-medium shadow-[0_6px_18px_rgba(2,44,34,0.32)] transition-[transform,background-color,border-color] duration-200 hover:-translate-y-0.5 hover:bg-[#064E3B] hover:border-[#F5D98B] focus-visible:outline-2 focus-visible:outline-[#F5D98B]"
        >
          <span
            className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#F5D98B]/20 to-transparent"
            aria-hidden="true"
          />
          <CalendarDays className="relative z-10 w-4 h-4 text-[#F5D98B] shrink-0" aria-hidden="true" />
          <span className="relative z-10 whitespace-nowrap">
            {lang === 'gu' ? 'કાર્યક્રમની વિગત' : 'Event Schedule'}
          </span>
          <ArrowRight
            className="relative z-10 w-4 h-4 text-[#F5D98B] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0"
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  );
};
