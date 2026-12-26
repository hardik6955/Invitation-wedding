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
      gu: 'ચિ. હાર્દિક અને ચિ. વંદનાના શુભ વિવાહ પ્રસંગે પધારવા સ્નેહભર્યું આમંત્રણ — ૨૭–૨૮ જાન્યુઆરી, ૨૦૨૭ | સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ',
      en: 'Cordial invitation to the auspicious wedding of Hardik & Vandana — 27–28 January 2027 Sahajanand Society, Bhavnagar Road, Botad',
    },
  },
  timeZone: 'Asia/Kolkata',
  // Main Shubh Vivah / Hasta Melap target (28 Jan 2027, 12:10 PM IST)
  // Note: Festivities begin 27 Jan 2027 (Mandap Muhurat 08:00 PM, Haldi-Pithi 3:00 PM, Raas-Garba 9:00 PM)
  weddingStartDateIso: '2027-01-27T07:30:00+05:30',
  mainCeremonyTargetIso: '2027-01-28T12:10:00+05:30',
  vikramSamvat: {
    gu: 'સવંત ૨૦૮૩ · પોષ વદ ૭',
    en: 'Vikram Samvat 2083 · Posh Vad 7',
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
      gu: 'મંગલ પ્રારંભ: ૨૭ જાન્યુઆરી (બુધવાર)',
      en: 'Celebrations begin: 27 January (Wednesday)',
    },
    weekday: {
      gu: 'ગુરુવાર · બપોરે ૧૨:૧૦ કલાકે (હસ્ત મેળાપ)',
      en: 'Thursday · 12:10 PM IST (Hasta Melap)',
    },
  },
  invocations: {
    ganesha: {
      gu: '॥ શ્રી ગણેશાય નમઃ ॥',
      en: 'Shri Ganeshaya Namah',
    },
    swaminarayan: {
      gu: '॥ શ્રી મેલડીમાતાય નમઃ ॥',
      en: 'Shri Meldimatay Namah',
    },
    kuldevi: {
      gu: '॥ જય ચામુંડા માં ॥',
      en: 'Jai Chamuda Maa',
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
    groomFull: { gu: 'ચિ. હાર્દિક રાઠોડ', en: 'Hardik Rathod' },
    brideFull: { gu: 'ચિ. વંદના પરમાર', en: 'Vandana Parmar' },
    // Genuine couple portrait cropped from supplied photograph; solo sections use matching Kankotri miniature art
    usingPlaceholderPortraits: true,
    couplePhoto: {
      webp: '/assets/portraits/couple-Vandana-Hardik-840.webp',
      webpSmall: '/assets/portraits/couple-Vandana-Hardik-480.webp',
      fallback: '/assets/portraits/couple-Vandana-Hardik.jpg',
      alt: {
        gu: 'ચિ. હાર્દિક અને ચિ. વંદનાની અસલી તસવીર',
        en: 'Genuine photograph of Hardik and Vandana together',
      },
    },
    bride: {
      eyebrow: { gu: 'કન્યા પરિચય', en: 'The Bride' },
      origin: { gu: 'ગામ ગુંદા (હાલ બોટાદ)', en: 'Gunda (Presently Botad)' },
      parentsLine: {
        gu: 'અ.સૌ. મધુબેન તથા શ્રી ધનસુખભાઈ ભીમજીભાઈ પરમારની સુપુત્રી',
        en: 'Beloved daughter of Smt. Madhuben & Shri Dhansukhbhai Bhimjibhai Parmar',
      },
      bio: {
        gu: 'શ્રી ગણેશજીની કૃપા, પરમાર પરિવારના ઉમદા સંસ્કાર તથા વડીલોના આશીર્વાદ સાથે નવજીવનના પાવન પંથે શુભ પ્રયાણ કરવા સજ્જ ચિ. વંદના.',
        en: 'Poised to embark on the sacred path of a new life with the grace of Lord Ganesha, the noble values of the Parmar family, and the blessings of elders.',
      },
      portrait: {
        webp: '/assets/portraits/bride-illustration-840.webp',
        webpSmall: '/assets/portraits/bride-illustration-480.webp',
        fallback: '/assets/portraits/bride-illustration.jpg',
        alt: {
          gu: 'ચિ. વંદના પરમાર — પરંપરાગત ગુજરાતી કન્યા ચિત્ર',
          en: 'Vandana Parmar — Traditional Gujarati bridal illustration',
        },
      },
    },
    groom: {
      eyebrow: { gu: 'વર પરિચય', en: 'The Groom' },
      origin: { gu: 'ગામ બોટાદ', en: 'Botad' },
      parentsLine: {
        gu: 'અ.સૌ. રેખાબેન તથા શ્રી અશોકભાઈ સોંડાભાઈ રાઠોડના સુપુત્ર',
        en: 'Beloved son of Smt. Rekhaben & Shri Ashokbhai Sondabhai Rathod',
      },
      bio: {
        gu: 'શ્રી મેલડી માતાજી અને કુળદેવી શ્રી ચામુંડા માતાજીની કૃપા તથા વડીલોના આશીર્વાદ સાથે નવા જીવનની શુભ શરૂઆત કરવા સજ્જ ચિ. હાર્દિક.',
        en: 'Beginning a lifelong journey of companionship and joy with the grace of Shri Meldi Mataji, Kuldevi Shri Chamunda Mataji, and the blessings of elders.',
      },
      portrait: {
        webp: '/assets/portraits/groom-illustration-840.webp',
        webpSmall: '/assets/portraits/groom-illustration-480.webp',
        fallback: '/assets/portraits/groom-illustration.jpg',
        alt: {
          gu: 'ચિ. હાર્દિક રાઠોડ — પરંપરાગત ગુજરાતી વર ચિત્ર',
          en: 'Hardik Rathod — Traditional Gujarati groom illustration',
        },
      },
    },
  },
  families: {
    eyebrow: { gu: 'બે પરિવારોનું સ્નેહ મિલન', en: 'Two Families United in Blessings' },
    heading: { gu: 'પરિવાર પરિચય', en: 'The Families' },
    eldersWelcome: {
      gu: 'આપના આગમનને ઉમળકાથી આવકારવા આતુર સોંડાદાદા તથા પ્રેમબેનના જય માતાજી',
      en: 'Eagerly awaiting your gracious presence — Jai Mataji from Sondadada & Premben',
    },
    brideSide: {
      heading: { gu: 'પરમાર પરિવાર', en: 'Parmar Family' },
      badge: { gu: 'કન્યા પક્ષ', en: "Bride's Family" },
      village: { gu: 'ગામ ગુંદા (હાલ બોટાદ)', en: 'Gunda (Presently Botad)' },
      members: [
        {
          role: { gu: 'માતાશ્રી', en: 'Mother' },
          name: { gu: 'અ.સૌ. મધુબેન ધનસુખભાઈ પરમાર', en: 'Smt. Madhuben Dhansukhbhai Parmar' },
        },
        {
          role: { gu: 'પિતાશ્રી', en: 'Father' },
          name: { gu: 'શ્રી ધનસુખભાઈ ભીમજીભાઈ પરમાર', en: 'Shri Dhansukhbhai Bhimjibhai Parmar' },
        },
      ] as FamilyMemberLine[],
    },
    groomSide: {
      heading: { gu: 'રાઠોડ પરિવાર', en: 'Rathod Family' },
      badge: { gu: 'વર પક્ષ', en: "Groom's Family" },
      village: { gu: 'ગામ બોટાદ', en: 'Botad' },
      members: [
        {
          role: { gu: 'માતાશ્રી', en: 'Mother' },
          name: { gu: 'અ.સૌ. રેખાબેન અશોકભાઈ રાઠોડ', en: 'Smt. Rekhaben Ashokbhai Rathod' },
        },
        {
          role: { gu: 'પિતાશ્રી', en: 'Father' },
          name: { gu: 'શ્રી અશોકભાઈ સોંડાભાઈ રાઠોડ', en: 'Shri Ashokbhai Sondabhai Rathod' },
        },
      ] as FamilyMemberLine[],
    },
    nimantrak: {
      heading: { gu: '॥ નિમંત્રક ॥', en: 'With Warm Invitations From' },
      address: {
        gu: 'કે.કે. નગર, ઘનશ્યામ કેબલ પાસે, ભાવનગર રોડ, બોટાદ.',
        en: 'K.K. Nagar, Near Ghanshyam Cable, Bhavnagar Road, Botad',
      },
      names: [
        { gu: 'શ્રી સોંડાભાઈ સુખાભાઈ રાઠોડ', en: 'Shri Sondabhai Sukhabhai Rathod' },
        { gu: 'શ્રી અશોકભાઈ સોંડાભાઈ રાઠોડ', en: 'Shri Ashokbhai Sondabhai Rathod' },
      ],
      phones: [
        { display: { gu: '૯૬૨૪૨ ૮૭૮૫૫', en: '96242 87855' }, tel: '+919624287855' },
        { display: { gu: '૭૯૯૦૬ ૪૧૭૬૦', en: '79906 41760' }, tel: '+917990641760' },
      ],
    },
    mosal: {
      heading: { gu: '॥ મોસાળ પક્ષ ॥', en: 'Maternal Family' },
      names: [
        { gu: 'સ્વ. નટવરભાઈ ચતુરભાઈ વાઘેલા', en: 'Late Natvarbhai Chaturbhai Vaghela' },
        { gu: 'શ્રી દિપકભાઈ નટવરભાઈ વાઘેલા', en: 'Shri Dipakbhai Natvarbhai Vaghela' },
        { gu: 'શ્રી માનવ દિપકભાઈ વાઘેલા', en: 'Shri Manav Dipakbhai Vaghela' },
        { gu: 'સ્વ. જયાબેન નટવરભાઈ વાઘેલા', en: 'Late Jayaben Natvarbhai Vaghela' },
        { gu: 'અ.સૌ. જાગૃતિબેન દિપકભાઈ વાઘેલા', en: 'Smt. Jagrutiben Dipakbhai Vaghela' },
        { gu: 'પિનલ દિપકભાઈ વાઘેલા', en: 'Pinal Dipakbhai Vaghela' },
      ],
    },
    benBanevi: {
      heading: { gu: '॥ બેન-બનેવી ॥', en: 'Sisters & Brothers-in-Law' },
      names: [
        { gu: 'અ.સૌ. મનાલીબેન દિપેશકુમાર પ્રજાપતિ', en: 'Smt. Manaliben Dipeshkumar Prajapati' },
        { gu: 'અ.સૌ. નીતુબેન રિમ્પુલકુમાર તલસાણીયા', en: 'Smt. Nituben Rimpulkumar Talsaniya' },
        { gu: 'અ.સૌ. પાયલબેન મિતેશકુમાર લખતરીયા', en: 'Smt. Payalben Miteshkumar Lakhtariya' },
      ],
    },
    darshanabhilashi: {
      heading: { gu: '॥ દર્શનાભિલાષી ॥', en: 'Eagerly Awaiting Your Presence' },
      names: [
        { gu: 'કુમારી તનીષા પ્રવિણભાઈ રાઠોડ', en: 'Kumari Tanisha Pravinbhai Rathod' },
        { gu: 'શ્રી વિહાન ભાવેશભાઈ રાઠોડ', en: 'Shri Vihan Bhaveshbhai Rathod' },
        { gu: 'શ્રી જયવર્ધન ભાવેશભાઈ રાઠોડ', en: 'Shri Jayvardhan Bhaveshbhai Rathod' },
        { gu: 'કુમારી શ્રીનિકા વિપુલભાઈ રાઠોડ', en: 'Kumari Shri Vipulbhai Rathod' },
      ],
    },
    tahuko: {
      heading: { gu: '॥ ટહુકો ॥', en: 'Little Ones’ Invitation' },
      verse: {
        gu: 'કૃષ્ણ વિના વૃંદાવન સૂનું,\nખળખળતા નીર વગર નદી સૂની,\nકોયલના ટહુકાર વગર વનરાઈ સૂની,\nમોરના ટહુકાર વગર મેઘ ગર્જના સૂની,\nઆપના આગમન વગર અમારો અવસર સૂનો,\nઅમારા કાકા અને મામાના લગ્નમાં\nજરૂરને જરૂર આવજો હો...',
        en: 'Without Krishna, Vrindavan feels empty,\nWithout murmuring waters, the river feels empty,\nWithout the cuckoo’s call, the grove feels empty,\nWithout the peacock’s call, the monsoon thunder feels empty,\nWithout your gracious presence, our celebration feels empty —\nTo our Kaka and Mama’s wedding,\nDo surely, surely come!',
      },
      children: {
        gu: 'વિહાન · વૈદિકા · ધવલ · હિવા · ક્રિષ્ના · જયવર્ધન · શ્રીનિકા',
        en: 'Vihan · Vaidika · Dhaval · Hiva · Krishna · Jayvardhan · Shreenika',
      },
    },
    lineageRoot: {
      gu: 'વંશાવળી (રાઠોડ પરિવાર): સ્વ. સુખાદાદા → સોંડાદાદા → અશોકભાઈ → હાર્દિક',
      en: 'Rathod Lineage: Late Sukhadada → Sondadada → Ashokbhai → Hardik',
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
        'રાઠોડ પરિવારના ઉપવનમાં શ્રી મેલડી માતાજી તથા કુળદેવી શ્રી ચામુંડા માતાજીની અસીમ કૃપાથી,',
        'ગામ બોટાદ નિવાસી અ.સૌ. રેખાબેન તથા શ્રી અશોકભાઈ સોંડાભાઈ રાઠોડના સુપુત્ર ચિ. હાર્દિક ના શુભ લગ્ન ગામ ગુંદા (હાલ બોટાદ) નિવાસી અ.સૌ. મધુબેન તથા શ્રી ધનસુખભાઈ ભીમજીભાઈ પરમારની સુપુત્રી ચિ. વંદના સાથે સવંત ૨૦૮૩ ના પોષ વદ ૭ ને ગુરુવાર તા. ૨૮-૦૧-૨૦૨૭ ના શુભ દિને નિરધારેલ છે.',
        'તા. ૨૭-૦૧-૨૦૨૭ (બુધવાર) ના રોજ મંડપ મુહૂર્ત, હલ્દી-પીઠી અને રાસ-ગરબા તથા તા. ૨૮-૦૧-૨૦૨૭ (ગુરુવાર) ના રોજ જાન પ્રસ્થાન અને હસ્ત મેળાપના આ શુભ પ્રસંગે આપની સ્નેહભરી ઉપસ્થિતિથી શોભામાં અભિવૃદ્ધિ કરશોજી.',
      ],
      en: [
        'With the boundless grace of Shri Meldi Mataji and Kuldevi Shri Chamunda Mataji in the garden of the Rathod family,',
        'The auspicious wedding of Chi. Hardik (son of Smt. Rekhaben & Shri Ashokbhai Sondabhai Rathod of Botad) with Chi. Vandana (daughter of Smt. Madhuben & Shri Dhansukhbhai Bhimjibhai Parmar of Gunda, presently Botad) is fixed on Thursday, 28 January 2027 (Vikram Samvat 2083, Posh Vad 7).',
        'Pre-wedding festivities begin Wednesday, 27 January 2027 with Mandap Muhurat, Haldi-Pithi, Dinner, and Raas-Garba, followed by Jaan Prasthan and Hasta Melap on Thursday, 28 January 2027. Your gracious presence and blessings will make this celebration complete.',
      ],
    },
  },
  ceremonies: [
    {
      id: 'mandap-muhurat',
      numberGu: '૦૧',
      numberEn: '01',
      title: { gu: 'મંડપ મુહૂર્ત', en: 'Mandap Muhurat' },
      dateLabel: { gu: 'તા. ૨૭-૦૧-૨૦૨૭, બુધવાર', en: 'Wed, 27 Jan 2027' },
      timeLabel: { gu: 'સવારે ૭:૩૦ કલાકે', en: '7:30 AM' },
      isoStart: '2027-01-27T07:30:00+05:30',
      isoEnd: '2027-01-27T09:30:00+05:30',
      venue: { gu: 'સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ', en: 'Sahajanand Society, Bhavnagar Road, Botad' },
      // hosts: {
      //   gu: 'અ.સૌ. કુંદનબેન રાઠોડ · અ.ની. દક્ષાબેન રાઠોડ',
      //   en: 'Smt. Kundanben Rathod · Smt. Dakshaben Rathod',
      // },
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
      dateLabel: { gu: 'તા. ૨૭-૦૧-૨૦૨૭, બુધવાર', en: 'Wed, 27 Jan 2027' },
      timeLabel: { gu: 'બપોરે ૩:૦૦ કલાકે', en: '3:00 PM' },
      isoStart: '2027-01-27T15:00:00+05:30',
      isoEnd: '2027-01-27T17:30:00+05:30',
      venue: { gu: 'કે.કે. નગર, ઘનશ્યામ કેબલ પાસે, ભાવનગર રોડ, બોટાદ', en: 'K.K. Nagar, Near Ghanshyam Cable, Bhavnagar Road, Botad' },
      // hosts: {
      //   gu: 'અ.સૌ. હંસાબેન રમેશકુમાર રંઘોળીયા · અ.સૌ. હર્ષવી જીગ્નેશકુમાર ઘાટાળા',
      //   en: 'Smt. Hansaben R. Rangholiya · Smt. Harshvi J. Ghatala',
      // },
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
      dateLabel: { gu: 'તા. ૨૭-૦૧-૨૦૨૭, બુધવાર', en: 'Wed, 27 Jan 2027' },
      timeLabel: { gu: 'બપોરે ૧૧:૩૦ કલાકે', en: '11:30 AM' },
      isoStart: '2027-01-27T11:30:00+05:30',
      isoEnd: '2027-01-27T13:30:00+05:30',
      venue: { gu: 'કે.કે. નગર, ઘનશ્યામ કેબલ પાસે, ભાવનગર રોડ, બોટાદ', en: 'K.K. Nagar, Near Ghanshyam Cable, Bhavnagar Road, Botad' },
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
      dateLabel: { gu: 'તા. ૨૭-૦૧-૨૦૨૭, બુધવાર', en: 'Wed, 27 Jan 2027' },
      timeLabel: { gu: 'રાત્રે ૯:૦૦ કલાકે', en: '9:00 PM' },
      isoStart: '2027-01-27T21:00:00+05:30',
      isoEnd: '2027-01-27T23:30:00+05:30',
      venue: { gu: 'કે.કે. નગર, ઘનશ્યામ કેબલ પાસે, ભાવનગર રોડ, બોટાદ', en: 'K.K. Nagar, Near Ghanshyam Cable, Bhavnagar Road, Botad' },
      // hosts: {
      //   gu: 'કુ. અર્પિતા બાંભરોલીયા · કુ. દ્રષ્ટી બાંભરોલીયા',
      //   en: 'Ku. Arpita Bambhroliya · Ku. Drashti Bambhroliya',
      // },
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
      dateLabel: { gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરુવાર', en: 'Thu, 28 Jan 2027' },
      timeLabel: { gu: 'સવારે ૮:૦૦ કલાકે', en: '8:00 AM' },
      isoStart: '2027-01-28T08:00:00+05:30',
      isoEnd: '2027-01-28T10:00:00+05:30',
      venue: { gu: 'કે.કે. નગર, ઘનશ્યામ કેબલ પાસે, ભાવનગર રોડ, બોટાદ', en: 'K.K. Nagar, Near Ghanshyam Cable, Bhavnagar Road, Botad' },
      // hosts: {
      //   gu: 'અ.સૌ. હિરલ મૌલિક રાઠોડ',
      //   en: 'Smt. Hiral Maulik Rathod',
      // },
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
      dateLabel: { gu: 'તા. ૨૮-૦૧-૨૦૨૭, ગુરુવાર', en: 'Thu, 28 Jan 2027' },
      timeLabel: { gu: 'બપોરે ૧૨:૧૦ કલાકે', en: '12:10 PM' },
      isoStart: '2027-01-28T12:10:00+05:30',
      isoEnd: '2027-01-28T14:30:00+05:30',
      venue: { gu: 'સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ', en: 'Sahajanand Society, Bhavnagar Road, Botad' },
      // hosts: {
      //   gu: 'અ.સૌ. હિરાંગી પાર્થ રંઘોળીયા – અ.સૌ. હિરલ અનિકેત રંઘોળીયા',
      //   en: 'Smt. Hirangi Parth Rangholiya – Smt. Hiral Aniket Rangholiya',
      // },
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
      imageSrc: '/assets/portraits/couple-memory-840.webp',
      imageSrcSet: '/assets/portraits/couple-memory-480.webp 480w, /assets/portraits/couple-memory-840.webp 840w',
      fallbackSrc: '/assets/portraits/couple-memory.jpg',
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
    name: { gu: 'સહજાનંદ સોસાયટી', en: 'Sahajanand Society' },
    address: {
      gu: 'ભાવનગર રોડ, બોટાદ, ગુજરાત',
      en: 'Bhavnagar Road, Botad, Gujarat',
    },
    directionsNote: {
      gu: 'કૃપા કરીને સ્થળ પર પહોંચતા પહેલાં નકશા પર ચોક્કસ સ્થાન ચકાસવું.',
      en: 'Please verify exact navigation pin before departure.',
    },
    googleMapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=22.1589105,71.6784265',
    googleMapsEmbedUrl: 'https://maps.google.com/maps?q=22.1589105,71.6784265&t=&z=17&ie=UTF8&iwloc=&output=embed',
    coordinatesConfirmed: true,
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
      gu: '॥ શુભ વિવાહ ॥ ચિ. હાર્દિક અને ચિ. વંદનાના શુભ લગ્ન પ્રસંગે પધારવા સ્નેહભર્યું આમંત્રણ — ૨૭–૨૮ જાન્યુઆરી, ૨૦૨૭ | સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ.',
      en: 'You are cordially invited to the wedding of Hardik & Vandana on 27–28 January 2027 at Sahajanand Society, Bhavnagar Road, Botad.',
    },
  },
};
