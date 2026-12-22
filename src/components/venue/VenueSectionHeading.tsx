import React from 'react';
import { LotusOrnamentSvg } from '../family/LotusOrnamentSvg';

interface VenueSectionHeadingProps {
  eyebrow: string;
  heading: string;
}

export const VenueSectionHeading: React.FC<VenueSectionHeadingProps> = ({
  eyebrow,
  heading,
}) => {
  return (
    <header className="venue-heading-group flex flex-col items-center text-center mb-6 sm:mb-8">
      <LotusOrnamentSvg size="md" showFlanks={true} className="w-40 sm:w-52 mb-2" />
      <p className="font-gu-sans text-xs sm:text-sm font-semibold text-[#064E3B]">
        {eyebrow}
      </p>
      <h2
        className="mt-1 font-gu-display font-bold text-[#064E3B] leading-[1.16]"
        style={{ fontSize: 'clamp(1.9rem, 3.6vw, 2.95rem)' }}
      >
        {heading}
      </h2>
    </header>
  );
};
