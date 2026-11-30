export interface ProjectCaseStudy {
  id: string;
  title: string;
  location: string;
  specBadge: string;
  metricIcon: 'tune' | 'graphic_eq' | 'volume_off';
  metricText: string;
  imageUrl: string;
  imageAlt: string;
  recommendedBudget: string;
  roomDimensions: string;
  materials: string[];
  acousticSummary: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BudgetTier {
  value: string;
  label: string;
}

export const ENGINEER_PHONE_RAW = '919876543210';
export const ENGINEER_PHONE_DISPLAY = '+91 98765 43210';

export const ARCHITECT_PROFILE_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAx8sRKT75oCEarZrN8FlcNvjPlDmNb4pXwFWQP9qtnLvBVl4daPErG6Y6T491Mdys0esGk4ftttCdZMGuGIcHVatjvJq2szP-12L5_o_wTlxBH1r8WqUDzW6wJSrRRiWiwIVm5tj5HASq37px4V7DC35APCIs5P8qvE-pyCWW6kD-nnqTj0slOapHwZQLw25zczJ4A90O1znGxHGDozKqN4MGl-Nw7Y208a5yW5Bv1PCoI2OhFMKVX3A';

export const BUDGET_TIERS: BudgetTier[] = [
  {
    value: '₹1 Lakh – ₹2 Lakhs',
    label: '₹1 Lakh – ₹2 Lakhs (Acoustic Studio / Small Room)',
  },
  {
    value: '₹2 Lakhs – ₹3 Lakhs',
    label: '₹2 Lakhs – ₹3 Lakhs (Dedicated Cinema / Living Lounge)',
  },
  {
    value: '₹3 Lakhs – ₹4 Lakhs',
    label: '₹3 Lakhs – ₹4 Lakhs (Premium Multi-Room Acoustics)',
  },
  {
    value: '₹4 Lakhs & Above',
    label: '₹4 Lakhs & Above (Commercial / Bespoke Luxury Penthouse)',
  },
];

export const QUICK_CITIES = ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Hyderabad'];

export const PORTFOLIO_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'skyline-cinema-loft',
    title: 'Skyline Cinema Loft',
    location: 'Worli, South Mumbai',
    specBadge: 'Dolby Atmos 9.4.4',
    metricIcon: 'tune',
    metricText: 'RT60: 0.28s Target Achieved',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBmy9TLCDI3hZRCp21D22UkAej2C4lX777IEasUzQcibjqLBD_bQeuEGsy5EPW_4HWaSdN4GYVelDACOqsR6fu91aPIcRRsK1zZdkqKxKBDH2vB1ZPghIA2riQOL2Qp0JQfPk7GxTOT_Vf2cczPSRdcS1_SCB8Bs9kIwfB8sbIdzbGPugBnVtOZsPiqj-Z0KYIJH-nxOPmJhsmmyZtlxWon8GYvQnm_nBChuOfvRpE',
    imageAlt:
      'Private luxury home cinema in Worli penthouse featuring matte charcoal slatted timber acoustic panels, warm architectural downlighting, and tiered seating.',
    recommendedBudget: '₹4 Lakhs & Above',
    roomDimensions: '28 ft × 19 ft × 11.5 ft',
    materials: [
      'Charcoal Fluted Smoked Oak Slat Arrays',
      '100mm High-Density Mineral Wool Bass Traps',
      'Acoustically Transparent Micro-Suede Stretching',
    ],
    acousticSummary:
      'Floating room-within-a-room isolation decoupled from the penthouse slab, achieving reference-grade 0.28s decay across the vocal and cinema spectrum.',
  },
  {
    id: 'minimalist-sound-loft',
    title: 'Minimalist Sound Loft',
    location: 'Indiranagar, Bengaluru',
    specBadge: 'Studio Reference',
    metricIcon: 'graphic_eq',
    metricText: 'Full Band Bass Control',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDl-bZDdRncPZ94bIPBRrfFmgIdU6vhuUoQ0c-tPhwALChsmjdVvWU9XlF1i-vsiXxaryu82aTVpRjxwfsrZRZX_U51qQV2prewpUtKGoZdpaEaXWx3dj_QyOYsYq3S5aqCpTnDwLrSY8lVBXzC9-_y6VPOrLF1W2vilMxfzNj6NaJ-vW84QjOSIM6084roo2-ILpOUU0QWz-PgDDTM5dIFnOaPxynIYalAdPucPAc',
    imageAlt:
      'Architectural minimalist mastering studio in Indiranagar Bengaluru with geometric oak wooden sound diffusers and deep charcoal acoustic fabric absorbers.',
    recommendedBudget: '₹2 Lakhs – ₹3 Lakhs',
    roomDimensions: '18 ft × 14 ft × 10 ft',
    materials: [
      'CNC-Milled Natural White Oak QRD Diffusers',
      'Tuned Diaphragmatic Membrane Bass Absorbers',
      'NRC 0.95 Matte Charcoal Wool Cloud Baffles',
    ],
    acousticSummary:
      'Calibrated critical-listening environment eliminating low-end standing waves below 120 Hz while preserving natural mid-high spatial liveliness.',
  },
  {
    id: 'executive-soundroom',
    title: 'Executive Soundroom',
    location: 'Cybercity, Gurugram',
    specBadge: 'STC 55 Isolation',
    metricIcon: 'volume_off',
    metricText: 'Voice Intelligibility +42%',
    imageUrl:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAtchCrJ_2rfInC2zqOHKDfvkLWZCw06HpV9GCjZSBjN6GqwTI36kmaCEG1JdjPuB4mHwZNbNZuT4ZgSJeIkEVQzz6d8BcCqJT_453oL0HMw9gFe56s5kEcX3e_AzFS3R1JgY4Cj65CMGXhjnKFjBgVrY05SHNI2iWGNsx4Je5lkhMpQk4lx11SBOepRuRVpVjZX6FFcBK1IYG385ld6ah2ipZzNPg4zORM56vY_rA',
    imageAlt:
      'Corporate executive boardroom with sound isolation ceiling baffles and micro-perforated acoustic timber wall paneling in Cybercity Gurugram.',
    recommendedBudget: '₹3 Lakhs – ₹4 Lakhs',
    roomDimensions: '32 ft × 20 ft × 10.5 ft',
    materials: [
      'Micro-Perforated Walnut Architectural Veneer',
      'Acoustic Laminated Double-Glazed Partitioning',
      'Concealed Linear Ceiling Absorption Baffles',
    ],
    acousticSummary:
      'Designed for confidential boardroom telemetry and zero-echo conferencing, suppressing HVAC and corridor noise floor down to NC-25.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'whatsapp-consultation',
    question: 'How does the WhatsApp consultation work?',
    answer:
      'Submitting the form instantly generates a structured room parameter manifest. It launches WhatsApp with our Senior Acoustic Architect, where you can share room blueprints, photos, or voice notes for a prompt 3D acoustic feasibility assessment.',
  },
  {
    id: 'interior-architect-collab',
    question: 'Can you collaborate with my interior architect?',
    answer:
      'Absolutely. Over 80% of our luxury residential projects are executed hand-in-hand with leading interior design firms. We provide exact CAD cutouts, veneer swatches, and flush architectural lighting details to fit your design language.',
  },
  {
    id: 'execution-timeline',
    question: 'What is your typical project execution timeline?',
    answer:
      'Standard modular acoustic wall panel systems are fabricated and delivered within 10–14 days. Full turnkey home cinema buildouts and sound isolation treatments typically span 3–4 weeks from 3D layout sign-off.',
  },
];
