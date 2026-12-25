import React from 'react';
import { ChevronDown, ChevronUp, MapPin, Phone, Home, Sparkles } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { HeritagePlaqueFrame } from './HeritagePlaqueFrame';
import { LotusOrnamentSvg } from './LotusOrnamentSvg';

interface ExtendedFamilyDrawerProps {
  lang: Language;
  isOpen: boolean;
  onToggle: () => void;
  enableOrbit?: boolean;
}

const PanelDivider: React.FC = () => (
  <div className="mx-auto my-3 flex items-center justify-center gap-2 w-36" aria-hidden="true">
    <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B8860B]/80" />
    <span className="w-1.5 h-1.5 rotate-45 bg-[#B8860B]" />
    <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B8860B]/80" />
  </div>
);

export const ExtendedFamilyDrawer: React.FC<ExtendedFamilyDrawerProps> = ({
  lang,
  isOpen,
  onToggle,
  enableOrbit = true,
}) => {
  const { families } = weddingConfig;

  return (
    <div className="mt-4 sm:mt-5 relative z-10">
      {/* Minimal Heritage Pill Toggle */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls="extended-family-drawer"
          className="inline-flex items-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full border border-[#B8860B]/70 bg-[#FFFBF0]/90 text-[#064E3B] hover:bg-[#064E3B] hover:text-[#F8F6EF] hover:border-[#064E3B] transition-all duration-300 font-gu-sans text-sm font-semibold shadow-[0_6px_18px_rgba(22,59,48,0.08)] cursor-pointer"
        >
          <span>
            {lang === 'gu'
              ? isOpen
                ? 'નિમંત્રક તથા મોસાળ પક્ષ બંધ કરો'
                : 'નિમંત્રક, મોસાળ તથા સ્નેહી પરિવારજનો'
              : isOpen
              ? 'Hide Extended Family'
              : 'Nimantrak, Mosal & Extended Family'}
          </span>
          {isOpen ? (
            <ChevronUp className="w-4 h-4 shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 shrink-0" />
          )}
        </button>
      </div>

      {isOpen && (
        <div
          id="extended-family-drawer"
          className="mt-5 sm:mt-6 p-4 sm:p-7 lg:p-9 relative text-[#163B30]"
        >
          <HeritagePlaqueFrame orbitDelaySec={-0.9} enableOrbit={enableOrbit} />

          {/* Top Heritage Crest Title */}
          <div className="relative z-10 text-center mb-5 sm:mb-6">
            <LotusOrnamentSvg
              variant="lotus"
              size="sm"
              showFlanks={true}
              className="mx-auto w-44 sm:w-56 mb-1.5"
            />
            <p className="font-gu-sans text-xs sm:text-[13px] font-semibold text-[#064E3B]/85">
              {lang === 'gu'
                ? '॥ નિમંત્રક, મોસાળ પક્ષ તથા સ્નેહી પરિવારજનો ॥'
                : 'Warm Hosts, Maternal & Extended Families'}
            </p>
          </div>

          {/* Balanced 2x2 Editorial Grid: Nimantrak · Mosal · Ben-Banevi · Darshanabhilashi */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
            {/* Panel 1: Nimantrak (Hosts & Contact Numbers) */}
            <div className="rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between text-center">
              <div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center gap-1.5 font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                    <Home className="w-4 h-4 text-[#B8860B] shrink-0" aria-hidden="true" />
                    <h4>{families.nimantrak.heading[lang]}</h4>
                  </div>
                  <PanelDivider />
                </div>

                {/* Host Names */}
                <ul className="divide-y divide-[#B8860B]/20">
                  {families.nimantrak.names.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-2 font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#163B30] flex items-center justify-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#B8860B]/80 shrink-0" aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>

                {/* Shared Contact Numbers Below Both Names */}
                <div className="mt-3.5 pt-3 border-t border-[#B8860B]/20 flex flex-wrap items-center justify-center gap-2.5">
                  {families.nimantrak.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full bg-[#064E3B]/8 border border-[#B8860B]/45 px-3.5 py-1.5 font-gu-sans text-xs sm:text-[13.5px] font-semibold text-[#064E3B] hover:border-[#064E3B] hover:bg-[#F7F1DF] transition-colors shadow-[0_2px_8px_rgba(22,59,48,0.04)]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#064E3B] shrink-0" aria-hidden="true" />
                      <span className="whitespace-nowrap">{phone.display[lang]}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Residence Address Footer Strip */}
              <div className="mt-4 pt-3.5 border-t border-[#B8860B]/25 flex items-start justify-center gap-2 text-center">
                <MapPin className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-gu-serif text-[13.5px] sm:text-sm text-[#163B30]/90 leading-relaxed">
                  {families.nimantrak.address[lang]}
                </p>
              </div>
            </div>

            {/* Panel 2: Mosal Paksh */}
            <div className="rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between text-center">
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                  {families.mosal.heading[lang]}
                </h4>
                <span className="mt-1 inline-block rounded-full border border-[#B8860B]/45 bg-[#F7F1DF]/70 px-3 py-0.5 font-gu-sans text-xs font-semibold text-[#064E3B]/90">
                  {lang === 'gu' ? 'વાઘેલા પરિવાર' : 'Vaghela Family'}
                </span>
                <PanelDivider />

                <ul className="divide-y divide-[#B8860B]/20">
                  {families.mosal.names.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-2 font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#163B30] flex items-center justify-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#B8860B]/80 shrink-0" aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#B8860B]/20 font-gu-sans text-[11.5px] text-[#064E3B]/75">
                {lang === 'gu' ? 'સ્નેહભર્યું આમંત્રણ · મોસાળ પક્ષ' : 'Warm Blessings · Maternal Family'}
              </div>
            </div>

            {/* Panel 3: Ben-Banevi (Sisters & Brothers-in-Law) */}
            <div className="rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between text-center">
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                  {families.benBanevi.heading[lang]}
                </h4>
                <PanelDivider />

                <ul className="divide-y divide-[#B8860B]/20">
                  {families.benBanevi.names.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-2.5 font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#163B30] flex items-center justify-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#B8860B]/80 shrink-0" aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-[#B8860B]/20 flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#B8860B]" aria-hidden="true" />
                <p className="font-gu-sans text-[11.5px] text-[#064E3B]/80 leading-snug">
                  {lang === 'gu' ? 'સ્નેહભર્યું આમંત્રણ · બેન-બનેવી' : 'Warm Blessings · Sisters & Brothers-in-Law'}
                </p>
              </div>
            </div>

            {/* Panel 4: Darshanabhilashi */}
            <div className="rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between text-center">
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                  {families.darshanabhilashi.heading[lang]}
                </h4>
                <span className="mt-1 inline-block rounded-full border border-[#B8860B]/45 bg-[#F7F1DF]/70 px-3 py-0.5 font-gu-sans text-xs font-semibold text-[#064E3B]/90">
                  {lang === 'gu' ? 'રાઠોડ પરિવાર' : 'Rathod Family'}
                </span>
                <PanelDivider />

                <ul className="divide-y divide-[#B8860B]/20">
                  {families.darshanabhilashi.names.map((item, idx) => (
                    <li
                      key={idx}
                      className="py-2 font-gu-serif text-[14.5px] sm:text-[15.5px] font-medium text-[#163B30] flex items-center justify-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rotate-45 bg-[#B8860B]/80 shrink-0" aria-hidden="true" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 pt-3 border-t border-[#B8860B]/20 flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#B8860B]" aria-hidden="true" />
                <p className="font-gu-sans text-[11.5px] text-[#064E3B]/80 leading-snug">
                  {lang === 'gu' ? 'સ્નેહભર્યો આવકાર · રાઠોડ પરિવાર' : 'With Warm Welcome · Rathod Family'}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Full-Width Tahuko & Lineage Strip */}
          <div className="relative z-10 mt-5 sm:mt-6 rounded-2xl border border-[#B8860B]/35 bg-gradient-to-b from-[#FFFDF6]/85 to-[#FFFBF0]/95 p-4 sm:p-6 text-center">
            <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
              {families.tahuko.heading[lang]}
            </h4>
            <p className="mt-2 font-gu-serif text-[14.5px] sm:text-base text-[#163B30] whitespace-pre-line leading-relaxed max-w-2xl mx-auto">
              {families.tahuko.verse[lang]}
            </p>
            <div className="mt-2.5 inline-flex items-center justify-center rounded-full border border-[#B8860B]/40 bg-[#F7F1DF]/70 px-4 py-1 font-gu-sans text-xs sm:text-sm font-semibold text-[#064E3B]">
              {families.tahuko.children[lang]}
            </div>
            <div className="mt-3.5 pt-3 border-t border-[#B8860B]/25 font-gu-sans text-xs sm:text-sm text-[#163B30]/85">
              {families.lineageRoot[lang]}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
