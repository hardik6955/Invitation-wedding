import React from 'react';
import { CalendarDays, Clock, Hourglass, Sparkles } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { useCountdown } from '../../hooks/useCountdown';
import { toGujaratiDigits } from '../../utils/dateUtils';
import { CountdownTile } from './CountdownTile';

interface LiveWeddingCountdownProps {
  lang: Language;
  reducedMotion?: boolean;
}

/**
 * Isolated live wedding timer container so 1-second ticks only re-render the
 * four scalloped numeral tiles rather than the entire Muhurat section.
 */
export const LiveWeddingCountdown: React.FC<LiveWeddingCountdownProps> = ({
  lang,
  reducedMotion = false,
}) => {
  const countdown = useCountdown(weddingConfig.mainCeremonyTargetIso);

  const formatNum = (n: number) =>
    lang === 'gu' ? toGujaratiDigits(n, 2) : String(n).padStart(2, '0');

  const tiles = [
    {
      id: 'days',
      value: formatNum(countdown.days),
      label: lang === 'gu' ? 'દિવસ' : 'Days',
      icon: <CalendarDays className="w-4 h-4 sm:w-[17px] sm:h-[17px]" strokeWidth={1.7} />,
      delay: 0,
    },
    {
      id: 'hours',
      value: formatNum(countdown.hours),
      label: lang === 'gu' ? 'કલાક' : 'Hours',
      icon: <Clock className="w-4 h-4 sm:w-[17px] sm:h-[17px]" strokeWidth={1.7} />,
      delay: -3,
    },
    {
      id: 'minutes',
      value: formatNum(countdown.minutes),
      label: lang === 'gu' ? 'મિનિટ' : 'Minutes',
      icon: <Hourglass className="w-4 h-4 sm:w-[17px] sm:h-[17px]" strokeWidth={1.7} />,
      delay: -6,
    },
    {
      id: 'seconds',
      value: formatNum(countdown.seconds),
      label: lang === 'gu' ? 'સેકન્ડ' : 'Seconds',
      icon: <Sparkles className="w-4 h-4 sm:w-[17px] sm:h-[17px]" strokeWidth={1.7} />,
      delay: -9,
    },
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {countdown.isPast && (
        <p className="mb-3 font-gu-serif text-sm sm:text-base font-medium text-[#F5D98B] text-center">
          {lang === 'gu'
            ? 'શુભ વિવાહની પાવન ઘડી આવી પહોંચી છે!'
            : 'The auspicious wedding celebration has arrived!'}
        </p>
      )}

      {/* Symmetrical 4-column arch grid >=390px, balanced 2x2 on narrow phones (<390px) */}
      <div
        className="w-full max-w-[336px] min-[390px]:max-w-[568px] lg:max-w-[600px] grid grid-cols-2 min-[390px]:grid-cols-4 gap-3 sm:gap-4 lg:gap-5"
        aria-live="off"
      >
        {tiles.map((tile, idx) => (
          <CountdownTile
            key={tile.id}
            value={tile.value}
            label={tile.label}
            icon={tile.icon}
            reducedMotion={reducedMotion}
            showConnectorAfter={idx < tiles.length - 1}
            orbitDelaySec={tile.delay}
          />
        ))}
      </div>
    </div>
  );
};
