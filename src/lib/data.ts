export const site = {
  name: "Binco",
  tagline: "Family-owned beverage distribution delivering trusted brands across Ethiopia for over 20 years.",
  address: "Bole Road, Addis Ababa",
  phone: "+251 11 000 0000",
  phoneHref: "tel:+251110000000",
  email: "info@binco.example",
  socials: {
    linkedin: "https://www.linkedin.com/company/binco",
    facebook: "https://www.facebook.com/binco",
    instagram: "https://www.instagram.com/binco",
  },
  copyright: "© 2026 Binco Beverage Distribution. All rights reserved.",
};

export const heroSlides = [
  {
    number: "01",
    title: "Brands You Love",
    description: "Delivering Ethiopia's most trusted beverage brands to every corner of the nation.",
    image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1200&q=80",
    ctaLabel: "Explore our brands",
    ctaHref: "/brands",
  },
  {
    number: "02",
    title: "People Who Care",
    description: "A family-owned team of 850+ professionals committed to reliable service every day.",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
    ctaLabel: "Meet our team",
    ctaHref: "/about/overview#team",
  },
  {
    number: "03",
    title: "Extensive Reach",
    description: "14 depots and a fleet built for Ethiopia — reaching 9,500+ customers nationwide.",
    image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    ctaLabel: "See our network",
    ctaHref: "/about/distributors",
  },
  {
    number: "04",
    title: "Read the Latest",
    description: "News, milestones, and stories from across the Binco family and the communities we serve.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    ctaLabel: "Visit the newsroom",
    ctaHref: "/news",
  },
];

export const stats = [
  { value: "20+", label: "Years of experience" },
  { value: "9,500+", label: "Happy customers" },
  { value: "850+", label: "Dedicated employees" },
  { value: "14", label: "Regional depots" },
];

// Brand products (images from Beer brands folder). Plain text names, no official logos.
export const brands = [
  {
    name: "Heineken",
    category: "Premium Lager",
    image: "/images/brands/heineken.webp",
    description: "A crisp, world-renowned premium lager served ice-cold.",
    price: 120,
    unit: "bottle",
  },
  {
    name: "Walia",
    category: "Lager",
    image: "/images/brands/walia.webp",
    description: "A smooth Ethiopian lager with a refreshing, easy-drinking taste.",
    price: 85,
    unit: "bottle",
  },
  {
    name: "Harar",
    category: "Lager",
    image: "/images/brands/harar.webp",
    description: "A classic Ethiopian beer with rich heritage and bold character.",
    price: 85,
    unit: "bottle",
  },
  {
    name: "Bedele",
    category: "Lager",
    image: "/images/brands/bedele.webp",
    description: "A beloved Ethiopian lager with a smooth, distinctive taste.",
    price: 85,
    unit: "bottle",
  },
  {
    name: "Desperados",
    category: "Flavoured Beer",
    image: "/images/brands/desperados.jpg",
    description: "A bold tequila-flavoured beer with a lively, distinctive kick.",
    price: 140,
    unit: "bottle",
  },
];

export const locations = [
  { name: "Addis Ababa", label: "Central HQ", isHq: true, x: 255, y: 245 },
  { name: "Adama", label: "Oromia Hub", isHq: false, x: 295, y: 270 },
  { name: "Hawassa", label: "New Depot", isHq: false, x: 262, y: 338 },
  { name: "Bahir Dar", label: "Amhara Hub", isHq: false, x: 185, y: 155 },
  { name: "Mekelle", label: "Northern Hub", isHq: false, x: 282, y: 88 },
  { name: "Dire Dawa", label: "Eastern Hub", isHq: false, x: 412, y: 225 },
];

