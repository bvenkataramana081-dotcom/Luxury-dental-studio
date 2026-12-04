export interface Doctor {
  id: string;
  name: string;
  title: string;
  credentials: string;
  bio: string;
  specialties: string[];
  image: string;
  education: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  duration: string;
  recovery: string;
  priceRange: string;
  image: string;
  features: string[];
}

export interface SmileTransformation {
  id: string;
  title: string;
  patientName: string;
  category: 'Veneers' | 'Implants' | 'Full Mouth' | 'Whitening';
  beforeImage: string;
  afterImage: string;
  quote: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  comment: string;
  treatment: string;
  date: string;
}

export const DOCTORS: Doctor[] = [
  {
    id: 'elena-vance',
    name: 'Dr. Elena Vance, DDS',
    title: 'Lead Prosthodontist & Founder',
    credentials: 'DDS, Columbia University College of Dental Medicine',
    bio: 'Dr. Vance has dedicated over 18 years to mastering the intersection of biological precision and exquisite artistic aesthetics. Recognized globally for her work in porcelain veneer design and full-mouth rehabilitation.',
    specialties: ['Porcelain Veneers', 'Digital Smile Design', 'Full Mouth Rehabilitation'],
    image: '/src/assets/images/doctor_elena_vance_1796321685911.jpg',
    education: 'Residency in Prosthodontics, Memorial Sloan Kettering Cancer Center'
  },
  {
    id: 'julian-sterling',
    name: 'Dr. Julian Sterling, DMD',
    title: 'Implantologist & Aesthetic Surgeon',
    credentials: 'DMD, Harvard School of Dental Medicine',
    bio: 'Pioneering minimally invasive implant surgery and advanced bone grafting techniques, Dr. Sterling ensures every patient experiences absolute comfort and uncompromising structural integrity.',
    specialties: ['Dental Implants', 'Periodontal Microsurgery', 'Bone Regeneration'],
    image: '/src/assets/images/hero_dental_studio_1796321685431.jpg', // Using studio shot as a refined alternate portrait
    education: 'Fellow, International Congress of Oral Implantologists'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'veneers',
    number: '01',
    title: 'Porcelain Veneers & Smile Makeovers',
    shortDesc: 'Hand-crafted ultra-thin porcelain shells designed to harmonize with your facial geometry and natural luminance.',
    fullDesc: 'Our signature veneer procedure uses ultrathin, bespoke lithium disilicate ceramics. Each tooth is custom-sculpted in our master laboratory to reflect light just like natural enamel, correcting alignment, shade, and contour with minimal intervention.',
    duration: '2-3 visits over 14 days',
    recovery: 'Immediate (zero downtime)',
    priceRange: '$2,200 - $3,500 per tooth',
    image: '/src/assets/images/service_veneers_1796321684764.jpg',
    features: [
      'Digital 3D Smile Mockup before touch',
      'No-prep or minimal-prep options available',
      'Lifelike optical translucency & shade-matching',
      '10-year structural warranty'
    ]
  },
  {
    id: 'implants',
    number: '02',
    title: 'Precision Dental Implants',
    shortDesc: 'Permanently restore missing teeth with computer-guided titanium or zirconia implants that look and feel completely natural.',
    fullDesc: 'Utilizing 3D cone-beam computed tomography (CBCT) and surgical navigation, Dr. Sterling places dental implants with sub-millimeter precision. The result is a rock-solid foundation that stimulates jawbone health and prevents facial sagging.',
    duration: '3-6 months (total osseointegration)',
    recovery: '1-2 days mild rest',
    priceRange: '$4,500 - $6,800 per implant',
    image: '/src/assets/images/service_implants_1796321690704.jpg',
    features: [
      'Computer-guided flapless surgery',
      'Biocompatible titanium & zirconia alloys',
      'Same-day temporary crowns available',
      'Lifelong durability guarantee'
    ]
  },
  {
    id: 'digital-smile-design',
    number: '03',
    title: 'Digital Smile Design & 3D Preview',
    shortDesc: 'See your brand-new smile before treatment even begins using advanced facial scanning and virtual simulation.',
    fullDesc: 'We merge high-resolution facial photography with intraoral scans into our proprietary software suite. You can test-drive your new smile in real life with our physical 3D mockups.',
    duration: '1 visit (45 minutes)',
    recovery: 'None',
    priceRange: 'Complimentary with consultation',
    image: '/src/assets/images/clinic_interior_1796321687979.jpg',
    features: [
      '100% predictable aesthetic outcome',
      'Customized to your facial golden proportions',
      'Interactive collaborative design session',
      'Instant STL export for precision milling'
    ]
  },
  {
    id: 'full-rehab',
    number: '04',
    title: 'Full Mouth Rehabilitation',
    shortDesc: 'Comprehensive reconstruction for worn, damaged, or misaligned dentition, restoring full bite function and radiant youth.',
    fullDesc: 'A holistic restoration of all upper and lower teeth. We address worn enamel, bite collapse, TMJ strain, and missing teeth simultaneously to restore both supreme aesthetics and optimal physiological function.',
    duration: 'Multi-stage tailored schedule',
    recovery: 'Gradual adaptation over 2 weeks',
    priceRange: 'Custom treatment plan ($25k+)',
    image: '/src/assets/images/hero_dental_studio_1796321685431.jpg',
    features: [
      'Bite re-alignment and TMJ relief',
      'Combined veneer, crown, and implant protocol',
      'Dedicated private VIP recovery suite',
      'Concierge post-operative care'
    ]
  },
  {
    id: 'laser-gum',
    number: '05',
    title: 'Laser Periodontics & Gum Sculpting',
    shortDesc: 'Painless, bloodless gum contouring to eliminate a gummy smile and establish perfect gingival symmetry.',
    fullDesc: 'Using advanced dental diode and erbium lasers, we recontour gumlines instantly with minimal discomfort, zero scalpel incisions, and rapid tissue healing.',
    duration: '1 visit (30-60 minutes)',
    recovery: '24-48 hours',
    priceRange: '$800 - $2,500',
    image: '/src/assets/images/service_veneers_1796321684764.jpg',
    features: [
      'Suture-free laser precision',
      'Virtually painless with rapid healing',
      'Perfect proportional tooth-to-gum ratio',
      'Immediate aesthetic reveal'
    ]
  },
  {
    id: 'sedation',
    number: '06',
    title: 'Conscious Sedation & Spa Dentistry',
    shortDesc: 'Experience complete tranquility with our physician-monitored sedation options and luxurious ambient amenities.',
    fullDesc: 'For patients with dental anxiety or undergoing extensive procedures, we offer oral conscious sedation, nitrous oxide, and IV sedation administered by a dedicated board-certified anesthesiologist.',
    duration: 'Duration of procedure',
    recovery: 'Rest of day supervised',
    priceRange: '$500 - $1,500 per session',
    image: '/src/assets/images/clinic_interior_1796321687979.jpg',
    features: [
      'Board-certified anesthesiologist on site',
      'Noise-canceling Bose headphones & Netflix',
      'Warm aromatherapy weighted blankets',
      'Zero memory of procedure for anxious patients'
    ]
  }
];

