export const BRAND_INFO = {
  name: 'Aus Pure Foods',
  legalName: 'Allied Group Pty Ltd',
  parentCompany: 'Kissan Agro Foods Pvt Ltd (India)',
  tagline: 'Happiness in Every Meal · Stay Healthy',
  address: '2/9 Jersey Road, Bayswater VIC 3153, Australia',
  phonePrimary: '+61 485 514 000',
  phoneSecondary: '+61 436 669 205',
  whatsappNumber: '61485514000',
  email: 'admin@auspurefoods.com.au',
  capacity: '450+ Tons / Month',
  experience: '25+ Years Heritage',
  regions: ['Melbourne', 'Sydney'] as const,
  socials: {
    facebook: 'https://www.facebook.com/p/Aus-Pure-Foods-61567817263053/',
    instagram: 'https://www.instagram.com/auspurefoods/',
    youtube: 'https://www.youtube.com/auspurefoods/',
    maps: 'https://maps.app.goo.gl/w6Rep8ShDNnqgfWXA',
  },
};

export const FOUNDERS = [
  {
    name: 'Janak Raj',
    role: 'Co-Founder & Financial Strategist',
    credentials: 'Chartered Accountant · 25+ Years Industry Experience',
    bio: 'Brings over two decades of agro-processing leadership through our parent company Kissan Agro Foods Pvt Ltd in India, guiding quality governance and global supply chains.',
  },
  {
    name: 'Romil Garg',
    role: 'Co-Founder & Operations Director',
    credentials: 'Project Manager · Mechanical & Electrical Engineering',
    bio: 'Leads our automated Bayswater, Melbourne milling facility—combining precision engineering with traditional stone-chakki craft to produce 450 tons of pure flour every month.',
  },
];

export const MILLING_STEPS = [
  {
    step: '01',
    title: 'Australian Grain Sourcing',
    desc: 'We partner with trusted Australian farms to select plump, high-protein wheat, chana dal, and ancient millets.',
  },
  {
    step: '02',
    title: 'Multi-Stage Cleaning',
    desc: 'Every batch undergoes automated de-stoning, magnetic separation, and gravity grading to ensure 100% purity.',
  },
  {
    step: '03',
    title: 'Traditional Stone Grinding',
    desc: 'Slow, cool stone-milling preserves natural bran, wheat germ, and essential nutrients—never scorching the flour.',
  },
  {
    step: '04',
    title: 'Zero-Touch Hygienic Packing',
    desc: 'Our fully automated plant packs every bag with zero human touch, sealing in aroma and freshness for months.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Ritika Sharma',
    location: 'Melbourne, VIC',
    quote:
      "I've been using Aus Pure Chakki Atta for a few months now, and the quality is unmatched! The freshness, aroma, and texture remind me of homemade flour back in India. It cooks evenly and gives my rotis a soft, authentic taste every time.",
  },
  {
    name: 'Harpreet Singh',
    location: 'Tarneit, VIC',
    quote:
      'Rotis stay soft even the next morning. Knowing it is milled right here in Bayswater from 100% Australian wheat with zero maida gives our whole family peace of mind.',
  },
  {
    name: 'Meera Deshmukh',
    location: 'Parramatta, NSW',
    quote:
      'Their Coarse Besan for Besan Laddoo and Bhakri Atta are game-changers. Truly authentic danedar texture that you rarely find outside India.',
  },
];

