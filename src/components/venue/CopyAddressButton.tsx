import React from 'react';
import { Check, Copy } from 'lucide-react';
import { type Language } from '../../config/weddingConfig';

interface CopyAddressButtonProps {
  lang: Language;
  copied: boolean;
  onClick: () => void;
}

export const CopyAddressButton: React.FC<CopyAddressButtonProps> = ({
  lang,
  copied,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="venue-action-btn cursor-pointer inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-1.5 rounded-full text-[#064E3B] border border-[#B8860B]/50 bg-[#FFFBF0]/75 font-gu-sans text-xs font-medium transition-colors hover:bg-[#F7F1DF] hover:border-[#B8860B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#064E3B]"
    >
      {copied ? (
        <>
          <Check className="w-3.5 h-3.5 text-[#0B6B50]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સરનામું કૉપી થયું' : 'Address Copied'}</span>
        </>
      ) : (
        <>
          <Copy className="w-3.5 h-3.5 text-[#B8860B]" aria-hidden="true" />
          <span>{lang === 'gu' ? 'સરનામું કૉપી કરો' : 'Copy Address'}</span>
        </>
      )}
    </button>
  );
};
