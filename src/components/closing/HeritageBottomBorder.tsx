import React from 'react';

interface HeritageBottomBorderProps {
  className?: string;
}

/**
 * Continuous antique-gold floral scrollwork heritage trim finishing the very bottom
 * edge of the closing wedding invitation with zero empty trailing space.
 */
export const HeritageBottomBorder: React.FC<HeritageBottomBorderProps> = ({
  className = '',
}) => {
  return (
    <div
      data-closing-bottom-border
      className={`relative w-full bg-[#022C22] border-t border-[#B8860B]/55 ${className}`}
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-hidden="true"
    >
      {/* Top double antique-gold hairline */}
      <div className="h-[1px] w-full bg-gradient-to-r from-[#B8860B]/60 via-[#F5D98B]/85 to-[#B8860B]/60" />

      {/* Repeating Traditional Floral Vine Frieze Pattern */}
      <div
        className="w-full h-5 sm:h-6 overflow-hidden opacity-90"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='96' height='24' viewBox='0 0 96 24' fill='none'%3E%3Cpath d='M0 12 Q12 4 24 12 T48 12 T72 12 T96 12' stroke='%23F5D98B' stroke-opacity='0.65' stroke-width='1.1'/%3E%3Cpath d='M0 12 Q12 20 24 12 T48 12 T72 12 T96 12' stroke='%23B8860B' stroke-opacity='0.55' stroke-width='1'/%3E%3Ccircle cx='24' cy='12' r='3.6' fill='%23F5D98B' fill-opacity='0.82'/%3E%3Ccircle cx='24' cy='12' r='1.4' fill='%23022C22'/%3E%3Ccircle cx='72' cy='12' r='3.6' fill='%23F5D98B' fill-opacity='0.82'/%3E%3Ccircle cx='72' cy='12' r='1.4' fill='%23022C22'/%3E%3Cpath d='M48 6 L52 12 L48 18 L44 12 Z' fill='%23FAF0C8' fill-opacity='0.75'/%3E%3Cpath d='M12 12 L15 9 M12 12 L15 15 M36 12 L33 9 M36 12 L33 15 M60 12 L63 9 M60 12 L63 15 M84 12 L81 9 M84 12 L81 15' stroke='%23F5D98B' stroke-opacity='0.6' stroke-width='0.9'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat-x',
          backgroundPosition: 'center',
          backgroundSize: '96px 24px',
        }}
      />

      {/* Bottom warm gold finishing rule */}
      <div className="h-[2px] w-full bg-gradient-to-r from-[#B8860B]/80 via-[#F5D98B] to-[#B8860B]/80" />
    </div>
  );
};
