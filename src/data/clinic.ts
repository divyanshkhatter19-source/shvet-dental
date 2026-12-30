/**
 * Every fact about the clinic lives here.
 * Change a phone number, the hours or a doctor's photo once and the pages,
 * footer, booking form and Google data all follow.
 */

/** Opening hours in 24-hour time. days: 0 = Sunday, 1 = Monday ... 6 = Saturday. */
export const hours = [
  { days: [1, 2, 3, 4, 5, 6], label: 'Monday to Saturday', open: '10:00', close: '20:00' },
  { days: [0], label: 'Sunday', open: '10:00', close: '15:00' },
];

export const clinic = {
  name: 'Shvet Dental',
  nameHindi: 'श्वेत डेंटल',
  url: 'https://shvetdental.com',
  phones: [
    { display: '91191 46982', href: 'tel:+919119146982', e164: '+919119146982' },
    { display: '97827 45405', href: 'tel:+919782745405', e164: '+919782745405' },
  ],
  whatsapp: '919119146982',
  address: {
    street: 'B-50, Shree Ram Vihar, Shri Kishanpura, Jagatpura',
    city: 'Jaipur',
    region: 'Rajasthan',
    postcode: '302017',
    landmark: 'Behind Capital Highstreet Mall',
  },
  geo: { lat: 26.7930855, lng: 75.854241 },
  mapUrl: 'https://maps.app.goo.gl/FDE3u5esrUUNocnc7',
  instagram: 'https://www.instagram.com/shvetdental/',
};

export const fullAddress = `${clinic.address.street}, ${clinic.address.city}, ${clinic.address.region} ${clinic.address.postcode}`;

/**
 * Doctors. To add a photo, put the file in src/assets/clinic/ and write its
 * file name in `photo`. While `photo` is null, a drawn portrait is shown.
 */
export const doctors: { name: string; degree: string; role: string; photo: string | null; alt: string }[] = [
  {
    name: 'Dr. Suhani Singhal',
    degree: 'B.D.S.',
    role: 'Co-founder and dentist',
    photo: 'dr-suhani-singhal-7803.jpg',
    alt: 'Dr. Suhani Singhal in her white Shvet Dental coat, smiling in front of the glowing arch in the consultation room',
  },
  {
    name: 'Dr. Sourabh Sharma',
    degree: 'B.D.S.',
    role: 'Co-founder and dentist',
    photo: null,
    alt: 'Dr. Sourabh Sharma at Shvet Dental',
  },
];

/**
 * Team photo. To add it, put the file in src/assets/clinic/ and write its file
 * name in `photo`. While `photo` is null, a drawing in the same style is shown.
 */
export const team: { photo: string | null; alt: string } = {
  photo: null,
  alt: 'The Shvet Dental team at the clinic in Jagatpura',
};
