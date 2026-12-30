import assert from 'node:assert/strict';
import { test } from 'node:test';
import { treatments } from '../src/data/treatments.ts';
import { check, cleanPhone, firstDate, message, showDate, slotsFor, whatsappUrl, type Booking } from '../src/lib/booking.ts';
import { istNow } from '../src/lib/hours.ts';

const at = (s: string) => istNow(new Date(s));
const now = at('2026-12-29T09:00:00+05:30'); // Tuesday
const good: Booking = { name: 'Asha', phone: '98765 43210', treatment: 'root-canal-treatment', date: '2027-01-02', slot: 'morning', note: '', consent: true };

test('16 treatments, each described in 45 to 75 words', () => {
  assert.equal(treatments.length, 16);
  assert.equal(new Set(treatments.map((t) => t.slug)).size, 16);
  for (const t of treatments) {
    const n = t.text.split(/\s+/).length;
    assert.ok(n >= 45 && n <= 75, `${t.slug} has ${n} words`);
  }
});
test('time zone is Jaipur, not the visitor', () => {
  assert.deepEqual(at('2026-12-29T20:00:00Z'), { iso: '2026-12-30', minutes: 90 });
});
test('weekday and Sunday slots', () => {
  assert.deepEqual(slotsFor('2027-01-02', now).map((s) => s.time), ['10 AM – 1 PM', '1 PM – 4 PM', '4 PM – 8 PM']);
  assert.deepEqual(slotsFor('2027-01-03', now).map((s) => s.time), ['10 AM – 1 PM', '1 PM – 3 PM']);
});
test('slots already over today are not offered', () => {
  assert.deepEqual(slotsFor('2026-12-29', at('2026-12-29T13:00:00+05:30')).map((s) => s.id), ['afternoon', 'evening']);
  assert.deepEqual(slotsFor('2026-12-29', at('2026-12-29T20:00:00+05:30')), []);
  assert.equal(firstDate(at('2026-12-29T20:00:00+05:30')), '2026-12-30');
  assert.deepEqual(slotsFor('2026-12-28', now), []);
});
test('phone numbers', () => {
  for (const p of ['9876543210', '+91 98765 43210', '+91-98765-43210', '098765 43210', '919876543210', '00919876543210', '९८७६५४३२१०'])
    assert.equal(cleanPhone(p), '9876543210', p);
  for (const p of ['12345', '5876543210', '98765432101', 'abcdefghij', '+1 98765 43210', '']) assert.equal(cleanPhone(p), null, p);
});
test('message matches the brief exactly and leaves out an empty note', () => {
  assert.equal(showDate('2027-01-02'), 'Sat, 2 January 2027');
  assert.equal(message(good, now), `Hello Shvet Dental, I would like to request an appointment.

Treatment: Root Canal Treatment (RCT)
Name: Asha
Phone: +91 98765 43210
Preferred date: Sat, 2 January 2027
Preferred time: Morning, 10 AM – 1 PM

Sent from shvetdental.com`);
});
test('Hindi, &, #, emoji and line breaks survive the link', () => {
  const m = message({ ...good, name: 'सुहानी & Sons #1', note: 'दर्द 😀\nसे 50% + sweets?' }, now);
  const url = whatsappUrl(m);
  assert.ok(url.startsWith('https://wa.me/919119146982?text='));
  assert.equal(new URL(url).searchParams.get('text'), m);
  assert.doesNotThrow(() => whatsappUrl('cut emoji \uD83D'));
});
test('validation', () => {
  assert.deepEqual(check(good, now), {});
  assert.deepEqual(Object.keys(check({ name: ' ', phone: '1', treatment: 'x', date: '', slot: '', note: '', consent: false }, now)).sort(), ['consent', 'date', 'name', 'phone', 'treatment']);
  assert.match(check({ ...good, date: '2026-12-28' }, now).date!, /passed/);
  assert.match(check({ ...good, date: '2027-01-03', slot: 'evening' }, now).slot!, /time/);
});