export const SMILE_TRANSFORMATIONS: SmileTransformation[] = [
  {
    id: 'trans-1',
    title: 'Complete Veneer Transformation',
    patientName: 'Sophia Montgomery, Tech Executive',
    category: 'Veneers',
    beforeImage: '/src/assets/images/service_veneers_1796321684764.jpg',
    afterImage: '/src/assets/images/smile_gallery_1_1796321684414.jpg',
    quote: 'Dr. Vance gave me the confidence to speak on global stages without hesitation. The process was entirely painless and the results look breathtakingly natural.'
  },
  {
    id: 'trans-2',
    title: 'Anterior Implant & Crown Restoration',
    patientName: 'Marcus Sterling, Architect',
    category: 'Implants',
    beforeImage: '/src/assets/images/service_implants_1796321690704.jpg',
    afterImage: '/src/assets/images/hero_dental_studio_1796321685431.jpg',
    quote: 'Lumina Atelier feels more like a private art gallery than a dental office. Dr. Sterling’s implant work is a true masterclass in engineering.'
  },
  {
    id: 'trans-3',
    title: 'Full Mouth Rejuvenation',
    patientName: 'Clara Dupond, Fine Art Curator',
    category: 'Full Mouth',
    beforeImage: '/src/assets/images/clinic_interior_1796321687979.jpg',
    afterImage: '/src/assets/images/smile_gallery_1_1796321684414.jpg',
    quote: 'They turned back the clock on my smile by 15 years. My bite is completely balanced and I receive compliments every single day.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Alexander Wright',
    role: 'Managing Director, Horizon Capital',
    rating: 5,
    comment: 'The level of discretion, bespoke attention, and precision at Aether Studio is unmatched anywhere in the world. Worth every investment.',
    treatment: 'Full Mouth Rehabilitation',
    date: 'November 2026'
  },
  {
    id: 'test-2',
    name: 'Victoria Chen',
    role: 'Fashion Designer & Founder',
    rating: 5,
    comment: 'I used to suffer from severe dental anxiety. The sedation suite and the soothing atmosphere completely cured my phobia. My veneers look like natural gems.',
    treatment: 'Porcelain Veneers',
    date: 'October 2026'
  },
  {
    id: 'test-3',
    name: 'Jonathan Reynolds',
    role: 'Supreme Court Advocate',
    rating: 5,
    comment: 'Dr. Sterling and Dr. Vance are true virtuosos. The digital preview matched the final result down to the micron. Exceptional professional care.',
    treatment: 'Dental Implants',
    date: 'September 2026'
  }
];
