import { clinic } from '../data/clinic.ts';
import { treatments } from '../data/treatments.ts';
import { addDays, clock, hoursFor, istNow, weekday } from './hours.ts';

export const UNSURE = { slug: 'not-sure', name: 'Not sure, please advise' };
export const NOTE_MAX = 300;

export type Slot = { id: string; name: string; time: string; end: number };
export type Booking = { name: string; phone: string; treatment: string; date: string; slot: string; note: string; consent: boolean };
export type Errors = Partial<Record<keyof Booking, string>>;
type Now = ReturnType<typeof istNow>;

const PARTS = [
  { id: 'morning', name: 'Morning', from: 0, to: 13 * 60 },
  { id: 'afternoon', name: 'Afternoon', from: 13 * 60, to: 16 * 60 },
  { id: 'evening', name: 'Evening', from: 16 * 60, to: 24 * 60 },
];

/** Slots follow the opening hours in clinic.ts. Slots that are already over today are left out. */
export function slotsFor(iso: string, now: Now = istNow()): Slot[] {
  if (!isDate(iso) || iso < now.iso) return [];
  const h = hoursFor(weekday(iso));
  if (!h) return [];
  return PARTS.map((p) => ({ ...p, from: Math.max(p.from, h.open), to: Math.min(p.to, h.close) }))
    .filter((p) => p.from < p.to && !(iso === now.iso && now.minutes >= p.to))
    .map((p) => ({ id: p.id, name: p.name, time: `${clock(p.from)} – ${clock(p.to)}`, end: p.to }));
}

export function firstDate(now: Now = istNow()): string {
  let d = now.iso;
  for (let i = 0; i < 14 && !slotsFor(d, now).length; i++) d = addDays(d, 1);
  return d;
}
export const lastDate = (now: Now = istNow()) => addDays(now.iso, 365);

export function isDate(iso: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(+d) && d.toISOString().slice(0, 10) === iso;
}

/** Accepts +91, 0091, a leading 0, spaces, dashes and Hindi digits. Returns ten digits or null. */
export function cleanPhone(raw: string): string | null {
  const s = raw.replace(/[\u0966-\u096F]/g, (c) => String(c.charCodeAt(0) - 0x0966)).replace(/[\s\-().\u00A0\u200B-\u200F\u202A-\u202E\u2060-\u2069]/g, '');
  const m = /^(?:\+91|0091|91|0)?([6-9]\d{9})$/.exec(s);
  return m ? m[1]! : null;
}
export const showPhone = (ten: string) => `+91 ${ten.slice(0, 5)} ${ten.slice(5)}`;

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
/** "2027-01-02" -> "Sat, 2 January 2027" */
export const showDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number) as [number, number, number];
  return `${DAYS[weekday(iso)]}, ${d} ${MONTHS[m - 1]} ${y}`;
};

export const treatmentName = (slug: string) =>
  slug === UNSURE.slug ? UNSURE.name : treatments.find((t) => t.slug === slug)?.name;

export function check(b: Booking, now: Now = istNow()): Errors {
  const e: Errors = {};
  if (!b.name.trim()) e.name = 'Please enter your name.';
  if (!b.phone.trim()) e.phone = 'Please enter your mobile number.';
  else if (!cleanPhone(b.phone)) e.phone = 'Please enter a 10-digit Indian mobile number, for example 98765 43210.';
  if (!treatmentName(b.treatment)) e.treatment = 'Please choose a treatment, or “Not sure, please advise”.';
  if (!isDate(b.date)) e.date = 'Please choose a date.';
  else if (b.date < now.iso) e.date = 'That date has passed. Please choose today or a later date.';
  else if (b.date > lastDate(now)) e.date = 'Please choose a date within the next year.';
  else if (!slotsFor(b.date, now).length) e.date = 'The clinic has closed for that day. Please choose the next day.';
  if (!e.date && !slotsFor(b.date, now).some((s) => s.id === b.slot)) e.slot = 'Please choose a time.';
  if (!b.consent) e.consent = 'Please tick this box so that we can reply to you.';
  return e;
}

export function message(b: Booking, now: Now = istNow()): string {
  const slot = slotsFor(b.date, now).find((s) => s.id === b.slot);
  const one = (s: string) => s.replace(/\s+/g, ' ').trim();
  const note = b.note.replace(/\r\n?/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
  return [
    `Hello ${clinic.name}, I would like to request an appointment.`,
    '',
    `Treatment: ${treatmentName(b.treatment)}`,
    `Name: ${one(b.name)}`,
    `Phone: ${showPhone(cleanPhone(b.phone) ?? '')}`,
    `Preferred date: ${showDate(b.date)}`,
    `Preferred time: ${slot?.name}, ${slot?.time}`,
    ...(note ? [`Note: ${note}`] : []),
    '',
    'Sent from shvetdental.com',
  ].join('\n');
}

/** Lone halves of an emoji (from cutting text at a length limit) would make encoding throw, so they are dropped. */
export const whatsappUrl = (text: string) =>
  `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(text.replace(/[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g, ''))}`;
