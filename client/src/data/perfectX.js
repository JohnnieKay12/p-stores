
const perfectX = {
  id: 'perfectx',
  name: 'PerfectX Joint and Bone Therapy Cream',
  shortName: 'PerfectX Cream',
  brand: 'PerfectX',

  category: 'Joint and Bone Therapy Cream',

  description:
    'Discover PerfectX Joint and Bone Therapy Cream. Explore product information and ordering details.',

  image: '/images/perfectx/perfectx-cream.jpeg',

  startingPrice: null,

  startingPrice: 15000,

  packages: [
    {
      id: 'single',
      name: '1 Tube',
      price: 15000,
      quantity: 1,
      label: 'Single Package',
    },
    {
      id: 'double',
      name: '2 Tubes',
      price: 25000,
      quantity: 2,
      label: 'Most Popular',
    },
    {
      id: 'family',
      name: '3 Tubes',
      price: 35000,
      quantity: 3,
      label: 'Best Value',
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
        'Choose your preferred package when available, click Order Now and complete the order form.',
    },
    {
      question: 'What are the available packages?',
      answer:
        'Package options and prices will be displayed once they are confirmed.',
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
