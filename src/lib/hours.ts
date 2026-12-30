import { hours } from '../data/clinic.ts';

const mins = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));

/** 600 -> "10 AM", 810 -> "1:30 PM" */
export function clock(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'AM' : 'PM'}`;
}

export function hoursFor(day: number) {
  const h = hours.find((x) => x.days.includes(day));
  return h ? { open: mins(h.open), close: mins(h.close) } : null;
}

export const rows = hours.map((h) => ({ label: h.label, time: `${clock(mins(h.open))} – ${clock(mins(h.close))}` }));

/** The date and minute of the day in Jaipur, whatever the visitor's own time zone. */
export function istNow(at: Date = new Date()): { iso: string; minutes: number } {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata', hourCycle: 'h23',
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
    }).formatToParts(at).map((x) => [x.type, x.value]),
  );
  return { iso: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

export const weekday = (iso: string) => new Date(`${iso}T00:00:00Z`).getUTCDay();
export const addDays = (iso: string, n: number) =>
  new Date(Date.parse(`${iso}T00:00:00Z`) + n * 864e5).toISOString().slice(0, 10);