export const newsPosts = [
  {
    slug: "new-depot-opens-in-hawassa",
    title: "New depot opens in Hawassa",
    excerpt: "Expanding cold-chain capacity and faster daily route coverage for businesses across the Sidama region.",
    content: [
      "Binco is proud to announce the opening of our newest regional depot in Hawassa, strengthening our presence in the Sidama region.",
      "The new facility expands our cold-chain capacity and enables faster daily route coverage for retailers, hotels, and restaurants across southern Ethiopia. With modern storage, a dedicated fleet, and a local team trained to Binco's service standards, the Hawassa depot brings us closer to the customers we serve.",
      "This investment reflects our commitment to reliable distribution nationwide — ensuring every bottle arrives cold, on time, and in perfect condition.",
    ],
    category: "Operations",
    date: "Mar 10, 2026",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "binco-cares-clean-water-drive",
    title: "Binco Cares clean water drive",
    excerpt: "Partnering with local municipalities to fund solar-powered community water stations along our southern routes.",
    content: [
      "Through Binco Cares, we believe our responsibility extends beyond every delivery route.",
      "This year we partnered with local municipalities in the Sidama and Oromia regions to fund solar-powered community water stations. These stations provide clean, reliable water access to communities along our southern distribution routes.",
      "The initiative is part of our long-term commitment to investing in the communities that welcome us every day — because when communities thrive, we all thrive.",
    ],
    category: "Binco Cares",
    date: "Feb 22, 2026",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    slug: "binco-adds-200-delivery-jobs",
    title: "Binco adds 200 delivery jobs",
    excerpt: "Growing our driver and warehouse teams across Addis Ababa, Adama, and Dire Dawa to serve new accounts.",
    content: [
      "As demand grows, so does our team. Binco is hiring 200 new delivery drivers and warehouse specialists across Addis Ababa, Adama, and Dire Dawa.",
      "These roles are part of our expansion to serve new retail and hospitality accounts while maintaining the on-time, cold-chain service our customers rely on.",
      "At Binco, we invest in our people with training, fair pay, and a culture built on care. Visit our Careers page to apply.",
    ],
    category: "Careers",
    date: "Jan 15, 2026",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  },
];

export const vacancies = [
  {
    slug: "delivery-driver-addis-ababa",
    title: "Delivery Driver",
    department: "Logistics",
    location: "Addis Ababa",
    type: "Full-time",
    summary: "Join our fleet team delivering beverages safely and on time across Addis Ababa.",
    description: "We are looking for reliable Delivery Drivers to join our Addis Ababa fleet. You will be responsible for daily route deliveries, vehicle checks, and providing friendly service to our retail and hospitality customers.",
    requirements: [
      "Valid driver's license (Grade 3 or above)",
      "2+ years driving experience",
      "Knowledge of Addis Ababa routes",
      "Good communication skills",
      "Punctual and dependable",
    ],
  },
  {
    slug: "warehouse-supervisor-adama",
    title: "Warehouse Supervisor",
    department: "Operations",
    location: "Adama",
    type: "Full-time",
    summary: "Lead warehouse operations at our Adama depot, ensuring cold-chain quality and stock accuracy.",
    description: "Binco is hiring a Warehouse Supervisor for our Adama depot. You will oversee receiving, storage, picking, and dispatch while maintaining cold-chain standards and leading a team of warehouse staff.",
    requirements: [
      "Diploma or degree in Logistics/Supply Chain or related field",
      "3+ years warehouse experience",
      "Experience managing teams",
      "Strong organization and record-keeping skills",
      "Familiarity with cold-chain handling is a plus",
    ],
  },
  {
    slug: "sales-representative-dire-dawa",
    title: "Sales Representative",
    department: "Sales",
    location: "Dire Dawa",
    type: "Full-time",
    summary: "Grow Binco's customer base in Dire Dawa by building strong relationships with retailers and outlets.",
    description: "We are seeking an energetic Sales Representative to manage and grow accounts in Dire Dawa. You will visit customers, take orders, resolve issues, and represent Binco's brands with professionalism.",
    requirements: [
      "Degree in Marketing, Business, or related field",
      "1-3 years sales experience (FMCG preferred)",
      "Strong negotiation and relationship skills",
      "Willingness to travel within the region",
      "Fluent in Amharic; additional local languages a plus",
    ],
  },
];

