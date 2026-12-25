export interface CountdownParts {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

const GUJARATI_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

export function toGujaratiDigits(value: number | string, padLength = 0): string {
  const str = String(value).padStart(padLength, '0');
  return str.replace(/\d/g, (digit) => GUJARATI_DIGITS[Number(digit)] ?? digit);
}

export function calculateCountdown(targetIso: string, nowMs: number = Date.now()): CountdownParts {
  const targetMs = new Date(targetIso).getTime();
  if (Number.isNaN(targetMs)) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isPast: false };
  }

  const diff = targetMs - nowMs;
  if (diff <= 0) {
    return { totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { totalMs: diff, days, hours, minutes, seconds, isPast: false };
}

export interface CalendarEventInput {
  title: string;
  description: string;
  location: string;
  startIso: string;
  endIso: string;
}

function toUtcCalendarStamp(iso: string): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    d.getUTCFullYear().toString() +
    pad(d.getUTCMonth() + 1) +
    pad(d.getUTCDate()) +
    'T' +
    pad(d.getUTCHours()) +
    pad(d.getUTCMinutes()) +
    pad(d.getUTCSeconds()) +
    'Z'
  );
}

export function buildGoogleCalendarUrl(event: CalendarEventInput): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${toUtcCalendarStamp(event.startIso)}/${toUtcCalendarStamp(event.endIso)}`,
    details: event.description,
    location: event.location,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

  export function downloadIcsFile(event: CalendarEventInput, filename = 'hardik-vandana-wedding.ics'): void {
    const escapeIcs = (val: string) =>
      val.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hardik and Vandana Wedding//Kankotri//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:hardik-vandana-20270128@wedding-invitation.local`,
      `DTSTAMP:${toUtcCalendarStamp(new Date().toISOString())}`,
      `DTSTART:${toUtcCalendarStamp(event.startIso)}`,
      `DTEND:${toUtcCalendarStamp(event.endIso)}`,
      `SUMMARY:${escapeIcs(event.title)}`,
      `DESCRIPTION:${escapeIcs(event.description)}`,
      `LOCATION:${escapeIcs(event.location)}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([lines], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /**
   * Shared wedding calendar event payload for Google Calendar and .ICS export.
   */
  export function getWeddingCalendarEvent(lang: 'gu' | 'en'): CalendarEventInput {
    return {
      title:
        lang === 'gu'
        ?'શુભ વિવાહ — ચિ. હાર્દિક & ચિ. વંદના'
        : 'Shubh Vivah — Hardik & Vandana Wedding',
      description:
        lang === 'gu'
        ?'સહજાનંદ સોસાયટી, ભાવનગર રોડ, બોટાદ ખાતે ચિ. હાર્દિક અને ચિ. વંદનાનો શુભ વિવાહ (૨૭ જાન્યુઆરી: મંડપ/ભોજન/હલ્દી/રાસ-ગરબા; ૨૮ જાન્યુઆરી: જાન પ્રસ્થાન સવારે ૮:૦૦ કલાકે, હસ્ત મેળાપ બપોરે ૧૨:૧૦ કલાકે).'
        : 'Wedding celebrations of Hardik & Vandana at Sahajanand Society, Bhavnagar Road, Botad. Jan 27: Mandap, Lunch, Haldi, Raas-Garba; Jan 28: Jaan Prasthan 8:00 AM, Hasta Melap 12:10 PM.',
      location: 'Sahajanand Society, Bhavnagar Road, Botad, Gujarat',
      startIso: '2027-01-28T12:10:00+05:30',
      endIso: '2027-01-28T14:30:00+05:30',
    };
  }
