import React from 'react';
import { weddingConfig, type Language } from '../config/weddingConfig';
import { RoyalPortraitChapter } from '../components/wedding/RoyalPortraitChapter';

interface Section05GroomProps {
  lang: Language;
}

export const Section05Groom: React.FC<Section05GroomProps> = ({ lang }) => {
  const { groom, groomFull } = weddingConfig.couple;
  const { groomSide } = weddingConfig.families;

  return (
    <RoyalPortraitChapter
      id="groom"
      lang={lang}
      subjectRole="groom"
      variant="on-maroon"
      portraitSide="right"
      chapterBadgeGu="અધ્યાય ૨"
      chapterBadgeEn="Chapter II"
      eyebrow={groom.eyebrow[lang]}
      familyIdentifier={groomSide.heading[lang]}
      sideBadge={groomSide.badge[lang]}
      primaryName={groomFull[lang]}
      secondaryName={lang === 'gu' ? 'Hardik Ankolia' : 'ચિ. હાર્દિક આંકોલિયા'}
      parentsLine={groom.parentsLine[lang]}
      origin={groom.origin[lang]}
      bio={groom.bio[lang]}
      portrait={{
        webp: groom.portrait.webp,
        webpSmall: groom.portrait.webpSmall,
        fallback: groom.portrait.fallback,
        alt: groom.portrait.alt[lang],
      }}
    />
  );
};
