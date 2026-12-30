import { hours } from './clinic.ts';
import { rows } from '../lib/hours.ts';

export type Faq = { q: string; a: string; home?: boolean };
const sunday = rows[hours.findIndex((h) => h.days.includes(0))];
const week = rows[hours.findIndex((h) => h.days.includes(1))];
const to = (t?: string) => (t ?? '').replace(' – ', ' to ');

/** All questions, grouped for the FAQs page. The ones marked `home` also appear on the home page. */
export const faqGroups: { id: string; name: string; items: Faq[] }[] = [
  {
    id: 'visiting', name: 'Visiting the clinic',
    items: [
      { home: true, q: 'Can I walk in without an appointment?', a: 'Yes. Walk-ins are welcome whenever the clinic is open. If you book first, we can plan your visit around the time you prefer.' },
      ...(sunday && week ? [{ home: true, q: 'Are you open on Sundays?', a: `Yes, from ${to(sunday.time)}. From Monday to Saturday we are open from ${to(week.time)}.` }] : []),
      { q: 'How do I find the clinic?', a: 'We are at B-50, Shree Ram Vihar, Shri Kishanpura, behind Capital Highstreet Mall in Jagatpura. The Get directions link on our booking page opens the exact spot in Google Maps.' },
      { q: 'Is there parking?', a: 'Yes. There is parking at the clinic and on the street outside.' },
      { q: 'How can I pay?', a: 'You can pay by cash, credit or debit card, Google Pay or any other UPI app.' },
    ],
  },
  {
    id: 'booking', name: 'Booking and first visits',
    items: [
      { home: true, q: 'How does booking on WhatsApp work?', a: 'Fill in the short form and WhatsApp opens with your request already written. Press Send, and the clinic replies to confirm the time.' },
      { q: 'Is my time fixed as soon as I send the message?', a: 'Not yet. Your message is a request. Your visit is booked once the clinic replies and confirms the time.' },
      { q: 'What happens on a first visit?', a: 'We ask what is bothering you, along with your health and any medicines you take. Then we check your teeth and gums, take an X-ray if it is needed, and explain what we found and what your choices are.' },
      { q: 'What should I bring?', a: 'Bring a list of the medicines you take and any allergies. If you have recent dental X-rays or reports, bring those as well.' },
    ],
  },
  {
    id: 'care', name: 'Care and treatment',
    items: [
      { home: true, q: 'What if I have severe pain or swelling?', a: 'Call us. We see dental emergencies during clinic hours. If swelling makes it hard to breathe or swallow, go to a hospital immediately.' },
      { q: 'Do you take X-rays at the clinic?', a: 'Yes. We take small X-rays of one or two teeth at a time, without sending you elsewhere. They help the dentist see the roots and the areas between teeth. Tell us first if you are or might be pregnant.' },
      { q: 'Does a root canal hurt?', a: 'Local anaesthetic is used to numb the tooth before treatment starts. You may feel pressure while we work, and some soreness for a few days afterwards.' },
      { q: 'Do I need to have my wisdom teeth removed?', a: 'Not if they are healthy and causing no problems. Removal is usually considered when a wisdom tooth is stuck, decayed or keeps getting infected. We check yours before advising you.' },
      { q: 'Are aligners right for me?', a: 'They suit many people with crowded or gapped teeth who can wear them for most of the day. Some bites need fixed braces instead. An examination will tell us which.' },
    ],
  },
  {
    id: 'children', name: 'Children',
    items: [
      { home: true, q: 'Do you treat children?', a: 'Yes. We see children, adults and whole families. A child’s first visit is mostly a friendly look around, a count of the teeth and some advice.' },
      { q: 'When should my child first see a dentist?', a: 'Around the time the first tooth appears, and by the first birthday. Early visits are short, and they help your child get used to the clinic before anything hurts.' },
    ],
  },
];

export const homeFaqs = ['Can I walk in', 'Are you open', 'How does booking', 'Do you treat children', 'What if I have severe']
  .map((start) => faqGroups.flatMap((g) => g.items).find((f) => f.home && f.q.startsWith(start)))
  .filter((f): f is Faq => Boolean(f));