export const team = [
  {
    name: "Abebe Tadesse",
    role: "Chief Executive Officer",
    bio: "Guiding Binco's family-owned vision and national brewery partnerships for over 20 years.",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Tigist Mekonnen",
    role: "Chief Operating Officer",
    bio: "Overseeing 14 regional depots, cold-chain quality, and 9,500+ customer accounts nationwide.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Dawit Girma",
    role: "Head of Fleet & Logistics",
    bio: "Leading daily route operations and our 850+ drivers and warehouse specialists across Ethiopia.",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
  },
];

export const homeAbout = {
  eyebrow: "The Route to Refreshment",
  title: "We are Binco",
  body: "Family-owned and proudly Ethiopian, Binco connects world-class beverage brands with the communities that love them. For over two decades we've built a distribution network rooted in reliability, care, and local expertise.",
  ctaLabel: "Learn more about us",
  ctaHref: "/about/overview",
};

export const homeCares = {
  eyebrow: "Beyond the route",
  title: "Binco Cares",
  body: "Our responsibility extends beyond every delivery route. Through Binco Cares, we invest in clean water access, solar-powered cold storage, and community resilience across Ethiopia.",
  ctaLabel: "See our impact",
  ctaHref: "/about/binco-cares",
  image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
};

// Inner page "stacked cards" sections
export type PageCard = { title: string; subtitle?: string; body: string; image?: string; linkLabel?: string; linkHref?: string };
export type PageSection = { eyebrow: string; title: string; body: string; image: string; cards: PageCard[] };

