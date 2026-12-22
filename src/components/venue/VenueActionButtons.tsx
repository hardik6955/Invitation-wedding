import React from 'react';
import { Navigation } from 'lucide-react';
import { weddingConfig, type Language } from '../../config/weddingConfig';
import { type VenueFeedback } from '../../hooks/useVenueActions';
import { ShareLocationButton } from './ShareLocationButton';
import { CopyAddressButton } from './CopyAddressButton';

interface VenueActionButtonsProps {
  lang: Language;
  locationCopied: boolean;
  addressCopied: boolean;
  feedback: VenueFeedback | null;
  onShareLocation: () => void;
  onCopyAddress: () => void;
}

export const VenueActionButtons: React.FC<VenueActionButtonsProps> = ({
  lang,
  locationCopied,
  addressCopied,
  feedback,
  onShareLocation,
  onCopyAddress,
}) => {
  const { venue } = weddingConfig;

  return (
    <div className="mt-5 w-full flex flex-col items-center lg:items-start gap-2.5">
      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 w-full">
        <a
          href={venue.googleMapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="venue-action-btn cursor-pointer inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-[#064E3B] text-[#F8F6EF] font-gu-sans text-xs sm:text-sm font-semibold shadow-sm transition-colors hover:bg-[#022C22] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
        >
          <Navigation className="w-4 h-4 text-[#F5D98B]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'દિશા નિર્દેશ મેળવો' : 'Get Directions'}</span>
        </a>

        <ShareLocationButton
          lang={lang}
          copied={locationCopied}
          onClick={onShareLocation}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
        <CopyAddressButton
          lang={lang}
          copied={addressCopied}
          onClick={onCopyAddress}
        />

        {/* Accessible inline toast status feedback (prevents layout shifts) */}
        <span
          role="status"
          aria-live="polite"
          className={`text-xs font-gu-sans font-medium text-[#0B6B50] transition-opacity duration-200 ${
            feedback ? 'opacity-100' : 'opacity-0 pointer-events-none select-none'
          }`}
        >
          {feedback?.message ?? ''}
        </span>
      </div>
    </div>
  );
};