export interface Recipe {
  id: string;
  title: string;
  date: string;
  prepTime: string;
  productUsed: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: Recipe[] = [
  {
    id: 'besan-kadhi',
    title: 'Besan Kadhi (Kadhi Pakora) – Tangy, Creamy & Comforting',
    date: '10 Dec 2025',
    prepTime: '35 mins',
    productUsed: 'Pure Chana Dal Besan 1kg',
    summary:
      'A classic North Indian comfort dish featuring soft, golden besan pakoras simmered in a velvety, spiced yogurt-besan gravy.',
    ingredients: [
      '1 cup Aus Pure Besan (for pakoras & slurry)',
      '1.5 cups sour yogurt (dahi), whisked smooth',
      '1 tsp Aus Pure Turmeric Powder & 1 tsp Jeera',
      'Curry leaves, mustard seeds, dry red chillies & hing',
    ],
    steps: [
      'Whisk 3 tbsp Besan with whisked yogurt, turmeric, salt, and 3 cups water until lump-free.',
      'Simmer gently for 20 minutes, stirring frequently until creamy and fragrant.',
      'Fry crisp onion-besan pakoras and drop them into the simmering kadhi.',
      'Finish with a sizzling ghee tadka of cumin, mustard seeds, curry leaves, and red chilli.',
    ],
  },
  {
    id: 'aate-ka-halwa',
    title: 'Aate ka Halwa (Kada Prasad) – Traditional Indian Sweet',
    date: '03 Oct 2025',
    prepTime: '20 mins',
    productUsed: 'Fine Chakki Atta',
    summary:
      'Rich, nutty, and deeply aromatic whole-wheat halwa slow-roasted in pure ghee—made effortlessly with stone-milled Chakki Atta.',
    ingredients: [
      '1 cup Aus Pure Fine Chakki Atta',
      '1 cup pure desi ghee',
      '1 cup raw sugar & 2.5 cups warm water',
      'Pinch of green cardamom powder',
    ],
    steps: [
      'Heat ghee in a heavy kadhai and roast the Chakki Atta on medium-low flame until deep golden and nutty.',
      'Carefully pour in warm sugar-water syrup while stirring continuously to prevent lumps.',
      'Cook until the halwa pulls away from the pan and releases glossy ghee.',
    ],
  },
  {
    id: 'besan-ke-laddu',
    title: 'Danedar Besan ke Laddu – Melt-in-Mouth Festive Sweet',
    date: '29 Sep 2025',
    prepTime: '30 mins',
    productUsed: 'Besan Laddoo (Coarse Besan) 1kg',
    summary:
      'Authentic grainy besan laddoos crafted with our specially milled coarse danedar besan for unbeatable texture and aroma.',
    ingredients: [
      '2 cups Aus Pure Coarse Besan (Laddoo Grade)',
      '3/4 cup pure ghee',
      '1 cup powdered boora / tagar sugar',
      'Roasted almonds, pistachios & cardamom',
    ],
    steps: [
      'Slow-roast coarse besan in ghee over low heat for 15–18 minutes until aromatic and golden-brown.',
      'Cool slightly until warm to the touch, then fold in sugar, cardamom, and chopped nuts.',
      'Roll into smooth, firm laddoos and store in an airtight jar.',
    ],
  },
  {
    id: 'lachha-paratha',
    title: 'Crispy Lachha Paratha – Flaky Whole-Wheat Layers',
    date: '28 Aug 2025',
    prepTime: '25 mins',
    productUsed: 'Chakki Atta 10kg',
    summary:
      'Restaurant-style multi-layered flaky whole-wheat parathas using 100% pure Chakki Atta—no maida required.',
    ingredients: [
      '2 cups Aus Pure Chakki Atta',
      '2 tbsp ghee or oil + extra for brushing',
      'Warm water & salt to taste',
    ],
    steps: [
      'Knead a soft, pliable dough with warm water and rest for 20 minutes.',
      'Roll thin, brush generously with ghee, dust with dry atta, and pleat like a paper fan.',
      'Coil into a spiral, roll gently, and cook on a hot tawa until crisp and golden.',
    ],
  },
  {
    id: 'pooran-poli',
    title: 'Pooran Poli – Traditional Maharashtrian Sweet Flatbread',
    date: '13 Oct 2025',
    prepTime: '45 mins',
    productUsed: 'Fine Chakki Atta',
    summary:
      'Delicate whole-wheat flatbreads stuffed with warm cardamom-scented chana dal and jaggery filling.',
    ingredients: [
      '1.5 cups Aus Pure Fine Chakki Atta',
      '1 cup chana dal, cooked & mashed with 1 cup jaggery',
      'Nutmeg, cardamom & ghee',
    ],
    steps: [
      'Prepare a soft, elastic dough with Fine Chakki Atta, a pinch of turmeric, and oil.',
      'Cook mashed chana dal with jaggery until thick and aromatic.',
      'Stuff dough balls with pooran, roll gently, and roast with ghee until golden.',
    ],
  },
  {
    id: 'besan-bhurji',
    title: 'Besan Bhurji – Quick, Protein-Rich Savoury Scramble',
    date: '13 Oct 2025',
    prepTime: '15 mins',
    productUsed: 'Pure Chana Dal Besan 1kg',
    summary:
      'A 15-minute plant-protein breakfast scramble made with pure chana dal besan, onions, tomatoes, and fresh coriander.',
    ingredients: [
      '1 cup Aus Pure Besan',
      '1 onion, 1 tomato, green chillies',
      '1/2 tsp Aus Pure Turmeric & Jeera',
    ],
    steps: [
      'Sauté cumin, onions, and tomatoes with turmeric and spices.',
      'Sprinkle in dry Besan and roast for 3 minutes, then splash 1/3 cup water and scramble until fluffy.',
    ],
  },
];

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'ancient-indian-grains',
    title: 'Rediscovering Ancient Indian Grains in Modern Australian Kitchens',
    date: '07 Dec 2026',
    readTime: '4 min read',
    category: 'Nutrition & Heritage',
    excerpt:
      'From Bajra and Jowar to calcium-rich Ragi, traditional millets are making a powerful comeback in Melbourne and Sydney homes.',
    content: [
      'For generations, Indian households balanced wheat with seasonal millets like Bajra (pearl millet), Jowar (sorghum), Ragi (finger millet), and Jau (barley). Today, modern nutrition science confirms what our grandparents knew instinctively: rotating grains delivers broader micronutrients, steady energy, and natural gut-friendly fibre.',
      'At Aus Pure Foods, we stone-mill these ancient grains right here in Bayswater, Victoria, ensuring Australian families can enjoy fresh, unbleached millet flours without stale import shelf-life.',
    ],
  },
  {
    id: 'stone-milled-flours',
    title: 'Why Stone-Milled Chakki Atta Makes Softer Rotis',
    date: '27 Nov 2026',
    readTime: '5 min read',
    category: 'Milling Craft',
    excerpt:
      'High-speed steel roller mills strip away wheat germ and overheat the flour. Discover why slow stone-grinding changes everything.',
    content: [
      'Traditional chakki stone grinding operates at low temperatures, keeping the wheat kernel’s natural oils, bran, and germ intact. This preserves both the sweet wheat aroma and the starch structure that absorbs water evenly.',
      'The result? Dough that kneads effortlessly and rotis that puff on the tawa and stay soft in your lunchbox hours later—with 0% maida and zero chemical improvers.',
    ],
  },
  {
    id: 'store-atta-besan',
    title: 'How to Store Atta & Besan the Right Way in Australian Climates',
    date: '01 Dec 2026',
    readTime: '3 min read',
    category: 'Kitchen Tips',
    excerpt:
      'Keep your stone-milled flours fresh, aromatic, and pest-free from humid Sydney summers to Melbourne winters.',
    content: [
      'Because pure stone-milled flour contains natural wheat germ oils and zero artificial preservatives, proper storage keeps it tasting mill-fresh.',
      'Always transfer opened bags into airtight food-grade steel or glass containers, store away from stove steam, and keep bay leaves or whole cloves in the tin for natural freshness.',
    ],
  },
  {
    id: 'quality-besan-guide',
    title: '5 Delicious Snacks You Can Prepare with 100% Chana Dal Besan',
    date: '04 Dec 2026',
    readTime: '4 min read',
    category: 'Recipes & Ideas',
    excerpt:
      'From crispy street-style pakoras and protein-packed chillas to festive besan laddoos, pure chana dal besan is a pantry powerhouse.',
    content: [
      'Not all besan is equal—many commercial brands blend cheaper split peas. Pure 100% chana dal besan has a vibrant pale-gold hue, nutty aroma, and crisp frying behaviour.',
      'Try using our Fine Besan for lacy pakoras, dhokla, and kadhi, and switch to our Coarse Laddoo Besan when roasting sweets for Diwali or family celebrations.',
    ],
  },
];

