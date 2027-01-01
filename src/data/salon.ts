export interface Service {
  id: string;
  title: string;
  from: string;
  description: string;
}

// DUMMY DATA: prices, team, reviews, photos and contact details are placeholders. Replace before launch.
export const services: Service[] = [
  {
    id: 'haircut',
    title: 'Haircut',
    from: '₹600',
    description: 'Fades, crops, quiffs or just a proper tidy-up. Washed, cut and styled.'
  },
  {
    id: 'beard',
    title: 'Beard & shave',
    from: '₹350',
    description: 'Lines cleaned up with a razor, length evened out, finished with a hot towel.'
  },
  {
    id: 'colour',
    title: 'Hair colour',
    from: '₹1,500',
    description: 'Cover the grey or go for something louder. We match it to your skin first.'
  },
  {
    id: 'groom',
    title: 'Groom package',
    from: '₹12,000',
    description: 'Hair, beard and facial for your wedding, with a trial before the big day.'
  }
];

export const team = [
  {
    id: 'aarav',
    name: 'Aarav Mehta',
    role: 'Head barber',
    handle: '@aarav.bollywood',
    bio: 'Skin fades and sharp partings. Ask him about the hat.',
    image: 'photos/team-aarav.jpg'
  },
  {
    id: 'rohan',
    name: 'Rohan D’Souza',
    role: 'Cuts and colour',
    handle: '@rohan.bollywood',
    bio: 'Patient with first haircuts, fearless with bleach.',
    image: 'photos/team-rohan.jpg'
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
    name: 'Arjun Nair',
    role: 'Skin fade',
    quote: 'Best fade I’ve had in Bandra. It still looked sharp two weeks later.'
  },
  {
    id: 't2',
    name: 'Dev Malhotra',
    role: 'Beard and shave',
    quote: 'Went in looking like a castaway. My own mother asked who I was.'
  },
  {
    id: 't3',
    name: 'Imran Shaikh',
    role: 'Groom package',
    quote: 'They sorted me and six groomsmen in one morning. Nobody was late.'
  }
];

export const portfolio = [
  { id: 'textured-crop', label: 'Textured crop' },
  { id: 'side-part', label: 'Side part' },
  { id: 'skin-fade', label: 'Skin fade' },
  { id: 'long-curls', label: 'Long curls' },
  { id: 'twists', label: 'Twists and taper' },
  { id: 'beard-shape', label: 'Beard shape-up' },
  { id: 'full-beard', label: 'Slick back, full beard' },
  { id: 'taper', label: 'Low taper' },
  { id: 'hot-shave', label: 'Hot towel shave' }
];

export const salonInfo = {
  hours: 'Tuesday to Saturday, 10 am to 7 pm',
  address: 'Bandra West, Mumbai',
  phone: '+91 00000 00000',
  email: 'hello@bollywoodsalon.in',
  instagram: 'https://www.instagram.com/bollywoodsalon'
};
