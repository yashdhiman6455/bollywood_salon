export interface Service {
  id: string;
  title: string;
  from: string;
  description: string;
}

// DUMMY DATA: prices, team, reviews, photos and contact details are placeholders. Replace before launch.
export const services: Service[] = [
  {
    id: 'her',
    title: 'Women’s styling',
    from: '₹900',
    description: 'Cuts, blow-dries and keratin, planned around your face and how much time you have in the morning.'
  },
  {
    id: 'him',
    title: 'Men’s grooming',
    from: '₹600',
    description: 'Fades, scissor cuts and beard shaping, finished with a straight razor and a hot towel.'
  },
  {
    id: 'colour',
    title: 'Hair colour',
    from: '₹1,500',
    description: 'Balayage, global colour or quiet grey cover. We match the shade to your skin first.'
  },
  {
    id: 'wedding',
    title: 'Bride & groom',
    from: '₹15,000',
    description: 'Hair, make-up and grooming for you both, with a trial before the big day.'
  }
];

export const team = [
  {
    id: 'meera',
    name: 'Meera Iyer',
    role: 'Creative director, women’s hair',
    handle: '@meera.bollywood',
    bio: 'Cuts and blow-dries that still sit right a month later.',
    image: 'photos/team-meera.jpg'
  },
  {
    id: 'aarav',
    name: 'Aarav Mehta',
    role: 'Head barber',
    handle: '@aarav.bollywood',
    bio: 'Skin fades, sharp partings and clean scissor work.',
    image: 'photos/team-aarav.jpg'
  },
  {
    id: 'sana',
    name: 'Sana Qureshi',
    role: 'Colour and bridal',
    handle: '@sana.bollywood',
    bio: 'Balayage on weekdays, brides at the weekend.',
    image: 'photos/team-sana.jpg'
  },
  {
    id: 'kabir',
    name: 'Kabir Khan',
    role: 'Beards and shaves',
    handle: '@kabir.bollywood',
    bio: 'Straight razor, hot towel, steady hands.',
    image: 'photos/team-kabir.jpg'
  }
];

export const testimonials = [
  {
    id: 't1',
    name: 'Ananya Rao',
    role: 'Balayage',
    quote: 'I brought one blurry photo and left with exactly that colour. It has grown out beautifully.'
  },
  {
    id: 't2',
    name: 'Arjun Nair',
    role: 'Skin fade',
    quote: 'Best fade I’ve had in Bandra. It still looked sharp two weeks later.'
  },
  {
    id: 't3',
    name: 'Nisha and Dev Malhotra',
    role: 'Bride and groom',
    quote: 'They got us both ready in one morning, and nobody was late to the mandap.'
  }
];

export interface Look {
  /** Also the photo's file name. */
  id: string;
  name: string;
  note: string;
  service: string;
}

export const looks: Record<'women' | 'men', Look[]> = {
  women: [
    { id: 'look-waves', name: 'Honey waves', note: 'Loose waves with warm ends that catch the light.', service: 'Hair colour' },
    { id: 'long-layers', name: 'Long layers', note: 'Length stays, weight goes. Easy to blow-dry at home.', service: 'Women’s styling' },
    { id: 'natural-curls', name: 'Natural curls', note: 'Cut dry, curl by curl, so the shape holds.', service: 'Women’s styling' },
    { id: 'lavender', name: 'Lavender', note: 'Lightened first, then toned. Allow a full afternoon.', service: 'Hair colour' },
    { id: 'look-bridal', name: 'Bridal bun', note: 'A low bun with fresh flowers, set to last the whole day.', service: 'Bride & groom' }
  ],
  men: [
    { id: 'look-quiff', name: 'Side-swept quiff', note: 'Short sides, height in front, and a beard to match.', service: 'Men’s grooming' },
    { id: 'look-slick', name: 'Slick back', note: 'Grown out and combed back with a light wet finish.', service: 'Men’s grooming' },
    { id: 'look-mullet', name: 'Modern mullet', note: 'Textured on top, tight at the temples, long behind.', service: 'Men’s grooming' },
    { id: 'look-tied', name: 'Tied back, full beard', note: 'Long hair tied away from a shaped full beard.', service: 'Men’s grooming' },
    { id: 'textured-crop', name: 'Curly crop', note: 'Curls kept on top with a clean taper below.', service: 'Men’s grooming' }
  ]
};

export const portfolio = [
  { id: 'bridal-veil', label: 'Bridal hair and make-up' },
  { id: 'skin-fade', label: 'Skin fade' },
  { id: 'blow-dry', label: 'Blow-dry' },
  { id: 'beard-trim', label: 'Beard trim' },
  { id: 'rolled-updo', label: 'Rolled updo' },
  { id: 'side-part', label: 'Side part' },
  { id: 'foils', label: 'Foil highlights' },
  { id: 'full-beard', label: 'Slick back, full beard' },
  { id: 'clipper-cut', label: 'Clipper cut' },
  { id: 'hot-shave', label: 'Hot towel shave' }
];

export const salonInfo = {
  hours: 'Tuesday to Saturday, 10 am to 7 pm',
  address: 'Bandra West, Mumbai',
  phone: '+91 00000 00000',
  email: 'hello@bollywoodsalon.in',
  instagram: 'https://www.instagram.com/bollywoodsalon'
};
