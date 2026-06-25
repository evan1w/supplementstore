import { Product, Review } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'creatine-01',
    name: 'Pure Micronized Creatine',
    tagline: 'ATP Booster & Muscle Hydration',
    price: 34.99,
    originalPrice: 39.99,
    rating: 4.9,
    reviewCount: 1420,
    category: 'performance',
    image: '/products/creatine.png',
    highlights: ['Explosive Strength', 'Instant Mix', 'Zero Fillers', '5g Pure Dose'],
    benefits: [
      'Increases muscle strength and power output',
      'Accelerates muscular recovery between high-intensity sets',
      'Promotes cellular hydration for muscle fullness',
      'Cognitive and memory support benefits'
    ],
    description: 'Our 100% pure micronized creatine monohydrate is refined to 200-mesh particles for instant mixability and maximum bioavailability. Unflavored and free from fillers, it is the absolute gold standard for explosive strength and recovery.',
    servingSize: '1 Scoop (5g)',
    servingsPerContainer: 60,
    dosageValue: '5000mg',
    nutritionFacts: [
      { label: 'Micronized Creatine Monohydrate', value: '5000 mg', dailyValue: '**' }
    ],
    ingredients: [
      '100% Micronized Creatine Monohydrate'
    ],
    howToUse: 'Mix 1 scoop (5g) into 8–12 oz of water, your favorite juice, or protein shake. Consume daily. No loading phase required, though 5g taken 1-2 times daily during the first week can accelerate muscle saturation.',
    accentColor: 'cyan'
  },
  {
    id: 'ashwa-02',
    name: 'KSM-66 Ashwagandha',
    tagline: 'Adaptogen for Cortisol & Stress Control',
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviewCount: 890,
    category: 'wellness',
    image: '/products/ashwagandha.png',
    highlights: ['Stress Control', 'Deep Sleep', 'KSM-66®', 'Calm Focus'],
    benefits: [
      'Reduces cortisol levels and physiological stress',
      'Enhances sleep quality and relaxation',
      'Supports memory, focus, and overall cognitive health',
      'Aids in natural testosterone and endurance support'
    ],
    description: 'Featuring clinical-grade KSM-66® Ashwagandha, the highest concentration full-spectrum root extract available. This potent adaptogen helps your body resist environmental and physiological stress, fostering natural balance, calm, and vital energy.',
    servingSize: '1 Capsule',
    servingsPerContainer: 60,
    dosageValue: '600mg',
    nutritionFacts: [
      { label: 'KSM-66® Ashwagandha Root Extract', value: '600 mg', dailyValue: '**' },
      { label: 'Black Pepper Extract (BioPerine®)', value: '5 mg', dailyValue: '**' }
    ],
    ingredients: [
      'KSM-66® Organic Ashwagandha Extract (5% Withanolides)',
      'BioPerine® Black Pepper Extract',
      'Vegetarian Capsule (Hypromellose)',
      'Organic Rice Flour'
    ],
    howToUse: 'Take 1 capsule 1 to 2 times daily with a glass of water, ideally with meals. For optimized sleep, take one capsule 30 minutes before bed.',
    accentColor: 'violet'
  },
  {
    id: 'protein-03',
    name: 'Elite Whey Isolate',
    tagline: 'Ultra-Pure Grass-Fed Muscle Growth Fuel',
    price: 49.99,
    originalPrice: 54.99,
    rating: 4.9,
    reviewCount: 2315,
    category: 'recovery',
    image: '/products/whey-protein.png',
    highlights: ['25g Protein', 'Grass-Fed', 'Zero Lactose', 'Lean Muscle'],
    benefits: [
      '25g of pure grass-fed whey isolate per serving',
      'Virtually zero lactose, sugar, or gluten',
      'Rich in naturally occurring BCAAs (5.7g) for muscle synthesis',
      'Cold-processed microfiltration for maximum protein integrity'
    ],
    description: 'Crafted from the milk of grass-fed, pasture-raised cows, our Elite Whey Isolate undergoes a triple cold-filtered cross-flow microfiltration process. The result is an ultra-clean, fast-absorbing protein with a velvety smooth chocolate finish and absolute purity.',
    servingSize: '1 Scoop (31g)',
    servingsPerContainer: 30,
    dosageValue: '25g Protein',
    nutritionFacts: [
      { label: 'Calories', value: '110', dailyValue: '' },
      { label: 'Total Fat', value: '0.5 g', dailyValue: '1%' },
      { label: 'Cholesterol', value: '5 mg', dailyValue: '2%' },
      { label: 'Sodium', value: '100 mg', dailyValue: '4%' },
      { label: 'Total Carbohydrate', value: '1 g', dailyValue: '<1%' },
      { label: 'Protein', value: '25 g', dailyValue: '50%' },
      { label: 'Calcium', value: '120 mg', dailyValue: '10%' },
      { label: 'Potassium', value: '160 mg', dailyValue: '4%' }
    ],
    ingredients: [
      'Grass-Fed Whey Protein Isolate',
      'Organic Cocoa Powder',
      'Natural Chocolate Flavor',
      'Sunflower Lecithin (for mixability)',
      'Sea Salt',
      'Organic Stevia Leaf Extract'
    ],
    howToUse: 'Shake or blend 1 scoop into 6–8 oz of cold water, milk, or your favorite dairy-free beverage. Shake for 20 seconds or until fully dissolved. Ideal for post-workout recovery or a protein boost during the day.',
    accentColor: 'blue'
  }
];

