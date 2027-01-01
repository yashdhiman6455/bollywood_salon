const withUnsplash = (id: string, w = 800) =>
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
    image: withUnsplash('1492106087820-71f1a00d2b11'),
    alt: 'Hair colour and balayage service'
  },
  {
    id: 'treatments',
    title: 'Treatments',
    category: 'treatment',
    from: '£55',
    description: 'Deep repair and keratin rituals that restore shine, strength, and movement to stressed hair.',
    image: withUnsplash('1634449571010-02389ed0f9b0'),
    alt: 'Hair treatment and keratin ritual'
  },
  {
    id: 'bridal',
    title: 'Bridal',
    category: 'bridal',
    from: '£200',
    description: 'Bespoke bridal hair and trial sessions designed for your wedding day editorial moment.',
    image: withUnsplash('1582095133179-bfd08e2fc6b3'),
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
    image: withUnsplash('1544005313-94ddf0286df2', 600)
  },
  {
    id: 'chloe',
    name: 'Chloe Park',
    role: 'Senior Stylist',
    specialty: 'Precision Cutting',
    handle: '@chloe.bollywood',
    bio: 'Architectural cuts and texture-led shaping for short and long hair.',
    image: withUnsplash('1494790108377-be9c29b29330', 600)
  },
  {
    id: 'tom',
    name: 'Tom Ashby',
    role: 'Stylist',
    specialty: 'Menswear & Grooming',
    handle: '@tom.bollywood',
    bio: 'Modern barbering and grooming with an editorial finish.',
    image: withUnsplash('1605980776566-0486c3ac7617', 600)
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    name: 'Amara Singh',
    role: 'Editorial client',
    stars: 5,
    quote: 'The colour is exactly how I imagined it—soft, expensive, and completely mine.',
    image: withUnsplash('1573496359142-b8d87734a5a2', 400)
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
  { id: 'p1', image: withUnsplash('1522337360788-8b13dee7a37e', 700), label: 'Velvet Blowout' },
  { id: 'p2', image: withUnsplash('1517841905240-472988babdf9', 700), label: 'Precision Cut' },
  { id: 'p3', image: withUnsplash('1554519934-e32b1629d9ee', 700), label: 'Tonal Colour' },
  { id: 'p4', image: withUnsplash('1595476108010-b4d1f102b1b1', 700), label: 'Keratin Ritual' },
  { id: 'p5', image: withUnsplash('1582095133179-bfd08e2fc6b3', 700), label: 'Bridal Updo' },
  { id: 'p6', image: withUnsplash('1492106087820-71f1a00d2b11', 700), label: 'Gloss Finish' },
  { id: 'p7', image: withUnsplash('1470259078422-826894b933aa', 700), label: 'Editorial Waves' },
  { id: 'p8', image: withUnsplash('1519699047748-de8e457a634e', 700), label: 'Architectural Cut' }
];

export const beforeAfter = {
  before: withUnsplash('1580618672591-eb180b1a973f', 1200),
  after: withUnsplash('1522337360788-8b13dee7a37e', 1200)
};

export const salonInterior = withUnsplash('1600948836101-f9ffda59d250', 1200);

export const salonInfo = {
  name: "Mehak's Makeover",
  hours: 'Tue – Sat: 10:00 AM – 7:00 PM',
  address: 'Flagship Studio • Bandra West, Mumbai',
  phone: '+91 98200 12345',
  email: 'hello@mehaksmakeover.in'
};

export const marqueeItems = [
  'CUT', 'COLOR', 'BALAYAGE', 'EXTENSIONS', 'BLOWOUT', 'TREATMENTS', 'BRIDAL', 'GLOSS', 'KERATIN'
];
