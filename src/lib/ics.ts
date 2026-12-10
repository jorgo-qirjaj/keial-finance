import { Language } from '../types';
import { content } from '../content';

/**
 * iCalendar (.ics) feed of the recurring filing deadlines, written at build time by scripts/prerender.mjs
 * and offered on the deadlines page as a subscription (Apple, Outlook, Google) or a download.
 * All-day recurring events with a reminder two days before.
 */
const EVENTS = [
  { key: 'vat', start: '20260114', rule: 'FREQ=MONTHLY;BYMONTHDAY=14' },
  { key: 'payroll', start: '20260120', rule: 'FREQ=MONTHLY;BYMONTHDAY=20' },
  { key: 'profitTax', start: '20260331', rule: 'FREQ=YEARLY;BYMONTH=3;BYMONTHDAY=31' },
  { key: 'qkb', start: '20260731', rule: 'FREQ=YEARLY;BYMONTH=7;BYMONTHDAY=31' },
] as const;

const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

/** Folds lines longer than 75 octets, as RFC 5545 requires. */
function fold(line: string) {
  const bytes = new TextEncoder().encode(line);
  if (bytes.length <= 75) return line;
  const out: string[] = [];
  let current = '';
  let size = 0;
  for (const ch of line) {
    const n = new TextEncoder().encode(ch).length;
    if (size + n > (out.length ? 74 : 75)) { out.push(current); current = ''; size = 0; }
    current += ch;
    size += n;
  }
  out.push(current);
  return out.join('\r\n ');
}

function nextDay(yyyymmdd: string) {
  const d = new Date(Date.UTC(+yyyymmdd.slice(0, 4), +yyyymmdd.slice(4, 6) - 1, +yyyymmdd.slice(6, 8) + 1));
  return d.toISOString().slice(0, 10).replace(/-/g, '');
}

export function deadlinesCalendar(lang: Language, now = new Date()) {
  const items = content[lang].deadlines.items;
  const stamp = now.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const calName = lang === 'en' ? 'Albania tax deadlines · KEI-AL' : 'Afatet tatimore · KEI-AL';
  const reminder = lang === 'en' ? 'Deadline in 2 days' : 'Afati pas 2 ditësh';
  const more = lang === 'en' ? 'Questions? https://kei.al/en/' : 'Pyetje? https://kei.al/';

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KEI-AL Auditing//Tax deadlines//' + lang.toUpperCase(),
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    `X-WR-CALNAME:${esc(calName)}`,
    'X-WR-TIMEZONE:Europe/Tirane',
    'REFRESH-INTERVAL;VALUE=DURATION:P7D',
    'X-PUBLISHED-TTL:P7D',
  ];
  for (const ev of EVENTS) {
    const item = items.find((i) => i.key === ev.key)!;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${ev.key}-${lang}@kei.al`,
      `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${ev.start}`,
      `DTEND;VALUE=DATE:${nextDay(ev.start)}`,
      `RRULE:${ev.rule}`,
      `SUMMARY:${esc(item.title)}`,
      `DESCRIPTION:${esc(`${item.when}\n${more}`)}`,
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(reminder)}`,
      'TRIGGER:-P2D',
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return lines.map(fold).join('\r\n') + '\r\n';
}
