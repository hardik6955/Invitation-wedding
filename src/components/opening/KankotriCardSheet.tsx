import React from 'react';
import { CalendarDays, MapPin } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { KalashSvg } from '../decorative/SacredSymbols';
import { CoupleNameLockup } from '../shared/WeddingAmpersand';

interface KankotriCardSheetProps {
  lang: Language;
  fullDetailsRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Authentic Handmade-Paper Gujarati Wedding Kankotri seated inside the envelope pocket.
 * Top half is tailored for the iconic Stage D Opened-Envelope framing; lower half
 * progressively unveils full verified family & venue details during Stage E.
 */
export const KankotriCardSheet: React.FC<KankotriCardSheetProps> = ({
  lang,
  fullDetailsRef,
}) => {
  return (
    <div
      className="relative w-full rounded-[14px] overflow-hidden border-[1.5px] border-[#D4AF37] bg-[#FFFBF0] text-[#163B30] shadow-[0_18px_48px_rgba(2,44,34,0.48)]"
      style={{
        backgroundImage: "url('/assets/textures/bridal-white-cotton-paper.webp')",
        backgroundSize: 'cover',
      }}
    >
      {/* Warm Ivory Overlay & Double Gold Inner Frame */}
      <div className="relative m-1.5 sm:m-2 rounded-[10px] border border-[#B8860B]/65 bg-gradient-to-b from-[#FFFBF0]/95 via-[#FFFBF0]/93 to-[#F7F1DF]/95 px-3 pt-2.5 pb-3 sm:px-5 sm:pt-3.5 sm:pb-4 text-center">
        {/* Corner Botanical Paisley Filigree Motifs */}
        <svg
          viewBox="0 0 48 48"
          className="pointer-events-none absolute top-1.5 left-1.5 w-7 h-7 sm:w-9 sm:h-9 text-[#064E3B]"
          fill="none"
          aria-hidden="true"
        >
          <path d="M5 42 C8 22, 22 10, 42 5" stroke="#B8860B" strokeWidth="1.2" />
          <path d="M9 36 C12 22, 22 14, 34 10" stroke="#064E3B" strokeWidth="1.1" strokeOpacity="0.8" />
          <circle cx="17" cy="18" r="2.6" fill="#064E3B" fillOpacity="0.85" />
          <circle cx="24" cy="12" r="2" fill="#B8860B" />
          <circle cx="11" cy="26" r="2" fill="#B8860B" />
        </svg>
        <svg
          viewBox="0 0 48 48"
          className="pointer-events-none absolute top-1.5 right-1.5 w-7 h-7 sm:w-9 sm:h-9 -scale-x-100 text-[#064E3B]"
          fill="none"
          aria-hidden="true"
        >
          <path d="M5 42 C8 22, 22 10, 42 5" stroke="#B8860B" strokeWidth="1.2" />
          <path d="M9 36 C12 22, 22 14, 34 10" stroke="#064E3B" strokeWidth="1.1" strokeOpacity="0.8" />
          <circle cx="17" cy="18" r="2.6" fill="#064E3B" fillOpacity="0.85" />
          <circle cx="24" cy="12" r="2" fill="#B8860B" />
          <circle cx="11" cy="26" r="2" fill="#B8860B" />
        </svg>

        {/* Stage D Upper Portion (Visible immediately above the V-pocket rim) */}
        <p className="font-gu-sans text-[11px] sm:text-[13px] font-bold text-[#064E3B]">
          <span className="text-[#D4AF37] mx-1.5" aria-hidden="true">✦</span>
          {lang === 'gu' ? 'સ્નેહભર્યું આમંત્રણ' : 'Cordial Wedding Invitation'}
          <span className="text-[#D4AF37] mx-1.5" aria-hidden="true">✦</span>
        </p>

        <p className="mt-1 font-gu-sans text-[10px] sm:text-xs font-semibold text-[#163B30]">
          {weddingConfig.invocations.ganesha[lang]}
        </p>

        <p className="mt-1.5 font-gu-serif text-[10px] sm:text-xs text-[#163B30]">
          {lang === 'gu'
            ? 'પરમાર પરિવાર અને રાઠોડ પરિવાર તરફથી'
            : 'From the Parmar & Rathod Families'}
        </p>

        {/* Couple Name Display Flanked by Antique Gold Flourishes */}
        <div className="mt-1 sm:mt-1.5 flex items-center justify-center gap-2 sm:gap-3">
          <svg viewBox="0 0 36 16" className="w-6 sm:w-8 h-3 text-[#B8860B]" fill="none" aria-hidden="true">
            <path d="M35 8 C26 8, 22 2, 14 4 C8 5.5, 4 12, 10 13 C14 13.5, 16 10, 13 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
          <h2 className="font-gu-display text-[clamp(1.25rem,3.6vw,1.95rem)] font-bold text-[#163B30] leading-tight whitespace-nowrap">
            <CoupleNameLockup
              groom={weddingConfig.couple.groomShort[lang]}
              bride={weddingConfig.couple.brideShort[lang]}
              tone="on-ivory"
              size="compact"
            />
          </h2>
          <svg viewBox="0 0 36 16" className="w-6 sm:w-8 h-3 text-[#B8860B] -scale-x-100" fill="none" aria-hidden="true">
            <path d="M35 8 C26 8, 22 2, 14 4 C8 5.5, 4 12, 10 13 C14 13.5, 16 10, 13 8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          </svg>
        </div>

        <p className="mt-0.5 sm:mt-1 font-gu-serif text-[10px] sm:text-xs text-[#163B30] leading-snug">
          {lang === 'gu'
            ? 'ના શુભ લગ્નોત્સવમાં આપશ્રીનું સૌહાર્દપૂર્ણ આમંત્રણ છે.'
            : 'Warmly invite you to grace our auspicious wedding celebration.'}
        </p>

        {/* Three-Column Confirmed Event Highlights (kept inward & above the diagonal V-pocket fold) */}
        <div className="mt-2 sm:mt-2.5 pt-2 border-t border-[#D4AF37]/45 px-2.5 sm:px-5 grid grid-cols-3 gap-1 sm:gap-2.5 items-start text-center">
          <div className="flex flex-col items-center px-1">
            <CalendarDays className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#064E3B] mb-1" aria-hidden="true" />
            <span className="font-gu-sans text-[9.5px] sm:text-[11px] font-bold text-[#163B30] leading-tight">
              {lang === 'gu' ? '૨૭–૨૮ જાન્યુઆરી, ૨૦૨૭' : '27–28 Jan 2027'}
            </span>
            <span className="font-gu-sans text-[8.5px] sm:text-[10px] text-[#345B4E] mt-0.5">
              {lang === 'gu' ? '(બુધવાર – ગુરુવાર)' : '(Wed – Thu)'}
            </span>
          </div>

          <div className="flex flex-col items-center border-x border-[#D4AF37]/40 px-1">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#064E3B] mb-1" aria-hidden="true" />
            <span className="font-gu-sans text-[9.5px] sm:text-[11px] font-bold text-[#163B30] leading-tight">
              {lang === 'gu' ? 'સહજાનંદ સોસાયટી' : 'Sahajanand Society'}
            </span>
            <span className="font-gu-sans text-[8.5px] sm:text-[10px] text-[#345B4E] mt-0.5">
              {lang === 'gu' ? 'ભાવનગર રોડ, બોટાદ' : 'Bhavnagar Rd, Botad'}
            </span>
          </div>

          <div className="flex flex-col items-center px-1">
            <KalashSvg className="w-4 h-4 sm:w-4 sm:h-4 mb-1" />
            <span className="font-gu-sans text-[9.5px] sm:text-[11px] font-bold text-[#163B30] leading-tight">
              {lang === 'gu' ? 'શુભ લગ્નવિધિ' : 'Hasta Melap'}
            </span>
            <span className="font-gu-sans text-[8.5px] sm:text-[10px] text-[#345B4E] mt-0.5">
              {lang === 'gu' ? '૨૮ જાન્યુઆરી · ૧૨:૧૦ PM' : '28 Jan · 12:10 PM'}
            </span>
          </div>
        </div>

        {/* Stage E Expanded Full-Invitation Content (Seated below pocket rim when tucked in Stage D; clearly revealed when Kankotri emerges in Stage E) */}
        <div
          ref={fullDetailsRef}
          className="mt-3 sm:mt-4 pt-3 border-t border-dashed border-[#D4AF37]/55 space-y-1.5 text-center transition-opacity duration-300"
        >
          <p className="font-gu-sans text-[10px] sm:text-xs font-semibold text-[#064E3B]">
            {weddingConfig.invocations.swaminarayan[lang]} · {weddingConfig.vikramSamvat[lang]}
          </p>
          <p className="font-gu-serif text-[10px] sm:text-[11.5px] text-[#163B30] leading-relaxed">
            {weddingConfig.families.eldersWelcome[lang]}
          </p>
          <p className="font-gu-sans text-[9.5px] sm:text-[11px] text-[#345B4E]">
            {lang === 'gu'
              ? 'મંડપ મુહૂર્ત · હલ્દી-પીઠી · રાસ-ગરબા · જાન આગમન · હસ્ત મેળાપ'
              : 'Mandap Muhurat · Haldi · Raas-Garba · Jaan · Hasta Melap'}
          </p>
        </div>
      </div>
    </div>
  );
};