export const FAQS = [
  {
    q: 'What makes Aus Pure Chakki Atta different from regular supermarket flour?',
    a: 'Our Chakki Atta is freshly stone-milled in Bayswater, Melbourne from 100% Australian-grown wheat. Slow stone grinding preserves the natural bran, germ, and dietary fibre—with 0% maida and zero preservatives—so your rotis stay softer for longer.',
  },
  {
    q: 'Is your Besan (Gram Flour) made from 100% pure chana dal?',
    a: 'Yes! Both our Fine Besan and Coarse Laddoo Besan are milled exclusively from 100% pure chana dal with no mixed pulse fillers.',
  },
  {
    q: 'Are your products certified organic?',
    a: 'Our products are not certified organic, but they are 100% Australian grown and milled in a fully automated, zero-human-touch facility with strict quality inspections and zero synthetic chemicals.',
  },
  {
    q: 'Which regions do you deliver to?',
    a: 'We deliver fresh across Melbourne (VIC) and Sydney (NSW) suburbs, and also supply wholesale and export orders worldwide from our Bayswater facility.',
  },
  {
    q: 'Do you offer bulk or wholesale pricing for supermarkets and restaurants?',
    a: 'Absolutely! With a capacity of 450+ tons per month, we supply grocers, restaurants, and distributors across Australia. Use our Get a Quote form or WhatsApp us on +61 485 514 000.',
  },
];

export const MELBOURNE_SUBURBS = [
  'Bayswater (3153)', 'Boronia (3155)', 'Wantirna (3152)', 'Wantirna South (3152)',
  'Glen Waverley (3150)', 'Mount Waverley (3149)', 'Clayton (3168)', 'Dandenong (3175)',
  'Berwick (3806)', 'Cranbourne (3977)', 'Clyde North (3978)', 'Pakenham (3810)',
  'Tarneit (3029)', 'Truganina (3029)', 'Werribee (3030)', 'Point Cook (3030)',
  'Caroline Springs (3023)', 'Craigieburn (3064)', 'Epping / Wollert (3750)',
  'Melton (3337)', 'Footscray (3011)', 'Sunshine (3020)', 'Doncaster (3108)',
  'Ringwood (3134)', 'Vermont South (3133)', 'Burwood East (3151)', 'Rowville (3178)',
];

export const SYDNEY_SUBURBS = [
  'Blacktown (2148)', 'Harris Park (2150)', 'Parramatta (2150)', 'Granville (2142)',
  'Merrylands (2160)', 'Pendle Hill (2145)', 'Wentworthville (2145)', 'Toongabbie (2146)',
  'Seven Hills (2147)', 'Prospect (2148)',
];
