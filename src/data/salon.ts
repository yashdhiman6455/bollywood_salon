const withUnsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&fit=crop&auto=format`;

export type ServiceCategory = 'cut' | 'colour' | 'treatment' | 'bridal';

export interface Service {
  id: string;
  title: string;
  category: ServiceCategory;
  from: string;
  description: string;
  image: string;
  alt: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  handle: string;
  bio: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  stars: number;
  quote: string;
  image: string;
}

export interface BookingSelection {
  service?: string;
}

export const services: Service[] = [
  {
    id: 'cut-style',
    title: 'Cut & Style',
    category: 'cut',
    from: '£65',
    description: 'Precision architecture for every texture, finished with a bespoke blowout and polished edge.',
    image: withUnsplash('1517841905240-472988babdf9'),
    alt: 'Precision haircut and styling'
  },
  {
    id: 'colour',
    title: 'Colour',
    category: 'colour',
    from: '£120',
    description: 'Custom tonal blending, balayage, and gloss services blended to complement your skin and style.',
    image: withUnsplash('1544006561-8562387b2e26'),
    alt: 'Hair colour and balayage service'
  },
  {
    id: 'treatments',
    title: 'Treatments',
    category: 'treatment',
    from: '£55',
    description: 'Deep repair and keratin rituals that restore shine, strength, and movement to stressed hair.',
    image: withUnsplash('1560473180-0b0f8989c8c1'),
    alt: 'Hair treatment and keratin ritual'
  },
  {
    id: 'bridal',
    title: 'Bridal',
    category: 'bridal',
    from: '£200',
    description: 'Bespoke bridal hair and trial sessions designed for your wedding day editorial moment.',
    image: withUnsplash('1534528741775-53994a69dafe'),
    alt: 'Bridal hair styling'
  }
];

export const team: TeamMember[] = [
  {
    id: 'marie',
    name: 'Marie Laurent',
    role: 'Creative Director',
    specialty: 'Colour & Editorial',
    handle: '@marie.bollywood',
    bio: 'Former runway stylist with a signature in lived-in colour and effortless shape.',
    image: withUnsplash('1580489944761-15a12d8c708d', 600)
  },
  {
    id: 'chloe',
    name: 'Chloe Park',
    role: 'Senior Stylist',
    specialty: 'Precision Cutting',
    handle: '@chloe.bollywood',
    bio: 'Architectural cuts and texture-led shaping for short and long hair.',
    image: withUnsplash('1527982370561-be006772f5e2', 600)
  },
  {
    id: 'tom',
    name: 'Tom Ashby',
    role: 'Stylist',
    specialty: 'Menswear & Grooming',
    handle: '@tom.bollywood',
    bio: 'Modern barbering and grooming with an editorial finish.',
    image: withUnsplash('1570259508385-277c9944f1a1', 600)
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Amara Singh',
    role: 'Editorial client',
    stars: 5,
    quote: 'The colour is exactly how I imagined it—soft, expensive, and completely mine.',
    image: withUnsplash('1535713875002-d1d0cf327fda', 400)
  },
  {
    id: 't2',
    name: 'Luca Moretti',
    role: 'Creative producer',
    stars: 5,
    quote: 'Effortless style that lasts. My hair has never felt this healthy after a blowout.',
    image: withUnsplash('1500648767791-00dcc994a43e', 400)
  },
  {
    id: 't3',
    name: 'Zara Khan',
    role: 'Bride',
    stars: 5,
    quote: 'My wedding hair was a dream. Every pin and wave held perfectly all day.',
    image: withUnsplash('1524504388940-b1c1722653e1', 400)
  }
];

export const portfolio = [
  { id: 'p1', image: withUnsplash('1522337251118-5a8969ba140d', 900), label: 'Velvet Blowout' },
  { id: 'p2', image: withUnsplash('1517841905240-472988babdf9', 900), label: 'Precision Cut' },
  { id: 'p3', image: withUnsplash('1544006561-8562387b2e26', 900), label: 'Tonal Colour' },
  { id: 'p4', image: withUnsplash('1560473180-0b0f8989c8c1', 900), label: 'Keratin Ritual' },
  { id: 'p5', image: withUnsplash('1534528741775-53994a69dafe', 900), label: 'Bridal Updo' },
  { id: 'p6', image: withUnsplash('1526836953706-bef1e6d1f393', 900), label: 'Gloss Finish' },
  { id: 'p7', image: withUnsplash('1586503567195-25d4f0e0d5a6', 900), label: 'Editorial Waves' },
  { id: 'p8', image: withUnsplash('1541089866903-7f623957008c', 900), label: 'Architectural Cut' }
];

export const beforeAfter = {
  before: withUnsplash('1496747611176-88307946b7d0', 1200),
  after: withUnsplash('1522337251118-5a8969ba140d', 1200)
};

export const salonInterior = withUnsplash('1606982749117-85632b206a26', 1200);

export const salonInfo = {
  name: 'Bollywood Salon',
  hours: 'Tue – Sat: 10:00 AM – 7:00 PM',
  address: 'Flagship Studio • Bandra West, Mumbai',
  phone: '+91 98200 12345',
  email: 'hello@bollywoodsalon.in'
};

export const marqueeItems = [
  'CUT', 'COLOR', 'BALAYAGE', 'EXTENSIONS', 'BLOWOUT', 'TREATMENTS', 'BRIDAL', 'GLOSS', 'KERATIN'
];
