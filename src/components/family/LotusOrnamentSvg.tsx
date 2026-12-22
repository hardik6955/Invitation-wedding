import React from 'react';

interface LotusOrnamentSvgProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showFlanks?: boolean;
  variant?: 'lotus' | 'diamond';
}

export const LotusOrnamentSvg: React.FC<LotusOrnamentSvgProps> = ({
  className = '',
  size = 'md',
  showFlanks = true,
  variant = 'lotus',
}) => {
  const iconWidth = size === 'sm' ? 40 : size === 'lg' ? 68 : 54;
  const iconHeight = size === 'sm' ? 24 : size === 'lg' ? 40 : 32;

  return (
    <div
      className={`flex items-center justify-center gap-3 sm:gap-4 select-none ${className}`}
      aria-hidden="true"
    >
      {showFlanks && (
        <div className="flex items-center flex-1 max-w-[110px] sm:max-w-[150px]">
          <span className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#B8860B]/70 to-[#B8860B]" />
          <span className="ml-1.5 h-1.5 w-1.5 rounded-full bg-[#B8860B]/80 shrink-0" />
        </div>
      )}

      {variant === 'lotus' ? (
        <svg
          width={iconWidth}
          height={iconHeight}
          viewBox="0 0 64 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0 overflow-visible"
        >
          {/* Central sacred lotus bud */}
          <path
            d="M32 4C35.2 10.5 36.6 17.5 32 25.5C27.4 17.5 28.8 10.5 32 4Z"
            fill="#F5D98B"
            fillOpacity="0.22"
            stroke="#B8860B"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="family-draw-stroke"
          />
          {/* Inner left & right petals */}
          <path
            d="M31.5 25.5C24.5 22.8 20.2 15.8 20.6 9.5C25.5 11.4 29.4 16.5 31.5 25.5Z"
            fill="#F5D98B"
            fillOpacity="0.16"
            stroke="#B8860B"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="family-draw-stroke"
          />
          <path
            d="M32.5 25.5C39.5 22.8 43.8 15.8 43.4 9.5C38.5 11.4 34.6 16.5 32.5 25.5Z"
            fill="#F5D98B"
            fillOpacity="0.16"
            stroke="#B8860B"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="family-draw-stroke"
          />
          {/* Outer flaring petals */}
          <path
            d="M30.5 26.5C22 26.8 14.5 22.8 10.5 16.5C16.2 15.8 23.2 18.8 30.5 26.5Z"
            stroke="#B8860B"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="family-draw-stroke"
          />
          <path
            d="M33.5 26.5C42 26.8 49.5 22.8 53.5 16.5C47.8 15.8 40.8 18.8 33.5 26.5Z"
            stroke="#B8860B"
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="family-draw-stroke"
          />
          {/* Base calyx & center jewel */}
          <path
            d="M21 29.5C26 27.2 38 27.2 43 29.5"
            stroke="#B8860B"
            strokeWidth="1.3"
            strokeLinecap="round"
            className="family-draw-stroke"
          />
          <circle cx="32" cy="33.5" r="1.7" fill="#B8860B" />
          <circle cx="6.5" cy="24" r="1.2" fill="#B8860B" fillOpacity="0.65" />
          <circle cx="57.5" cy="24" r="1.2" fill="#B8860B" fillOpacity="0.65" />
        </svg>
      ) : (
        <svg
          width="36"
          height="22"
          viewBox="0 0 36 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
        >
          <path
            d="M18 3L25 11L18 19L11 11L18 3Z"
            fill="#F5D98B"
            fillOpacity="0.2"
            stroke="#B8860B"
            strokeWidth="1.3"
            className="family-draw-stroke"
          />
          <path d="M18 7.2L21.5 11L18 14.8L14.5 11L18 7.2Z" fill="#B8860B" />
          <circle cx="5" cy="11" r="1.4" fill="#B8860B" fillOpacity="0.7" />
          <circle cx="31" cy="11" r="1.4" fill="#B8860B" fillOpacity="0.7" />
        </svg>
      )}

      {showFlanks && (
        <div className="flex items-center flex-1 max-w-[110px] sm:max-w-[150px]">
          <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-[#B8860B]/80 shrink-0" />
          <span className="h-[1px] w-full bg-gradient-to-l from-transparent via-[#B8860B]/70 to-[#B8860B]" />
        </div>
      )}
    </div>
  );
};
