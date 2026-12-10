
const perfectX = {
  id: 'perfectx',
  name: 'PerfectX Joint and Bone Therapy Cream',
  shortName: 'PerfectX Cream',
  brand: 'PerfectX',

  category: 'Joint and Bone Therapy Cream',

  description:
    'Discover PerfectX Joint and Bone Therapy Cream. Explore product information and ordering details.',

  // Main product image
  image: '/images/perfectx/perfectx-cream.jpeg',

  // Additional hero image
  heroImage: '/images/perfectx/perfectx-hero-extra.jpeg',

  startingPrice: 16500,

  packages: [
  {
    id: 'single',
    name: '1 Pack',
    price: 16500,
    quantity: 1,
    label: 'Single Package',
  },
  {
    id: 'double',
    name: '2 Packs',
    price: 26000,
    quantity: 2,
    label: 'Most Popular',
  },
  {
    id: 'triple',
    name: '3 Packs',
    price: 38000,
    quantity: 3,
    label: 'Best Value',
  },
  {
    id: 'family',
    name: '4 Packs',
    price: 49000,
    quantity: 4,
    label: 'Family Package',
  },
],

  features: [
    'Cream formulation',
    'Convenient topical application',
    'Easy-to-use packaging',
    'Simple ordering process',
  ],

  howToUse: [
    'Read the instructions on the original product packaging.',
    'Apply only as directed by the manufacturer.',
    'Avoid contact with the eyes and follow any warnings on the label.',
    'Discontinue use if irritation occurs.',
  ],

  faqs: [
    {
      question: 'What is PerfectX?',
      answer:
        'PerfectX is a topical cream marketed for joint and bone therapy. Check its packaging for ingredients and manufacturer information.',
    },
    {
      question: 'How do I use PerfectX?',
      answer:
        'Follow the application instructions provided on the original product packaging.',
    },
    {
      question: 'How do I place an order?',
      answer:
        'Choose your preferred package, click Order Now and complete the order form.',
    },
    {
      question: 'What are the available packages?',
      answer:
        '1 Tube: ₦16,500. 2 Tubes: ₦26,000. 3 Tubes: ₦38,000. 4 Tubes: ₦49,000.',
    },
    {
      question: 'How can I get more information?',
      answer:
        'Contact the P-Stores team through the available customer support channels.',
    },
  ],

  orderLink: '/order/perfectx/',
};

export default perfectX;
