import React from 'react';

interface OrnamentalDividerProps {
  tone?: 'gold' | 'maroon' | 'ivory';
  className?: string;
}

export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  tone = 'gold',
  className = '',
}) => {
  const stroke = tone === 'ivory' ? '#F5D98B' : tone === 'maroon' ? '#064E3B' : '#D4AF37';

  return (
    <div className={`flex items-center justify-center my-4 ${className}`} aria-hidden="true">
      <svg viewBox="0 0 260 28" className="w-44 sm:w-56 h-7" fill="none">
        <line x1="10" y1="14" x2="96" y2="14" stroke={stroke} strokeWidth="1" opacity="0.65" />
        <line x1="164" y1="14" x2="250" y2="14" stroke={stroke} strokeWidth="1" opacity="0.65" />
        <circle cx="106" cy="14" r="2.2" fill={stroke} />
        <circle cx="154" cy="14" r="2.2" fill={stroke} />
        <path
          d="M130 4 C134 9 138 11 142 14 C138 17 134 19 130 24 C126 19 122 17 118 14 C122 11 126 9 130 4 Z"
          stroke={stroke}
          strokeWidth="1.3"
          fill={stroke}
          fillOpacity="0.18"
        />
        <circle cx="130" cy="14" r="2.6" fill={stroke} />
      </svg>
    </div>
  );
};
