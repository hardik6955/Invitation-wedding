export type Language = 'gu' | 'en';

export interface BilingualText {
  gu: string;
  en: string;
}

export interface CeremonyItem {
  id: string;
  numberGu: string;
  numberEn: string;
  title: BilingualText;
  dateLabel: BilingualText;
  timeLabel: BilingualText;
  isoStart: string;
  isoEnd: string;
  venue: BilingualText;
  hosts?: BilingualText;
  description: BilingualText;
  iconKey: 'ganesha' | 'mandap' | 'haldi' | 'dinner' | 'garba' | 'jaan' | 'hastamelap';
  stillSrc: string;
  stillSrcSet: string;
  stillFallback: string;
  confirmed: boolean;
}

export interface MemoryCardItem {
  id: string;
  title: BilingualText;
  subtitle: BilingualText;
  caption: BilingualText;
  imageSrc: string;
  imageSrcSet?: string;
  fallbackSrc: string;
  isPlaceholderIllustration: boolean;
  tiltDeg: number;
  row: 1 | 2;
}

export interface FamilyMemberLine {
  role: BilingualText;
  name: BilingualText;
}

export const weddingConfig = {
  seo: {
    allowIndexing: false,
    title: {
      gu: 'શુભ વિવાહ — ચિ. હાર્દિક અને ચિ. વંદના | કંકોત્રી',
      en: 'Shubh Vivah — Hardik & Vandana | Wedding Invitation',
    },
    description: {
      gu: 'ચિ. હાર્દિક અને ચિ. વંદનાના શુભ વિવાહ પ્રસંગે પધારવા સ્નેહભર્યું આમંત્રણ — ૨૮–૨૯ જાન્યુઆરી, ૨૦૨૭ | રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ',
      en: 'Cordial invitation to the auspicious wedding of Hardik & Vandana — 28–29 January 2027 at Rangoli Farm, Kathwada, Ahmedabad.',
    },
  },
  timeZone: 'Asia/Kolkata',
  // Main Shubh Vivah / Hasta Melap target from the confirmed Kankotri PDF (29 Jan 2027, 6:30 PM IST)
  // Note: Festivities begin 28 Jan 2027 (Mandap Muhurat 12:00 PM, Haldi-Pithi 3:00 PM, Raas-Garba 9:00 PM)
  weddingStartDateIso: '2027-01-27T12:00:00+05:30',
  mainCeremonyTargetIso: '2027-01-28T18:30:00+05:30',
  vikramSamvat: {
    gu: 'સવંત ૨૦૮૩ · પોષ વદ ૮',
    en: 'Vikram Samvat 2083 · Posh Vad 8',
  },
  dateRangeDisplay: {
    gu: '૨૭–૨૮ જાન્યુઆરી, ૨૦૨૭',
    en: '27–28 January 2027',
  },
  mainDayCard: {
    monthEn: 'JANUARY 2027',
    dayNumeralGu: '૨૮',
    dayNumeralEn: '28',
    festivitiesNote: {
      gu: 'મંગલ પ્રારંભ: ૨૮ જાન્યુઆરી (ગુરુવાર)',
      en: 'Celebrations begin: 28 January (Thursday)',
    },
    weekday: {
      gu: 'શુક્રવાર · સાંજે ૬:૩૦ કલાકે',
      en: 'Friday · 6:30 PM IST (Hasta Melap)',
    },
  },
  invocations: {
    ganesha: {
      gu: '॥ શ્રી ગણેશાય નમઃ ॥',
      en: 'Shri Ganeshaya Namah',
    },
    swaminarayan: {
      gu: '॥ શ્રી સ્વામિનારાયણ નમઃ ॥',
      en: 'Shri Swaminarayan Namah',
    },
    kuldevi: {
      gu: '॥ જય બુટભવાની માં ॥',
      en: 'Jai Butbhavani Maa',
    },
    mangalShloka: {
      gu: 'રિધ્ધિ સિધ્ધિ સહિત પધારજો શ્રી ગૌરીનંદન ગણેશ ।\nસહકુટુંબ સહિત પધારજો શ્રી બ્રહ્મા વિષ્ણુ મહેશ ॥',
      en: 'May Lord Ganesha arrive with Riddhi and Siddhi,\nand may Brahma, Vishnu, and Mahesh bless this sacred union with family.',
    },
  },
  couple: {
    groomShort: { gu: 'હાર્દિક', en: 'Hardik' },
    brideShort: { gu: 'વંદના', en: 'Vandana' },
    groomHonorific: { gu: 'ચિ. હાર્દિક', en: 'Chi. Hardik' },
    brideHonorific: { gu: 'ચિ. વંદના', en: 'Chi. Vandana' },
    groomFull: { gu: 'ચિ. હાર્દિક આંકોલિયા', en: 'Hardik Rathod' },
    brideFull: { gu: 'ચિ. વંદના રામાણી', en: 'Vandana Parmar' },
    // Genuine couple portrait cropped from supplied photograph; solo sections use matching Kankotri miniature art
    usingPlaceholderPortraits: true,
    couplePhoto: {
      webp: '/assets/portraits/couple-akash-palak-840.webp',
      webpSmall: '/assets/portraits/couple-akash-palak-480.webp',
      fallback: '/assets/portraits/couple-akash-palak.jpg',
      alt: {
        gu: 'ચિ. હાર્દિક અને ચિ. વંદનાની અસલી તસવીર',
        en: 'Genuine photograph of Hardik and Vandana together',
      },
    },
    bride: {
      eyebrow: { gu: 'કન્યા પરિચય', en: 'The Bride' },
      origin: { gu: 'ગામ વાઘણીયા-નવા (હાલ અમદાવાદ)', en: 'Vaghaniya-Nava (Presently Ahmedabad)' },
      parentsLine: {
        gu: 'ગં.સ્વ. રશ્મિકાબેન તથા ગૌ.વા. વિનુભાઈ જેરામભાઈ રામાણીની સુપુત્રી',
        en: 'Beloved daughter of Smt. Rashmikaben & Late Shri Vinubhai Jerambhai Ramani',
      },
      bio: {
        gu: 'શ્રી ગણેશજીની કૃપા, રામાણી પરિવારના ઉમદા સંસ્કાર તથા વડીલોના આશીર્વાદ સાથે નવજીવનના પાવન પંથે શુભ પ્રયાણ કરવા સજ્જ ચિ. વંદના.',
        en: 'Poised to embark on the sacred path of a new life with the grace of Lord Ganesha, the noble values of the Ramani family, and the blessings of elders.',
      },
      portrait: {
        webp: '/assets/portraits/bride-illustration-840.webp',
        webpSmall: '/assets/portraits/bride-illustration-480.webp',
        fallback: '/assets/portraits/bride-illustration.jpg',
        alt: {
          gu: 'ચિ. વંદના રામાણી — પરંપરાગત ગુજરાતી કન્યા ચિત્ર',
          en: 'Vandana Parmar — Traditional Gujarati bridal illustration',
        },
      },
    },
    groom: {
      eyebrow: { gu: 'વર પરિચય', en: 'The Groom' },
      origin: { gu: 'ગામ અમરાપુર-ધાનાણી (હાલ સાઉથ બોપલ, અમદાવાદ)', en: 'Amrapur-Dhanani (South Bopal, Ahmedabad)' },
      parentsLine: {
        gu: 'અ.સૌ. કુંદનબેન તથા શ્રી નવનીતભાઈ ગોરધનભાઈ આંકોલિયાના સુપુત્ર',
        en: 'Beloved son of Smt. Kundanben & Shri Navnitbhai Gordhanbhai Ankolia',
      },
      bio: {
        gu: 'શ્રી સ્વામિનારાયણ ભગવાન અને કુળદેવી શ્રી બુટભવાની માતાજીની કૃપા તથા વડીલોના આશીર્વાદ સાથે નવા જીવનની શુભ શરૂઆત કરવા સજ્જ ચિ. હાર્દિક.',
        en: 'Beginning a lifelong journey of companionship, devotion, and shared joy with the grace of elders and family.',
      },
      portrait: {
        webp: '/assets/portraits/groom-illustration-840.webp',
        webpSmall: '/assets/portraits/groom-illustration-480.webp',
        fallback: '/assets/portraits/groom-illustration.jpg',
        alt: {
          gu: 'ચિ. હાર્દિક  — પરંપરાગત ગુજરાતી વર ચિત્ર',
          en: 'Hardik Rathod — Traditional Gujarati groom illustration',
        },
      },
    },
  },
  families: {
    eyebrow: { gu: 'બે પરિવારોનું સ્નેહ મિલન', en: 'Two Families United in Blessings' },
    heading: { gu: 'પરિવાર પરિચય', en: 'The Families' },
    eldersWelcome: {
      gu: 'આપના આગમનને ઉમળકાથી આવકારવા આતુર ગોરધનદાદા તથા ભાનુબાના જય સ્વામિનારાયણ',
      en: 'Eagerly awaiting your gracious presence — Jai Swaminarayan from Gordhandada & Bhanuba',
    },
    brideSide: {
      heading: { gu: 'રામાણી પરિવાર', en: 'Parmar Family' },
      badge: { gu: 'કન્યા પક્ષ', en: "Bride's Family" },
      village: { gu: 'ગામ વાઘણીયા-નવા (હાલ અમદાવાદ)', en: 'Vaghaniya-Nava (Ahmedabad)' },
      members: [
        {
          role: { gu: 'માતાશ્રી', en: 'Mother' },
          name: { gu: 'ગં.સ્વ. રશ્મિકાબેન વિનુભાઈ રામાણી', en: 'Smt. Rashmikaben Vinubhai Ramani' },
        },
        {
          role: { gu: 'પિતાશ્રી (સ્વર્ગસ્થ)', en: 'Father (Late)' },
          name: { gu: 'ગૌ.વા. વિનુભાઈ જેરામભાઈ રામાણી', en: 'Late Shri Vinubhai Jerambhai Ramani' },
        },
      ] as FamilyMemberLine[],
    },
    groomSide: {
      heading: { gu: 'આંકોલિયા પરિવાર', en: 'Rathod Family' },
      badge: { gu: 'વર પક્ષ', en: "Groom's Family" },
      village: { gu: 'ગામ અમરાપુર-ધાનાણી (હાલ અમદાવાદ)', en: 'Amrapur-Dhanani (Presently Ahmedabad)' },
      members: [
        {
          role: { gu: 'માતાશ્રી', en: 'Mother' },
          name: { gu: 'અ.સૌ. કુંદનબેન નવનીતભાઈ આંકોલિયા', en: 'Smt. Kundanben Navnitbhai Ankolia' },
        },
        {
          role: { gu: 'પિતાશ્રી', en: 'Father' },
          name: { gu: 'શ્રી નવનીતભાઈ ગોરધનભાઈ આંકોલિયા', en: 'Shri Navnitbhai Gordhanbhai Ankolia' },
        },
      ] as FamilyMemberLine[],
    },
    nimantrak: {
      heading: { gu: '॥ નિમંત્રક ॥', en: 'With Warm Invitations From' },
      address: {
        gu: '૩૦૧, શિખર શાંતિમ, ગુડ અર્થની સામે, સાઉથ બોપલ, અમદાવાદ.',
        en: '301, Shikhar Shantim, Opp. Good Earth, South Bopal, Ahmedabad',
      },
      contacts: [
        { name: { gu: 'કિશોરભાઈ ગોરધનભાઈ આંકોલિયા', en: 'Kishorbhai G. Ankolia' }, phoneDisplay: '૯૯૦૯૯ ૮૩૭૯૮', phoneTel: '+919909983798' },
        { name: { gu: 'નવનીતભાઈ ગોરધનભાઈ આંકોલિયા', en: 'Navnitbhai G. Ankolia' }, phoneDisplay: '૯૮૨૫૭ ૬૭૭૬૨', phoneTel: '+919825767762' },
        { name: { gu: 'તૃપેશ નવનીતભાઈ આંકોલિયા', en: 'Trupesh N. Ankolia' }, phoneDisplay: '૬૩૫૨૩ ૨૭૫૯૨', phoneTel: '+916352327592' },
      ],
    },
    mosal: {
      heading: { gu: '॥ મોસાળ પક્ષ (અમરેલી) ॥', en: 'Maternal Family (Amreli)' },
      names: [
        { gu: 'શૈલેષભાઈ વશરામભાઈ બાંભરોલીયા', en: 'Shaileshbhai V. Bambhroliya' },
        { gu: 'વિનોદભાઈ વશરામભાઈ બાંભરોલીયા', en: 'Vinodbhai V. Bambhroliya' },
        { gu: 'પ્રશાંત શૈલેષભાઈ બાંભરોલીયા', en: 'Prashant S. Bambhroliya' },
        { gu: 'પ્રદિપ શૈલેષભાઈ બાંભરોલીયા', en: 'Pradip S. Bambhroliya' },
        { gu: 'તક્ષ વિનોદભાઈ બાંભરોલીયા', en: 'Taksh V. Bambhroliya' },
      ],
    },
    bhanej: {
      heading: { gu: '॥ ભાણેજ પક્ષ (આંબરડી-જામ) ॥', en: 'Bhanej Family (Ambardi-Jam)' },
      names: [
        { gu: 'પાર્થ રમેશભાઈ રંઘોળીયા', en: 'Parth Rameshbhai Rangholiya' },
        { gu: 'અનિકેત રમેશભાઈ રંઘોળીયા', en: 'Aniket Rameshbhai Rangholiya' },
      ],
    },
    tahuko: {
      heading: { gu: '॥ ટહુકો ॥', en: 'Little Ones’ Invitation' },
      verse: {
        gu: 'કાકા કહેતા લગ્નની ક્યા ઉતાવળ ભાઈ, હવે ઘોડે ચડવાનો આવ્યો સમય ભાઈ,\nકુંવારાપણને કહેવું પડશે અલવિદા, કાકીના હુકુમમાં કહેવું પડશે હા ભાઈ હા,\nમારા તાતાના લદનમાં જલુલ ને જલુલ આવજો...',
        en: 'With playful joy and innocent smiles, the little ones invite you to join the wedding celebrations of Hardik Kaka!',
      },
      children: {
        gu: 'ધનુષ · રીદીત · દ્વિજા · માલવ · ખુશી',
        en: 'Dhanush · Ridit · Dvija · Malav · Khushi',
      },
    },
    lineageRoot: {
      gu: 'વંશાવળી (આંકોલિયા પરિવાર): અ.નિ. ખોડાબાપા → અ.નિ. અરજણબાપા → ગોરધનભાઈ → નવનીતભાઈ → હાર્દિક અને તૃપેશ',
      en: 'Ankolia Lineage: Late Khodabapa → Late Arjanbapa → Gordhanbhai → Navnitbhai → Hardik & Trupesh',
    },
  },
  kankotriLetter: {
    heading: { gu: 'કંકોત્રી', en: 'The Traditional Kankotri' },
    subheading: { gu: 'સ્નેહભર્યું આમંત્રણ', en: 'Heartfelt Wedding Letter' },
    tapPrompt: { gu: 'કંકોત્રી ખોલવા અહીં સ્પર્શ કરો', en: 'Tap the wax seal to open the Kankotri' },
    closeLabel: { gu: 'કંકોત્રી બંધ કરો', en: 'Close Kankotri' },
    reopenLabel: { gu: 'કંકોત્રી ફરી ખોલો', en: 'Open Kankotri Again' },
    bodyParagraphs: {
      gu: [
        'આંકોલિયા પરિવારના ઉપવનમાં શ્રી સ્વામિનારાયણ ભગવાન તથા શ્રી બુટભવાની માતાજીની અસીમ કૃપાથી,',
        'ગામ અમરાપુર-ધાનાણી નિવાસી અ.સૌ. કુંદનબેન તથા નવનીતભાઈ ગોરધનભાઈ આંકોલિયાના સુપુત્ર ચિ. હાર્દિક ના શુભ લગ્ન ગામ વાઘણીયા-નવા (હાલ અમદાવાદ) નિવાસી ગં.સ્વ. રશ્મિકાબેન તથા ગૌ.વા. વિનુભાઈ જેરામભાઈ રામાણીની સુપુત્રી ચિ. વંદના સાથે સવંત ૨૦૮૩ ના પોષ વદ ૮ ને શુક્રવાર તા. ૨૯-૦૧-૨૦૨૭ ના શુભ દિને નિરધારેલ છે.',
        'તા. ૨૮-૦૧-૨૦૨૭ (ગુરુવાર) ના રોજ મંડપ મુહૂર્ત, હલ્દી-પીઠી અને રાસ-ગરબા તથા તા. ૨૯-૦૧-૨૦૨૭ (શુક્રવાર) ના રોજ જાન પ્રસ્થાન અને હસ્ત મેળાપના આ શુભ પ્રસંગે આપની સ્નેહભરી ઉપસ્થિતિથી શોભામાં અભિવૃદ્ધિ કરશોજી.',
      ],
      en: [
        'With the boundless grace of Bhagwan Swaminarayan and Maa Shri Butbhavani in the garden of the Ankolia family,',
        'The auspicious wedding of Chi. Hardik (son of Smt. Kundanben & Shri Navnitbhai Gordhanbhai Ankolia of Amrapur-Dhanani) with Chi. Vandana (daughter of Smt. Rashmikaben & Late Shri Vinubhai Jerambhai Ramani of Vaghaniya-Nava, presently Ahmedabad) is fixed on Friday, 29 January 2027 (Vikram Samvat 2083, Posh Vad 8).',
        'Pre-wedding festivities begin Thursday, 28 January 2027 with Mandap Muhurat, Haldi-Pithi, Dinner, and Raas-Garba, followed by Jaan Prasthan and Hasta Melap on Friday, 29 January 2027. Your gracious presence and blessings will make this celebration complete.',
      ],
    },
  },
  ceremonies: [
    {
      id: 'mandap-muhurat',
      numberGu: '૦૧',
      numberEn: '01',
      title: { gu: 'મંડપ મુહૂર્ત', en: 'Mandap Muhurat' },
      dateLabel: { gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરુવાર', en: 'Thu, 28 Jan 2027' },
      timeLabel: { gu: 'બપોરે ૧૨:૦૦ કલાકે', en: '12:00 PM' },
      isoStart: '2027-01-28T12:00:00+05:30',
      isoEnd: '2027-01-28T14:00:00+05:30',
      venue: { gu: 'રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ', en: 'Rangoli Farm, Kathwada, Ahmedabad' },
      hosts: {
        gu: 'અ.સૌ. કુંદનબેન આંકોલિયા · અ.ની. દક્ષાબેન આંકોલિયા',
        en: 'Smt. Kundanben Ankolia · Smt. Dakshaben Ankolia',
      },
      description: {
        gu: 'શ્રી ગણેશ સ્થાપના અને વડીલોના આશીર્વાદ સાથે લગ્ન મંડપના શુભારંભની પવિત્ર વિધિ.',
        en: 'Sacred consecration of the wedding mandap accompanied by Lord Ganesha prayers and ancestral blessings.',
      },
      iconKey: 'mandap',
      stillSrc: '/assets/wedding/rasam-mandap-720.webp',
      stillSrcSet: '/assets/wedding/rasam-mandap-420.webp 420w, /assets/wedding/rasam-mandap-720.webp 720w',
      stillFallback: '/assets/wedding/rasam-mandap.jpg',
      confirmed: true,
    },
    {
      id: 'haldi-pithi',
      numberGu: '૦૨',
      numberEn: '02',
      title: { gu: 'હલ્દી-પીઠી', en: 'Haldi & Pithi' },
      dateLabel: { gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરુવાર', en: 'Thu, 28 Jan 2027' },
      timeLabel: { gu: 'બપોરે ૩:૦૦ કલાકે', en: '3:00 PM' },
      isoStart: '2027-01-28T15:00:00+05:30',
      isoEnd: '2027-01-28T17:30:00+05:30',
      venue: { gu: 'રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ', en: 'Rangoli Farm, Kathwada, Ahmedabad' },
      hosts: {
        gu: 'અ.સૌ. હંસાબેન રમેશકુમાર રંઘોળીયા · અ.સૌ. હર્ષવી જીગ્નેશકુમાર ઘાટાળા',
        en: 'Smt. Hansaben R. Rangholiya · Smt. Harshvi J. Ghatala',
      },
      description: {
        gu: 'માંગલિક પીઠી, હળદર, ફૂલો અને લોકગીતોથી સજાયેલી સ્નેહસભર બપોર.',
        en: 'An afternoon steeped in turmeric glow, floral showers, folk melodies, and warm family laughter.',
      },
      iconKey: 'haldi',
      stillSrc: '/assets/wedding/rasam-haldi-720.webp',
      stillSrcSet: '/assets/wedding/rasam-haldi-420.webp 420w, /assets/wedding/rasam-haldi-720.webp 720w',
      stillFallback: '/assets/wedding/rasam-haldi.jpg',
      confirmed: true,
    },
    {
      id: 'swaruchi-bhojan',
      numberGu: '૦૩',
      numberEn: '03',
      title: { gu: 'સ્વરૂચી ભોજન', en: 'Swaruchi Bhojan' },
      dateLabel: { gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરુવાર', en: 'Thu, 28 Jan 2027' },
      timeLabel: { gu: 'રાત્રે ૭:૦૦ કલાકે', en: '7:00 PM' },
      isoStart: '2027-01-28T19:00:00+05:30',
      isoEnd: '2027-01-28T21:00:00+05:30',
      venue: { gu: 'રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ', en: 'Rangoli Farm, Kathwada, Ahmedabad' },
      description: {
        gu: 'સ્નેહીજનો અને પરિવાર સાથે પરંપરાગત ગુજરાતી પ્રીતિ ભોજનનો આનંદ.',
        en: 'A festive traditional Gujarati feast shared in warmth with loved ones and extended family.',
      },
      iconKey: 'dinner',
      stillSrc: '/assets/wedding/rasam-bhojan-720.webp',
      stillSrcSet: '/assets/wedding/rasam-bhojan-420.webp 420w, /assets/wedding/rasam-bhojan-720.webp 720w',
      stillFallback: '/assets/wedding/rasam-bhojan.jpg',
      confirmed: true,
    },
    {
      id: 'raas-garba',
      numberGu: '૦૪',
      numberEn: '04',
      title: { gu: 'રાસ-ગરબા', en: 'Raas-Garba Sandhya' },
      dateLabel: { gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરુવાર', en: 'Thu, 28 Jan 2027' },
      timeLabel: { gu: 'રાત્રે ૯:૦૦ કલાકે', en: '9:00 PM' },
      isoStart: '2027-01-28T21:00:00+05:30',
      isoEnd: '2027-01-28T23:30:00+05:30',
      venue: { gu: 'રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ', en: 'Rangoli Farm, Kathwada, Ahmedabad' },
      hosts: {
        gu: 'કુ. અર્પિતા બાંભરોલીયા · કુ. દ્રષ્ટી બાંભરોલીયા',
        en: 'Ku. Arpita Bambhroliya · Ku. Drashti Bambhroliya',
      },
      description: {
        gu: 'ઢોલ, શરણાઈ અને દાંડિયા-રાસના તાલે ઝૂમતી ઉલ્લાસભરી રાત્રિ.',
        en: 'A vibrant evening of traditional Garba, swirling dandiya beats, and joyful celebration under the lights.',
      },
      iconKey: 'garba',
      stillSrc: '/assets/wedding/rasam-garba-720.webp',
      stillSrcSet: '/assets/wedding/rasam-garba-420.webp 420w, /assets/wedding/rasam-garba-720.webp 720w',
      stillFallback: '/assets/wedding/rasam-garba.jpg',
      confirmed: true,
    },
    {
      id: 'jaan-prasthan',
      numberGu: '૦૫',
      numberEn: '05',
      title: { gu: 'જાન પ્રસ્થાન', en: 'Jaan Prasthan' },
      dateLabel: { gu: 'તા. ૨૯-૦૧-૨૦૨૭, શુક્રવાર', en: 'Fri, 29 Jan 2027' },
      timeLabel: { gu: 'બપોરે ૪:૦૦ કલાકે', en: '4:00 PM' },
      isoStart: '2027-01-29T16:00:00+05:30',
      isoEnd: '2027-01-29T18:00:00+05:30',
      venue: { gu: 'રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ', en: 'Rangoli Farm, Kathwada, Ahmedabad' },
      hosts: {
        gu: 'અ.સૌ. હિરલ મૌલિક આંકોલિયા',
        en: 'Smt. Hiral Maulik Ankolia',
      },
      description: {
        gu: 'શાહી વરઘોડો, ઢોલ-નગારા અને સૌના ઉત્સાહ સાથે શુભ જાનનું પ્રસ્થાન.',
        en: 'The royal wedding procession setting forth with traditional dhol, festive music, and family celebration.',
      },
      iconKey: 'jaan',
      stillSrc: '/assets/wedding/rasam-jaan-720.webp',
      stillSrcSet: '/assets/wedding/rasam-jaan-420.webp 420w, /assets/wedding/rasam-jaan-720.webp 720w',
      stillFallback: '/assets/wedding/rasam-jaan.jpg',
      confirmed: true,
    },
    {
      id: 'hasta-melap',
      numberGu: '૦૬',
      numberEn: '06',
      title: { gu: 'હસ્ત મેળાપ (શુભ વિવાહ)', en: 'Hasta Melap · Shubh Vivah' },
      dateLabel: { gu: 'તા. ૨૯-૦૧-૨૦૨૭, શુક્રવાર', en: 'Fri, 29 Jan 2027' },
      timeLabel: { gu: 'સાંજે ૬:૩૦ કલાકે', en: '6:30 PM' },
      isoStart: '2027-01-29T18:30:00+05:30',
      isoEnd: '2027-01-29T21:30:00+05:30',
      venue: { gu: 'રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ', en: 'Rangoli Farm, Kathwada, Ahmedabad' },
      hosts: {
        gu: 'અ.સૌ. હિરાંગી પાર્થ રંઘોળીયા – અ.સૌ. હિરલ અનિકેત રંઘોળીયા',
        en: 'Smt. Hirangi Parth Rangholiya – Smt. Hiral Aniket Rangholiya',
      },
      description: {
        gu: 'મંગળફેરા, સપ્તપદી અને પવિત્ર ગઠબંધન દ્વારા બે આત્માઓના શાશ્વત મિલનની પાવન ઘડી.',
        en: 'The sacred union of Hardik and Vandana through Hasta Melap, Mangal Phera, and lifelong vows.',
      },
      iconKey: 'hastamelap',
      stillSrc: '/assets/wedding/rasam-hastamelap-720.webp',
      stillSrcSet: '/assets/wedding/rasam-hastamelap-420.webp 420w, /assets/wedding/rasam-hastamelap-720.webp 720w',
      stillFallback: '/assets/wedding/rasam-hastamelap.jpg',
      confirmed: true,
    },
  ] as CeremonyItem[],
  memories: [
    {
      id: 'akash-palak-couple',
      title: { gu: 'હાર્દિક & વંદના', en: 'Hardik & Vandana' },
      subtitle: { gu: 'અસલી સ્નેહ તસવીર', en: 'Our Cherished Portrait' },
      caption: {
        gu: 'સ્મિત, વિશ્વાસ અને પરિવારના અનંત આશીર્વાદ સાથે જીવનના નવા પ્રવાસની સુંદર શરૂઆત.',
        en: 'Two hearts united in warmth, laughter, and the timeless blessings of both families.',
      },
      imageSrc: '/assets/portraits/couple-akash-palak-840.webp',
      imageSrcSet: '/assets/portraits/couple-akash-palak-480.webp 480w, /assets/portraits/couple-akash-palak-840.webp 840w',
      fallbackSrc: '/assets/portraits/couple-akash-palak.jpg',
      isPlaceholderIllustration: false,
      tiltDeg: -2.2,
      row: 1,
    },
    {
      id: 'royal-fountain-courtyard',
      title: { gu: 'શુભ ઉદ્યાન અને જલધારા', en: 'Twilight Palace Courtyard' },
      subtitle: { gu: 'મંગલ પ્રસંગ સ્થળ ઝલક', en: 'Palace Garden Dusk' },
      caption: {
        gu: 'સંધ્યાના સુવર્ણ પ્રકાશમાં ફૂલોના તોરણ અને રોશન ફુવારાઓ સાથે સજાવેલું મંગલ આંગણું.',
        en: 'Rose-draped arches and golden twilight fountains welcoming guests to the celebration.',
      },
      imageSrc: '/assets/wedding/still-fountain-720.webp',
      imageSrcSet: '/assets/wedding/still-fountain-420.webp 420w, /assets/wedding/still-fountain-720.webp 720w',
      fallbackSrc: '/assets/wedding/still-fountain.jpg',
      isPlaceholderIllustration: false,
      tiltDeg: 1.7,
      row: 1,
    },
    {
      id: 'gol-dhana',
      title: { gu: 'ગોળ-ધાણા અને સગાઈ', en: 'Gol-Dhana & Engagement' },
      subtitle: { gu: 'શુભ પરંપરા', en: 'Sacred Gujarati Ritual' },
      caption: {
        gu: 'વડીલોના આશીર્વાદ અને મીઠા મોઢા સાથે બે પરિવારોના સ્નેહસભર જોડાણની પ્રથમ મંગળ ક્ષણ.',
        en: 'Traditional Gujarati Gol-Dhana ritual celebrating sweet beginnings and family blessings.',
      },
      imageSrc: '/assets/wedding/keepsake-sagai-720.webp',
      imageSrcSet: '/assets/wedding/keepsake-sagai-420.webp 420w, /assets/wedding/keepsake-sagai-720.webp 720w',
      fallbackSrc: '/assets/wedding/keepsake-sagai.jpg',
      isPlaceholderIllustration: true,
      tiltDeg: -1.5,
      row: 1,
    },
    {
      id: 'raas-garba-memory',
      title: { gu: 'રાસ-ગરબાની રમઝટ', en: 'Evening of Raas-Garba' },
      subtitle: { gu: 'ગુજરાતી ઉત્સવ', en: 'Joyful Garba Night' },
      caption: {
        gu: 'દીવાઓના અજવાળે, ગરબા અને દાંડિયાના તાલે સજાવેલી અવિસ્મરણીય ઉજવણીની ઝલક.',
        en: 'Warm lantern light, painted garbo, and festive rhythms celebrating the union.',
      },
      imageSrc: '/assets/wedding/keepsake-garba-720.webp',
      imageSrcSet: '/assets/wedding/keepsake-garba-420.webp 420w, /assets/wedding/keepsake-garba-720.webp 720w',
      fallbackSrc: '/assets/wedding/keepsake-garba.jpg',
      isPlaceholderIllustration: true,
      tiltDeg: 1.9,
      row: 2,
    },
  ] as MemoryCardItem[],
  media: {
    backgroundMusic: '/assets/audio/wedding-song.mp3',
    heroFilm: {
      desktopMp4: '/assets/videos/hero-palace-desktop.mp4',
      mobileMp4: '/assets/videos/hero-palace-mobile.mp4',
      desktopPoster: '/assets/videos/hero-palace-desktop-poster.webp',
      mobilePoster: '/assets/videos/hero-palace-mobile-poster.webp',
    },
  },
  venue: {
    eyebrow: { gu: 'આપની પ્રતીક્ષામાં', en: 'Awaiting Your Arrival' },
    heading: { gu: 'લગ્ન સ્થળ', en: 'Wedding Venue' },
    badge: { gu: 'THE WEDDING VENUE', en: 'THE WEDDING VENUE' },
    name: { gu: 'રંગોલી ફાર્મ', en: 'Rangoli Farm' },
    address: {
      gu: 'આર.કે.સી. ઈન્ફ્રાની બાજુમાં, કઠવાડા, અમદાવાદ, ગુજરાત',
      en: 'Next to R.K.C. Infra, Kathwada, Ahmedabad, Gujarat',
    },
    directionsNote: {
      gu: 'કૃપા કરીને સ્થળ પર પહોંચતા પહેલાં નકશા પર ચોક્કસ સ્થાન ચકાસવું.',
      en: 'Please verify exact navigation pin before departure.',
    },
    googleMapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Rangoli+Farm+Kathwada+Ahmedabad+Gujarat',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Rangoli+Farm+Kathwada+Ahmedabad+Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed',
    coordinatesConfirmed: false,
  },
  closing: {
    eyebrow: { gu: 'સ્નેહભર્યું આમંત્રણ', en: 'With Warmest Regards' },
    heading: { gu: 'આપની ઉપસ્થિતિ પ્રાર્થનીય છે', en: 'Your Gracious Presence Is Awaited' },
    message: {
      gu: 'આ અમારા જીવનના મંગલ પ્રસંગે આપની સ્નેહભરી ઉપસ્થિતિ અને આશીર્વાદની આતુરતાથી રાહ જોઈ રહ્યા છીએ.',
      en: 'We eagerly await your loving presence and heartfelt blessings on this auspicious celebration of our union.',
    },
    coupleLine: { gu: 'હાર્દિક & વંદના', en: 'Hardik & Vandana' },
    shareText: {
      gu: '॥ શુભ વિવાહ ॥ ચિ. હાર્દિક અને ચિ. વંદનાના શુભ લગ્ન પ્રસંગે પધારવા સ્નેહભર્યું આમંત્રણ — ૨૮–૨૯ જાન્યુઆરી, ૨૦૨૭ | રંગોલી ફાર્મ, કઠવાડા, અમદાવાદ.',
      en: 'You are cordially invited to the wedding of Hardik & Vandana on 28–29 January 2027 at Rangoli Farm, Kathwada, Ahmedabad.',
    },
  },
};
