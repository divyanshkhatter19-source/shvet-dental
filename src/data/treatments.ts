/** All 16 treatments. `image` is a file name in src/assets/treatments, src/assets/clinic or src/assets/drawings. */
export type Treatment = {
  slug: string;
  name: string;
  /** Shorter label for lists and menus. */
  short?: string;
  group: GroupId;
  text: string;
  image: string;
  alt: string;
  /** Which part of the picture to keep in view when it is cropped (CSS object-position). */
  focus?: string;
  /** Has its own page. */
  priority?: boolean;
};

export type GroupId = 'pain' | 'straight' | 'smile' | 'everyday';

export const groups: { id: GroupId; name: string; intro: string }[] = [
  { id: 'pain', name: 'Pain and repair', intro: 'For a tooth that hurts, has broken, or is no longer there.' },
  { id: 'straight', name: 'Straightening', intro: 'For crowded, crooked or gapped teeth, and for keeping them in place afterwards.' },
  { id: 'smile', name: 'Smile and appearance', intro: 'For the shape and shade of the teeth people see.' },
  { id: 'everyday', name: 'Everyday and family care', intro: 'For check-ups, cleaning, gums and growing children.' },
];

export const treatments: Treatment[] = [
  {
    slug: 'root-canal-treatment', name: 'Root Canal Treatment (RCT)', short: 'Root Canal Treatment', group: 'pain', priority: true,
    text: 'When decay or a crack lets infection reach the soft centre of a tooth, the tooth can ache, throb or feel sore to bite on. Root canal treatment cleans out that infected centre, then fills and seals the space so that the natural tooth can stay. Local anaesthetic is used to numb the area. Your dentist will take an X-ray before advising it.',
    image: 'root-canal-treatment.jpg', alt: 'A dentist in a white gown and mask leaning over to treat a patient', focus: '50% 14%',
  },
  {
    slug: 'wisdom-tooth-removal', name: 'Wisdom Tooth Removal', group: 'pain', priority: true,
    text: 'Wisdom teeth are the last molars at the very back, and they often run short of room. Not every one needs to come out. Removal is usually considered when a wisdom tooth is trapped, decayed, or causing repeated swelling and infection. After an examination and an X-ray, your dentist will explain whether to watch it or take it out.',
    image: 'wisdom-tooth-xray.jpg', alt: 'Dental X-ray of a full set of teeth, with the lower wisdom teeth still under the gum at each end',
  },
  {
    slug: 'clear-aligners', name: 'Aligners / Invisalign', group: 'straight', priority: true,
    text: 'Clear aligners are thin, removable trays made to fit your teeth. You wear them for most of the day and take them out to eat and brush. Each new set moves the teeth a little further. They suit many people with crowding or gaps, but not everyone, so the first step is an examination and a talk about what you would like to change.',
    image: 'clear-aligner-in-hand.jpg', alt: 'A gloved hand holding a clear, removable aligner tray',
  },
  {
    slug: 'advanced-dental-care', name: 'Advanced Dental Care', group: 'everyday',
    text: 'A check-up, a diagnosis and a clear plan. We look at your teeth, gums and bite, ask about anything that bothers you, and take an X-ray if it is needed. Then we explain what we found in plain words, what can wait and what should not. It is a sensible place to start if you are new here or unsure what you need.',
    image: 'dental-chair.jpg', alt: 'The dental chair in the treatment room at Shvet Dental',
  },
  {
    slug: 'dental-implants', name: 'Dental Implants', group: 'pain',
    text: 'An implant replaces the root of a missing tooth. A small metal post is placed in the jawbone and, once the bone has healed around it, it supports a crown, bridge or denture. This takes several visits over some months. It depends on healthy gums and enough bone, so your dentist will examine you carefully before suggesting it.',
    image: 'dental-implant-model.jpg', alt: 'A gloved hand holding a large model of a dental implant with a crown on top', focus: '50% 22%',
  },
  {
    slug: 'smile-design-veneers', name: 'Smile Design & Veneers', group: 'smile',
    text: 'Smile design means planning changes to the shape, colour or position of your front teeth so that they suit your face. Veneers are one way to do it. They are thin covers bonded to the front of the teeth. A little enamel is usually removed first, which cannot be undone, so we talk through the simpler options with you as well.',
    image: 'porcelain-veneer.jpg', alt: 'A thin porcelain veneer held beside a model of the upper front teeth',
  },
  {
    slug: 'full-mouth-rehabilitation', name: 'Full Mouth Rehabilitation', group: 'pain',
    text: 'Some people need more than one kind of care at once, for worn, broken, missing or infected teeth. Full mouth rehabilitation brings those treatments into one plan. It may combine fillings, root canal treatment, crowns, bridges or implants, done in a sensible order over several visits. We start with whatever hurts or could get worse.',
    image: 'dental-study-models.jpg', alt: 'A hand holding plaster study models of the upper and lower teeth', focus: '50% 22%',
  },
  {
    slug: 'teeth-cleaning-polishing', name: 'Teeth Cleaning & Polishing', group: 'everyday',
    text: 'Brushing cannot remove plaque once it has hardened into tartar. Cleaning, also called scaling, lifts it away from the teeth and along the gum line. Polishing then smooths the surface and takes off surface stains. Teeth can feel a little sensitive for a few days. How often you need it depends on your gums, and your dentist will suggest a routine.',
    image: 'teeth-cleaning.jpg', alt: 'A dentist using a fine hand instrument and a mirror along the edge of the gums',
  },
  {
    slug: 'cosmetic-fillings', name: 'Cosmetic Fillings', group: 'smile',
    text: 'A filling repairs a tooth after decay or a small chip. We remove the decayed part, then build the tooth back up with a tooth-coloured material chosen to blend in with the rest. It is set hard with a light and shaped to your bite. Small cavities are simpler to treat than large ones, so it helps to come in early.',
    image: 'tooth-coloured-filling.svg', alt: 'Drawing of a tooth-coloured filling being set hard with a light',
  },
  {
    slug: 'gum-treatment', name: 'Gum Treatment', group: 'everyday',
    text: 'Gums that bleed when you brush, look swollen or feel sore are often an early sign of gum disease. Treatment usually begins with a thorough cleaning above and below the gum line, along with advice on brushing and cleaning between the teeth at home. Deeper gum problems may need more than one visit, and regular checks afterwards.',
    image: 'gum-check-instruments.jpg', alt: 'A dental mirror and a fine curved instrument used to check and clean around the gums',
  },
  {
    slug: 'minor-oral-surgery', name: 'Minor Oral Surgery', group: 'pain',
    text: 'Some problems need a small procedure, such as taking out a broken root, a buried tooth or a small piece of extra tissue. These are done here in the dental chair, with local anaesthetic to numb the area. We explain each step beforehand, give you clear advice for the days that follow, and tell you when to come back for a check.',
    image: 'dental-instruments.jpg', alt: 'Clean steel dental instruments laid out on a white surface', focus: '50% 22%',
  },
  {
    slug: 'night-sports-guards', name: 'Night & Sports Guards', group: 'everyday',
    text: 'If you grind or clench your teeth in your sleep, a night guard sits between them and helps limit the wear. A sports guard does a different job. It covers the teeth during games such as cricket, hockey or boxing, where a knock to the mouth is possible. Both are shaped to your teeth, so they stay in place and are easier to wear.',
    image: 'night-and-sports-guards.svg', alt: 'Drawing of a slim clear night guard next to a thicker sports guard',
  },
  {
    slug: 'retainers', name: 'Retainers', group: 'straight',
    text: 'Teeth tend to drift back after braces or aligners. A retainer holds them in their new position while the bone and gums settle. It may be a removable tray or a thin wire fixed behind the front teeth. Your dentist will explain how long to wear it and how to keep it clean. If yours is lost or cracked, come in soon.',
    image: 'retainers.svg', alt: 'Drawing of two kinds of retainer: a thin wire fixed behind the front teeth, and a clear removable tray',
  },
  {
    slug: 'childrens-dentistry', name: 'Children’s Dentistry (Pedodontics)', short: 'Children’s Dentistry', group: 'everyday',
    text: 'First visits work well when they are short, friendly and unhurried. Children can look around, sit in the chair and ask questions before we count and check their teeth. Children’s dentistry covers check-ups, cleaning, fillings and advice on brushing and diet. Bring your child in early, before anything hurts, so that the clinic already feels familiar.',
    image: 'milk-teeth-and-small-brush.svg', alt: 'Drawing of a child’s twenty milk teeth beside a small toothbrush',
  },
  {
    slug: 'teeth-whitening', name: 'Teeth Whitening', group: 'smile',
    text: 'Whitening lightens the natural colour of your teeth with a bleaching gel. Results vary from person to person and fade with time, especially with tea, coffee or tobacco. It works on natural teeth only, so crowns, veneers and fillings keep their shade. Some people feel sensitivity for a few days. We check your teeth and gums first to see if it suits you.',
    image: 'tooth-shade-guide.svg', alt: 'Drawing of a shade guide, with sample teeth from darker to lighter',
  },
  {
    slug: 'braces-orthodontics', name: 'Braces & Orthodontics', group: 'straight',
    text: 'Braces use small brackets and a wire, fixed to the teeth, to straighten them step by step. They stay on for the whole treatment, so there is nothing to remember to wear, but they need careful cleaning. Aligners can be taken out, though they only work while you wear them. Your dentist will explain which of the two suits your teeth.',
    image: 'braces-model.jpg', alt: 'A teaching model of teeth fitted with fixed braces',
  },
];

export const bySlug = (slug: string) => treatments.find((t) => t.slug === slug);
export const pageUrl = (t: Treatment) => (t.priority ? `/treatments/${t.slug}/` : `/treatments/#${t.slug}`);
export const bookUrl = (t: Treatment) => `/book/?treatment=${t.slug}#form`;
