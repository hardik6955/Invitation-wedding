import React from 'react';

interface WeddingDateDisplayProps {
  dateText: string;
  samvatText: string;
}

/**
 * Verified auspicious wedding dates flanked by diamond-accented golden rules.
 */
export const WeddingDateDisplay: React.FC<WeddingDateDisplayProps> = ({
  dateText,
  samvatText,
}) => {
  return (
    <div
      data-closing-el
      className="flex items-center justify-center gap-2.5 sm:gap-4 w-full max-w-[540px] px-2"
    >
      <span className="hidden sm:inline-block h-px w-10 md:w-14 bg-gradient-to-l from-[#F5D98B]/75 to-transparent" />
      <span
        className="hidden sm:inline-block w-1.5 h-1.5 rotate-45 border border-[#F5D98B]/90 shrink-0"
        aria-hidden="true"
      />
      <p className="font-gu-serif text-sm sm:text-[17px] font-medium text-[#F8F6EF]/95 leading-snug text-center">
        <span>{dateText}</span>
        <span className="text-[#F5D98B]/90 mx-1.5 sm:mx-2">(</span>
        <span className="text-[#F5D98B]/92">{samvatText}</span>
        <span className="text-[#F5D98B]/90">)</span>
      </p>
      <span
        className="hidden sm:inline-block w-1.5 h-1.5 rotate-45 border border-[#F5D98B]/90 shrink-0"
        aria-hidden="true"
      />
      <span className="hidden sm:inline-block h-px w-10 md:w-14 bg-gradient-to-r from-[#F5D98B]/75 to-transparent" />
    </div>
  );
};
