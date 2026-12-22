import React from 'react';

interface StandingDiyaPillarProps {
  className?: string;
  flip?: boolean;
}

export const StandingDiyaPillar: React.FC<StandingDiyaPillarProps> = ({
  className = '',
  flip = false,
}) => {
  return (
    <div
      className={`pointer-events-none select-none ${className}`}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
      aria-hidden="true"
    >
      <svg viewBox="0 0 110 155" className="w-16 sm:w-20 md:w-24 h-auto" fill="none">
        <defs>
          <linearGradient id="pillarBrass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="45%" stopColor="#F5D98B" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>

        {/* Taller brass & marigold pillar */}
        <rect x="27" y="42" width="12" height="96" rx="4" fill="url(#pillarBrass)" />
        <ellipse cx="33" cy="140" rx="18" ry="6" fill="url(#pillarBrass)" />
        {/* Marigold garland wrap */}
        {[52, 66, 80, 94, 108, 122].map((y, idx) => (
          <g key={`t-${y}`}>
            <circle cx={idx % 2 === 0 ? 27 : 39} cy={y} r="5.2" fill="#E88B1C" />
            <circle cx={idx % 2 === 0 ? 39 : 27} cy={y + 4} r="4.6" fill="#F2B330" />
          </g>
        ))}
        {/* Top Diya Flame */}
        <path d="M22 39 Q33 45 44 39 L40 44 Q33 47 26 44 Z" fill="url(#pillarBrass)" />
        <path d="M33 20 C38 28 38 36 33 38 C28 36 28 28 33 20 Z" fill="#FFB830" />
        <path d="M33 25 C36 30 36 35 33 37 C30 35 30 30 33 25 Z" fill="#FFF7D6" />
        <circle cx="33" cy="30" r="14" fill="#FFD166" opacity="0.22" />

        {/* Shorter companion brass pillar */}
        <rect x="66" y="72" width="10" height="68" rx="3.5" fill="url(#pillarBrass)" />
        <ellipse cx="71" cy="141" rx="15" ry="5" fill="url(#pillarBrass)" />
        {[82, 96, 110, 124].map((y, idx) => (
          <g key={`s-${y}`}>
            <circle cx={idx % 2 === 0 ? 66 : 76} cy={y} r="4.5" fill="#D96B18" />
            <circle cx={idx % 2 === 0 ? 76 : 66} cy={y + 3} r="4" fill="#F5BA3B" />
          </g>
        ))}
        <path d="M61 69 Q71 74 81 69 L77 73 Q71 76 65 73 Z" fill="url(#pillarBrass)" />
        <path d="M71 53 C75 60 75 66 71 68 C67 66 67 60 71 53 Z" fill="#FFB830" />
        <path d="M71 57 C73 61 73 65 71 67 C69 65 69 61 71 57 Z" fill="#FFF7D6" />
      </svg>
    </div>
  );
};