export const MOCK_REVIEWS: Record<string, Review[]> = {
  'creatine-01': [
    {
      id: 'r1',
      author: 'Marcus K.',
      rating: 5,
      date: 'June 18, 2026',
      comment: 'Dissolves absolutely instantly. No gritty texture at all compared to other brands. Power output during my heavy squats is noticeably improved after 2 weeks of daily 5g.',
      verified: true,
      helpfulCount: 24
    },
    {
      id: 'r2',
      author: 'Sarah M.',
      rating: 5,
      date: 'June 05, 2026',
      comment: 'Highly micronized as advertised. I put it in my morning coffee and literally cannot taste it. Clean, pure, high quality.',
      verified: true,
      helpfulCount: 12
    },
    {
      id: 'r3',
      author: 'David L.',
      rating: 4,
      date: 'May 20, 2026',
      comment: 'Solid creatine, great price for 60 servings. Takes a tiny bit longer to mix in ice-cold water but blends perfectly in room temp or juice.',
      verified: true,
      helpfulCount: 5
    }
  ],
  'ashwa-02': [
    {
      id: 'r4',
      author: 'Elena R.',
      rating: 5,
      date: 'June 22, 2026',
      comment: 'KSM-66 is a game-changer. My work stress was giving me sleepless nights, but taking one capsule of this after dinner has lowered my bedtime heart rate and dramatically improved my sleep score.',
      verified: true,
      helpfulCount: 38
    },
    {
      id: 'r5',
      author: 'Tyler G.',
      rating: 4,
      date: 'June 10, 2026',
      comment: 'Excellent adaptogen. Noticed a drop in daily tension and an improvement in lifting endurance. I feel much more calm and collected.',
      verified: true,
      helpfulCount: 17
    },
    {
      id: 'r6',
      author: 'Sophia W.',
      rating: 5,
      date: 'May 15, 2026',
      comment: 'Love that this includes BioPerine for absorption. Have tried other brands but this is definitely the highest quality of ashwagandha capsules.',
      verified: true,
      helpfulCount: 21
    }
  ],
  'protein-03': [
    {
      id: 'r7',
      author: 'Christian D.',
      rating: 5,
      date: 'June 23, 2026',
      comment: 'This is the cleanest protein I have ever tasted. No weird stevia aftertaste and absolutely zero bloating. It mixes like a dream in just water. Strongly recommend!',
      verified: true,
      helpfulCount: 45
    },
    {
      id: 'r8',
      author: 'Nadia S.',
      rating: 5,
      date: 'June 14, 2026',
      comment: 'I am highly sensitive to dairy but this whey isolate works flawlessly for me. Truly grass-fed, rich chocolate taste, not overly sweet.',
      verified: true,
      helpfulCount: 29
    },
    {
      id: 'r9',
      author: 'Jonathan T.',
      rating: 4,
      date: 'June 01, 2026',
      comment: 'Great stats (25g protein, only 110 calories). Tastes amazing in oat milk. 4 stars only because I wish they offered a larger 5lb tub size.',
      verified: true,
      helpfulCount: 8
    }
  ]
};
