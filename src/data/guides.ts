/**
 * The three detailed treatment pages.
 * Medical statements were checked against the NHS, the American Association of
 * Endodontists, the American Association of Orthodontists and the British
 * Orthodontic Society. Dr. Suhani approves the wording before launch.
 */
export type Guide = {
  slug: string;
  h1: string;
  title: string;
  description: string;
  lead: string;
  what: { heading: string; text: string[] };
  signs: { heading: string; intro: string; list: string[]; note: string };
  steps: { heading: string; list: [string, string][] };
  after: { heading: string; text: string[] };
  call: { heading: string; list: string[] };
  faqs: { q: string; a: string }[];
  related: string[];
};

export const hospital = 'Go to a hospital immediately if swelling makes it hard to breathe or swallow.';

export const guides: Guide[] = [
  {
    slug: 'root-canal-treatment',
    h1: 'Root canal treatment in Jagatpura',
    title: 'Root Canal Treatment in Jagatpura, Jaipur | Shvet Dental',
    description: 'What root canal treatment (RCT) involves, signs you may need it and how you recover. Book your visit to Shvet Dental in Jagatpura, Jaipur, on WhatsApp.',
    lead: 'Root canal treatment, or RCT, removes infection from inside a tooth and then seals the space, so that the tooth can stay in your mouth.',
    what: {
      heading: 'What it is',
      text: [
        'Every tooth has a soft centre called the pulp, made of nerves and tiny blood vessels. It runs down narrow channels in the roots, which are the root canals. When decay, a crack or a knock lets bacteria reach the pulp, it can become infected, and it usually cannot heal by itself.',
        'Treatment clears out the infected pulp, cleans the channels and fills them. The tooth no longer has a nerve inside, but it still works as part of your bite. The usual alternative is to take the tooth out, which leaves a gap to think about.',
      ],
    },
    signs: {
      heading: 'Signs you may need it',
      intro: 'You may notice one of these, several, or none at all. Some infected teeth are found only on an X-ray.',
      list: [
        'Toothache that throbs, lingers or wakes you at night',
        'Pain when you bite or press on the tooth',
        'Sensitivity that stays after something hot or cold has gone',
        'A tooth that has turned darker than the others',
        'Swelling, or a small pimple on the gum near the tooth',
      ],
      note: 'These signs can have other causes, so the first step is always an examination.',
    },
    steps: {
      heading: 'What happens, step by step',
      list: [
        ['We examine the tooth', 'We look at the tooth and take a small X-ray in the clinic to see the roots. Then we tell you whether root canal treatment is likely to help, and what else you could choose.'],
        ['The area is numbed', 'Local anaesthetic is used to numb the tooth and the gum around it. You stay awake. If you feel anything sharp, raise your hand and we will stop.'],
        ['The infection is cleaned out', 'The dentist makes a small opening in the tooth, removes the infected pulp, then cleans and shapes the canals.'],
        ['The canals are filled and sealed', 'If the tooth needs time to settle, we place a temporary filling and finish the work at another visit.'],
        ['The tooth is built back up', 'A tooth that has lost a lot of its structure may need a crown, which is a cap that covers and supports it. Your dentist will advise you on this.'],
      ],
    },
    after: {
      heading: 'What to expect afterwards',
      text: [
        'Your lip and cheek may stay numb for a few hours, so wait before you eat or have a hot drink. The tooth and gum can feel sore, mostly when you bite. This usually eases over a few days and should settle within a couple of weeks.',
        'Chew on the other side until the final filling or crown is in place, because the tooth can crack before then. Brush as usual, and come to your follow-up visit even if everything feels fine.',
        'Ask us which pain relief suits you, especially if you are pregnant, have a health condition or take other medicines.',
      ],
    },
    call: {
      heading: 'When to call the clinic',
      list: [
        'Pain that gets worse, or strong pain that lasts more than a few days',
        'New swelling on your gum, face or jaw',
        'A temporary filling or crown that comes out',
        'A bite that feels uneven or too high',
        'Fever, or a rash after taking a medicine',
      ],
    },
    faqs: [
      { q: 'Will it hurt?', a: 'Local anaesthetic is used to numb the tooth before we start. You may feel pressure and movement. Some soreness afterwards is common and usually settles in a few days.' },
      { q: 'How many visits will I need?', a: 'Often two or more, and each can take an hour or longer. It depends on the tooth, its roots and the infection. Your dentist can give you a clearer idea after the X-ray.' },
      { q: 'The pain has gone. Do I still need treatment?', a: 'It is still worth a check. Pain can stop when the nerve inside dies, while the infection carries on around the root. An X-ray helps to show what is happening.' },
      { q: 'Should I have the tooth taken out instead?', a: 'That depends on the tooth. Keeping it avoids a gap, but a tooth with too little left to repair may have to come out. We explain both choices before you decide.' },
      { q: 'Will I need a crown?', a: 'Not always. Back teeth take most of the chewing force, so they need a crown more often than front teeth. The amount of healthy tooth left matters most.' },
    ],
    related: ['dental-implants', 'cosmetic-fillings', 'advanced-dental-care'],
  },
  {
    slug: 'wisdom-tooth-removal',
    h1: 'Wisdom tooth removal in Jaipur',
    title: 'Wisdom Tooth Removal in Jagatpura, Jaipur | Shvet Dental',
    description: 'Not every wisdom tooth needs to come out. Learn the signs, what removal involves and how you heal, then book a check at Shvet Dental in Jagatpura, Jaipur.',
    lead: 'Some wisdom teeth cause trouble and some never do. We check how yours are growing before we suggest taking anything out.',
    what: {
      heading: 'Why wisdom teeth cause trouble',
      text: [
        'Wisdom teeth are the last molars, one at each back corner of the mouth. They usually come through in the late teens or early twenties, when the other teeth are already in place. Some people have all four, and some have fewer or none.',
        'If there is not enough room, a wisdom tooth can get stuck against the tooth in front or stay partly under the gum. Dentists call this an impacted tooth. The flap of gum over it can trap food and germs, which leads to soreness and infection.',
        'A wisdom tooth that is healthy and causing no problems is usually left where it is and looked at during check-ups.',
      ],
    },
    signs: {
      heading: 'Signs to have checked',
      intro: 'Trouble often comes and goes, so book a check even if it has settled down for now.',
      list: [
        'Pain or swelling at the back of your jaw',
        'Red, sore gum around a tooth that is only partly through',
        'Food that keeps getting stuck in the same place',
        'A bad taste or smell that keeps coming back',
        'Difficulty opening your mouth fully',
      ],
      note: 'If the swelling is spreading or you also have a fever, call us that day.',
    },
    steps: {
      heading: 'What happens, step by step',
      list: [
        ['We check the tooth and take an X-ray', 'The X-ray helps us see the roots and the angle of the tooth. If a wider X-ray is needed before we can advise you, we will say so.'],
        ['We talk through your choices', 'We explain whether to leave it, treat the gum or remove the tooth, and the risks that apply to you. Tell us about your health, allergies and every medicine you take, including blood thinners.'],
        ['The area is numbed', 'Local anaesthetic is used to numb the tooth and gum. You stay awake, and you can ask us to pause at any time.'],
        ['The tooth is removed', 'The dentist loosens the tooth and lifts it out. If it is under the gum, a small cut is made first, and the tooth may come out in sections. Expect to feel pressure.'],
        ['The area is protected', 'You bite on a clean pad to help a blood clot form. Stitches are used if the gum needs them. Before you leave, we go through what to do at home.'],
      ],
    },
    after: {
      heading: 'What to expect afterwards',
      text: [
        'Some pain and swelling is normal and usually starts to improve after a day or two. Your jaw can feel stiff, your cheek may bruise, and chewing may be uncomfortable for up to two weeks. Many people return to normal activities the next day. A more difficult removal may need one to three days off.',
        'Look after the blood clot in the socket, because it helps the area heal. Do not smoke, drink alcohol or have very hot drinks. Eat soft food, avoid nuts and seeds, and clean your other teeth with care. We will tell you when to start rinsing gently with warm salt water, and which pain relief suits you.',
      ],
    },
    call: {
      heading: 'When to call the clinic',
      list: [
        'Bleeding that does not stop after you press on it firmly for ten minutes',
        'Pain or swelling that is severe or getting worse',
        'Strong, throbbing pain a few days later, which can mean the clot has been lost (dry socket)',
        'A bad taste together with a fever or feeling unwell',
        'Numbness in your lip, chin or tongue that has not worn off by the next day',
      ],
    },
    faqs: [
      { q: 'Do all wisdom teeth need to come out?', a: 'No. If a wisdom tooth is healthy, can be cleaned and is not harming the tooth in front, it is usually left alone and checked from time to time.' },
      { q: 'How long does the removal take?', a: 'Often only a few minutes once the area is numb, and usually no more than 40. A buried tooth takes longer than one that is fully through. Allow extra time for the numbing and the aftercare advice.' },
      { q: 'Can it be removed while it is infected?', a: 'Sometimes the infection is treated first, so that the area is easier to numb. Your dentist will decide after examining you, so do not wait for the swelling to pass before you call.' },
      { q: 'What are the risks?', a: 'Most removals are straightforward. Possible problems include infection, dry socket and, less often, numbness of the lip, chin or tongue, which usually improves over weeks or months. We talk these through before you decide.' },
      { q: 'When can I eat normally again?', a: 'Start with soft or liquid food once the numbness has worn off. Go back to firmer food as chewing becomes comfortable, which may take a few days or longer.' },
    ],
    related: ['minor-oral-surgery', 'root-canal-treatment', 'advanced-dental-care'],
  },
  {
    slug: 'clear-aligners',
    h1: 'Clear aligners and Invisalign in Jaipur',
    title: 'Clear Aligners and Invisalign in Jaipur | Shvet Dental',
    description: 'How clear aligners and Invisalign straighten teeth, who they suit and what daily wear is like. Book a visit to Shvet Dental in Jagatpura, Jaipur.',
    lead: 'Clear aligners are removable trays that straighten teeth little by little. They suit many people, but they only work while you are wearing them.',
    what: {
      heading: 'What they are',
      text: [
        'Aligners are thin, clear plastic trays shaped to fit closely over your teeth. You wear them as a series. Each set is slightly different from the last, so it moves certain teeth a small distance. Invisalign is one well-known brand of clear aligner.',
        'Because the trays come out, you can eat what you like and clean your teeth in the normal way. The other side of that freedom is discipline, because trays left in their case do nothing.',
        'Fixed braces do the same job in a different way, and they can suit larger or more complicated movements better. We talk through both with you.',
      ],
    },
    signs: {
      heading: 'When people ask about aligners',
      intro: 'You do not need to know the right treatment before you come. These are common reasons to ask.',
      list: [
        'Teeth that are crowded or overlap',
        'Gaps between the teeth',
        'Teeth that have drifted since earlier braces',
        'Front teeth that stick out a little',
        'Teeth that are hard to clean because of where they sit',
      ],
      note: 'Decay and gum problems are treated first. Aligners do not suit every bite, and we will tell you if yours needs something else.',
    },
    steps: {
      heading: 'What happens, step by step',
      list: [
        ['We examine your teeth and bite', 'We check your teeth and gums, take X-rays if they are needed, and ask what you would like to change.'],
        ['Your plan is made', 'The shape of your teeth is recorded so that the trays can be made to fit. The plan sets out which teeth will move, in what order, and roughly how long it should take.'],
        ['You get your first trays', 'We check the fit and show you how to put them in and take them out. Small tooth-coloured bumps, called attachments, may be bonded to some teeth to help guide the movement.'],
        ['You wear them and change sets', 'Most plans ask for about 22 hours a day, with the trays out only to eat, drink and brush. You move to the next set every week or two, as your dentist advises.'],
        ['We check your progress', 'Regular visits show whether the teeth are moving as planned. Some people need extra trays along the way.'],
        ['You move on to retainers', 'Teeth tend to drift back, so you wear retainers once the straightening is finished.'],
      ],
    },
    after: {
      heading: 'What daily wear is like',
      text: [
        'Each new set can feel tight for a few days. Your speech may sound a little different at first, until your tongue gets used to the trays.',
        'Take the trays out for food and for any drink except plain water. Heat can change their shape, so keep them away from hot drinks and hot water. Brush before you put them back, and clean the trays with cool water and a soft brush. Keep them in their case whenever they are out.',
      ],
    },
    call: {
      heading: 'When to call the clinic',
      list: [
        'A tray that is lost or cracked',
        'A tray that no longer fits fully over your teeth',
        'An attachment that has come off',
        'A sharp edge that rubs your tongue or cheek',
        'Pain that lasts more than a few days, or sore, bleeding gums',
      ],
    },
    faqs: [
      { q: 'How long does treatment take?', a: 'It depends on how far the teeth need to move and how steadily you wear the trays. Small changes may take some months, while larger ones can take a year or two. Your plan will give you an estimate.' },
      { q: 'Will people notice them?', a: 'Clear trays are hard to see from a normal distance, though they are not invisible. Attachments can show a little up close.' },
      { q: 'Are aligners better than braces?', a: 'Neither is better for everyone. Aligners are easier to clean around and can be removed. Braces work all day without you having to remember them, and they can handle some movements more easily.' },
      { q: 'Can teenagers wear aligners?', a: 'Many can, once enough adult teeth are through. They need to be ready to wear the trays all day and look after them. We talk about this with you and your teenager together.' },
      { q: 'What happens if I do not wear them enough?', a: 'The teeth fall behind the plan and the next set may not fit. Tell us early. You may need to stay on the same set for longer, or have new trays made.' },
    ],
    related: ['braces-orthodontics', 'retainers', 'teeth-cleaning-polishing'],
  },
];
