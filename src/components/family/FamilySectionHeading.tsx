import React from 'react';
import { LotusOrnamentSvg } from './LotusOrnamentSvg';

interface FamilySectionHeadingProps {
  title: string;
}

export const FamilySectionHeading: React.FC<FamilySectionHeadingProps> = ({ title }) => {
  return (
    <header className="family-heading-group flex flex-col items-center text-center mb-3 sm:mb-4">
      <LotusOrnamentSvg size="md" showFlanks={true} className="w-38 sm:w-48 md:w-52 mb-1.5 sm:mb-2" />
      <h2 className="font-gu-display text-[clamp(1.9rem,3.6vw,2.95rem)] font-bold text-[#064E3B] leading-[1.12] tracking-normal">
        {title}
      </h2>
    </header>
  );
};
