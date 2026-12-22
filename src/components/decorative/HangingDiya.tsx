import React from 'react';

interface HangingDiyaProps {
  className?: string;
  chainHeight?: number;
}

export const HangingDiya: React.FC<HangingDiyaProps> = ({
  className = '',
  chainHeight = 96,
}) => {
  const linkCount = Math.max(4, Math.floor(chainHeight / 14));

  return (
    <div className={`pointer-events-none select-none animate-diya-sway ${className}`} aria-hidden="true">
      <svg
        viewBox={`0 0 110 ${chainHeight + 120}`}
        className="w-16 sm:w-20 md:w-24 h-auto overflow-visible drop-shadow-[0_6px_14px_rgba(0,0,0,0.28)]"
        fill="none"
      >
        <defs>
          <radialGradient id="diyaGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE89C" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#F5A623" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="brassMetal" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B8860B" />
            <stop offset="35%" stopColor="#F5D98B" />
            <stop offset="70%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#B8860B" />
          </linearGradient>
        </defs>

        {/* Brass chain links */}
        {Array.from({ length: linkCount }, (_, i) => (
          <ellipse
            key={i}
            cx="55"
            cy={6 + i * 14}
            rx="3.2"
            ry="6.5"
            stroke="url(#brassMetal)"
            strokeWidth="2"
          />
        ))}

        {/* Top ring & ornamental canopy */}
        <circle cx="55" cy={chainHeight + 2} r="6" stroke="url(#brassMetal)" strokeWidth="2.5" />
        <path
          d={`M35 ${chainHeight + 26} Q55 ${chainHeight + 8} 75 ${chainHeight + 26} Z`}
          fill="url(#brassMetal)"
        />
        <line
          x1="55"
          y1={chainHeight + 8}
          x2="55"
          y2={chainHeight + 52}
          stroke="url(#brassMetal)"
          strokeWidth="2.4"
        />

        {/* Side suspension chains */}
        <line x1="39" y1={chainHeight + 26} x2="22" y2={chainHeight + 60} stroke="#D4AF37" strokeWidth="1.4" />
        <line x1="71" y1={chainHeight + 26} x2="88" y2={chainHeight + 60} stroke="#D4AF37" strokeWidth="1.4" />

        {/* Ambient flame halo */}
        <circle cx="55" cy={chainHeight + 48} r="28" fill="url(#diyaGlow)" />

        {/* Glowing flame */}
        <path
          className="animate-flame"
          d={`M55 ${chainHeight + 30} C61 ${chainHeight + 40} 61 ${chainHeight + 50} 55 ${chainHeight + 53} C49 ${chainHeight + 50} 49 ${chainHeight + 40} 55 ${chainHeight + 30} Z`}
          fill="#FFD15C"
        />
        <path
          className="animate-flame"
          d={`M55 ${chainHeight + 37} C58 ${chainHeight + 43} 58 ${chainHeight + 50} 55 ${chainHeight + 52} C52 ${chainHeight + 50} 52 ${chainHeight + 43} 55 ${chainHeight + 37} Z`}
          fill="#FFF8DF"
        />

        {/* Brass oil bowl */}
        <path
          d={`M18 ${chainHeight + 60} Q55 ${chainHeight + 54} 92 ${chainHeight + 60} L82 ${chainHeight + 73} Q55 ${chainHeight + 82} 28 ${chainHeight + 73} Z`}
          fill="url(#brassMetal)"
        />
        <ellipse cx="55" cy={chainHeight + 60} rx="37" ry="4.5" fill="#F5D98B" opacity="0.7" />
        {/* Bottom finial & dangling bells */}
        <path
          d={`M48 ${chainHeight + 77} L62 ${chainHeight + 77} L55 ${chainHeight + 94} Z`}
          fill="url(#brassMetal)"
        />
        <circle cx="55" cy={chainHeight + 98} r="4" fill="#F5D98B" />
        <circle cx="28" cy={chainHeight + 79} r="2.6" fill="#F5D98B" />
        <circle cx="82" cy={chainHeight + 79} r="2.6" fill="#F5D98B" />
      </svg>
    </div>
  );
};