export const aboutOverview: PageSection = {
  eyebrow: "Overview",
  title: "Who we are",
  body: "Binco is a family-owned beverage distributor built on trust, care, and a deep commitment to the communities we serve across Ethiopia.",
  image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  cards: [
    { title: "Our Story", subtitle: "Family-owned since day one", body: "What began as a small family operation has grown into one of Ethiopia's most trusted beverage distribution networks — without ever losing the personal care that started it all.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" },
    { title: "Our Mission", subtitle: "Delivering refreshment, reliably", body: "We connect leading beverage brands with retailers and communities through a cold-chain network built for consistency, speed, and quality.", image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80" },
    { title: "Our Values", subtitle: "Care in every delivery", body: "We believe in doing right by our people, our partners, and our communities. Reliability, respect, and responsibility guide every route we run.", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" },
    { title: "Our People", subtitle: "850+ strong", body: "From drivers and warehouse teams to sales and support, our people are the heart of Binco — showing up every day with pride and care.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80" },
    { title: "Our Promise", subtitle: "Quality you can trust", body: "Every bottle we deliver carries our name. We protect quality with cold-chain handling, on-time routes, and service you can count on.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" },
  ],
};

export const whatWeDo: PageSection = {
  eyebrow: "Our Services",
  title: "What we do",
  body: "From warehouse to shelf, we handle every step of beverage distribution with care and precision.",
  image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=1200&q=80",
  cards: [
    { title: "Cold-Chain Distribution", subtitle: "Freshness guaranteed", body: "Our temperature-controlled fleet and storage keep every product cold from depot to door, protecting quality across Ethiopia's diverse climates.", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80" },
    { title: "Warehousing & Inventory", subtitle: "Organized for speed", body: "Regional depots positioned near key markets let us stock smarter, pick faster, and deliver on time — every day.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" },
    { title: "Retail & On-Premise Delivery", subtitle: "Right where you need us", body: "We serve 9,500+ customers — from neighborhood shops to hotels and restaurants — with dependable routes and friendly service.", image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?auto=format&fit=crop&w=800&q=80" },
    { title: "Partner Support", subtitle: "Growing together", body: "We work hand-in-hand with brand partners on visibility, merchandising, and market reach to grow share sustainably.", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" },
    { title: "Market Coverage", subtitle: "Nationwide reach", body: "With 14 depots and a growing fleet, we reach urban centers and emerging markets across Ethiopia with consistency.", image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80" },
  ],
};

export const distributorsPage: PageSection = {
  eyebrow: "Distributors & Reach",
  title: "Our network",
  body: "A national footprint built on local knowledge. Our depots bring trusted brands closer to customers across Ethiopia.",
  image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
  cards: [
    { title: "Regional Depots", subtitle: "14 depots nationwide", body: "Strategically located depots keep our products close to market, reducing lead times and protecting cold-chain integrity.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" },
    { title: "Fleet & Routes", subtitle: "Built for Ethiopia", body: "Our growing fleet runs daily routes across cities and regions, reaching urban centers and emerging markets alike.", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80" },
    { title: "Cold-Chain Fleet", subtitle: "Quality in motion", body: "Temperature-controlled transport protects every product, so customers receive beverages in perfect condition.", image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80" },
    { title: "Partner With Us", subtitle: "Become a distributor", body: "We're always looking for committed partners. If you want to distribute leading beverage brands in your area, get in touch.", linkLabel: "Contact us", linkHref: "/contact", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" },
  ],
};

export const bincoCaresPage: PageSection = {
  eyebrow: "Community Impact",
  title: "Binco Cares",
  body: "Our responsibility extends beyond every delivery route. We invest in the communities that welcome us every day.",
  image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80",
  cards: [
    { title: "Clean Water Access", subtitle: "Solar-powered stations", body: "We fund and build solar-powered community water stations along our routes, bringing clean water closer to families.", image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80" },
    { title: "Cold Storage for Communities", subtitle: "Reducing waste", body: "We support community cold-storage initiatives that help local businesses preserve goods and reduce spoilage.", image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80" },
    { title: "Local Jobs & Training", subtitle: "Opportunity on every route", body: "We invest in people — creating jobs, providing training, and building careers for Ethiopians across our network.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80" },
    { title: "Community Partnerships", subtitle: "Stronger together", body: "We work with local leaders and municipalities to support initiatives that make a lasting difference in the communities we serve.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" },
  ],
};

export const careersPage: PageSection = {
  eyebrow: "Careers",
  title: "Build your career at Binco",
  body: "Join a family-owned team that values care, reliability, and growth. We're always looking for people who want to make a difference.",
  image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  cards: [
    { title: "Grow With Us", subtitle: "Learning & development", body: "We invest in training and clear growth paths so every team member can build a lasting career.", image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=800&q=80" },
    { title: "A Team That Cares", subtitle: "Family-owned culture", body: "At Binco, you're not a number. We support each other and celebrate wins together.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" },
    { title: "Make an Impact", subtitle: "Work that matters", body: "Every delivery you help make supports businesses and communities across Ethiopia.", image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80" },
    { title: "Stability & Opportunity", subtitle: "Build your future", body: "With a growing national network, Binco offers stable work and real opportunities to advance across roles and regions.", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" },
  ],
};

export const contactPage: PageSection = {
  eyebrow: "Contact Us",
  title: "Get in touch",
  body: "Have a question, want to partner with us, or need support? Our team is ready to help.",
  image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
  cards: [
    { title: "Visit Us", subtitle: "Head Office", body: "Bole Road, Addis Ababa, Ethiopia. Come by and say hello.", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" },
    { title: "Call or Email", subtitle: "We're here to help", body: "Phone: +251 11 000 0000\nEmail: info@binco.example", image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80" },
    { title: "Partner With Binco", subtitle: "Distribution & supply", body: "Interested in carrying our brands or partnering on distribution? Send us a message and we'll get back to you.", image: "https://images.unsplash.com/photo-1608270586620-248524c67de9?auto=format&fit=crop&w=800&q=80" },
    { title: "Fast Response", subtitle: "We follow up", body: "Send us a message and our team will get back to you quickly with the information or support you need.", image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" },
  ],
};
