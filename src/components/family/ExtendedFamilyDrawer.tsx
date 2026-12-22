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

          {/* Balanced 3-Panel Editorial Grid: Nimantrak (5) · Mosal (4) · Bhanej (3) */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Panel 1: Nimantrak (Hosts & Contact Numbers) */}
            <div className="md:col-span-2 lg:col-span-5 rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between">
              <div>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center gap-1.5 font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                    <Home className="w-4 h-4 text-[#B8860B] shrink-0" aria-hidden="true" />
                    <h4>{families.nimantrak.heading[lang]}</h4>
                  </div>
                  <PanelDivider />
                </div>

                {/* Full-width aligned host phone cards */}
                <ul className="space-y-2.5">
                  {families.nimantrak.contacts.map((contact) => (
                    <li key={contact.phoneTel}>
                      <a
                        href={`tel:${contact.phoneTel}`}
                        className="group flex items-center justify-between gap-2 min-h-[44px] w-full rounded-xl border border-[#B8860B]/45 bg-[#FFFBF0]/85 px-3.5 py-2 hover:border-[#064E3B]/70 hover:bg-[#F7F1DF] transition-colors shadow-[0_2px_8px_rgba(22,59,48,0.04)]"
                      >
                        <span className="font-gu-serif text-sm sm:text-[15px] font-medium text-[#163B30] group-hover:text-[#064E3B] transition-colors text-left">
                          {contact.name[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-[#064E3B]/8 border border-[#B8860B]/35 px-2.5 py-1 font-gu-sans text-xs sm:text-[13px] font-semibold text-[#064E3B]">
                          <Phone className="w-3 h-3 text-[#064E3B] shrink-0" aria-hidden="true" />
                          <span className="whitespace-nowrap">{contact.phoneDisplay}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Residence Address Footer Strip */}
              <div className="mt-4 pt-3.5 border-t border-[#B8860B]/25 flex items-start justify-center lg:justify-start gap-2 text-center lg:text-left">
                <MapPin className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="font-gu-serif text-[13.5px] sm:text-sm text-[#163B30]/90 leading-relaxed">
                  {families.nimantrak.address[lang]}
                </p>
              </div>
            </div>

            {/* Panel 2: Mosal Paksh (Amreli) */}
            <div className="lg:col-span-4 rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between text-center">
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                  {lang === 'gu' ? '॥ મોસાળ પક્ષ ॥' : 'Maternal Family'}
                </h4>
                <span className="mt-1 inline-block rounded-full border border-[#B8860B]/45 bg-[#F7F1DF]/70 px-3 py-0.5 font-gu-sans text-xs font-semibold text-[#064E3B]/90">
                  {lang === 'gu' ? 'અમરેલી' : 'Amreli'}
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
                {lang === 'gu' ? 'બાંભરોલીયા પરિવાર — અમરેલી' : 'Bambhroliya Family — Amreli'}
              </div>
            </div>

            {/* Panel 3: Bhanej Paksh (Ambardi-Jam) */}
            <div className="lg:col-span-3 rounded-2xl border border-[#B8860B]/40 bg-[#FFFBF0]/85 p-4 sm:p-5 lg:p-6 shadow-[0_6px_18px_rgba(22,59,48,0.05)] flex flex-col justify-between text-center">
              <div>
                <h4 className="font-gu-display text-lg sm:text-xl font-bold text-[#064E3B]">
                  {lang === 'gu' ? '॥ ભાણેજ પક્ષ ॥' : 'Bhanej Family'}
                </h4>
                <span className="mt-1 inline-block rounded-full border border-[#B8860B]/45 bg-[#F7F1DF]/70 px-3 py-0.5 font-gu-sans text-xs font-semibold text-[#064E3B]/90">
                  {lang === 'gu' ? 'આંબરડી-જામ' : 'Ambardi-Jam'}
                </span>
                <PanelDivider />

                <ul className="divide-y divide-[#B8860B]/20">
                  {families.bhanej.names.map((item, idx) => (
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

              {/* Balanced Decorative Motif Footer */}
              <div className="mt-4 pt-3 border-t border-[#B8860B]/20 flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#B8860B]" aria-hidden="true" />
                <p className="font-gu-sans text-[11.5px] text-[#064E3B]/80 leading-snug">
                  {lang === 'gu' ? 'રંઘોળીયા પરિવાર — આંબરડી-જામ' : 'Rangholiya Family — Ambardi-Jam'}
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
