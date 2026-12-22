import React from 'react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { RoyalPortraitChapter } from '../components/wedding/RoyalPortraitChapter';

interface Section04BrideProps {
  lang: Language;
}

export const Section04Bride: React.FC<Section04BrideProps> = ({ lang }) => {
  const { bride, brideFull } = weddingConfig.couple;
  const { brideSide } = weddingConfig.families;

  return (
    <RoyalPortraitChapter
      id="bride"
      lang={lang}
      subjectRole="bride"
      variant="on-ivory"
      portraitSide="left"
      chapterBadgeGu="અધ્યાય ૧"
      chapterBadgeEn="Chapter I"
      eyebrow={bride.eyebrow[lang]}
      familyIdentifier={brideSide.heading[lang]}
      sideBadge={brideSide.badge[lang]}
      primaryName={brideFull[lang]}
      secondaryName={lang === 'gu' ? 'Vandana Ramani' : 'ચિ. વંદના રામાણી'}
      parentsLine={bride.parentsLine[lang]}
      origin={bride.origin[lang]}
      bio={bride.bio[lang]}
      portrait={{
        webp: bride.portrait.webp,
        webpSmall: bride.portrait.webpSmall,
        fallback: bride.portrait.fallback,
        alt: bride.portrait.alt[lang],
      }}
    />
  );
};
