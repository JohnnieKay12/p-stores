const steeringLock = {
  id: 'steering-lock',
  name: 'STEERING LOCK',
  shortName: 'Steering Lock',
  brand: 'Steering Lock',
  category: 'Automotive Security Accessory',

  description:
    'Add an extra layer of security to your vehicle with a steering wheel lock designed to help deter unauthorized use.',

  image: '/images/steering-lock-main.jpg',
  image: '/images/steering-lock.jpg',
  image: '/images/testimonial-1.jpeg',
  image: '/images/testimonial-2.jpeg',
  image: '/images/testimonial-3.jpeg',
  image: '/images/proof-1.avif',
  image: '/images/proof-2.jfif',
  image: '/images/proof-3.jfif',
  image: '/images/proof-4.jfif',

  startingPrice: 18500,

  packages: [
    {
      id: 'single',
      name: '1 Steering Lock',
      quantity: 1,
      price: 18500,
      label: '',
    },
    {
      id: 'double',
      name: '2 Steering Locks',
      quantity: 2,
      price: 29000,
      label: 'RECOMMENDED',
    },
    {
      id: 'family',
      name: '4 Steering Locks',
      quantity: 4,
      price: 48000,
      label: 'BEST VALUE',
    },
  ],

  features: [
    'Designed to help secure your vehicle’s steering wheel',
    'Provides an additional visible theft-deterrent measure',
    'Comes with a locking mechanism and keys',
    'Suitable for vehicle security use',
  ],

  howToUse: [
    'Unlock the steering lock using its supplied key.',
    'Position and secure it according to the manufacturer’s instructions.',
    'Check that it is properly locked before leaving your vehicle.',
  ],

  faqs: [
    {
      question: 'What is a steering wheel lock?',
      answer:
        'A steering wheel lock is a vehicle security device designed to restrict steering wheel movement and help deter unauthorized use of a vehicle.',
    },
    {
      question: 'Does it come with keys?',
      answer:
        'The steering lock comes with keys for locking and unlocking the device. Check the product package for the supplied quantity.',
    },
    {
      question: 'Is it difficult to install?',
      answer:
        'It is designed for straightforward use. Position and secure it according to the instructions supplied with the product.',
    },
    {
      question: 'Can I drive my car with the steering lock attached?',
      answer:
        'No. Always remove the steering lock completely before starting or driving your vehicle.',
    },
    {
      question: 'Does it guarantee that my car cannot be stolen?',
      answer:
        'No security device can guarantee complete protection against theft. A steering lock provides an additional deterrent and should be used alongside other sensible vehicle security measures.',
    },
    {
      question: 'How can I order?',
      answer:
        'Choose your preferred package, complete the order form, and submit your details. You will receive an order confirmation.',
    },
  ],

  orderLink: '/order/steering-lock/',
};

export default steeringLock;
