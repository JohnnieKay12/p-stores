
const steeringLock = {
  id: 'steering-lock',
  name: 'STEERING LOCK',
  shortName: 'Steering Lock',
  brand: 'Steering Lock',
  category: 'Automotive Security Accessory',

  description:
    'Add an extra layer of security to your vehicle with a steering wheel lock designed to help deter unauthorized use.',

  image: '/images/steering-lock/steering-lock.jpg',

  galleryImages: [
    {
      title: 'Product View',
      image: '/images/steering-lock/proof-1.avif',
    },
    {
      title: 'Lock and Keys',
      image: '/images/steering-lock/proof-2.jfif',
    },
    {
      title: 'Installed in Vehicle',
      image: '/images/steering-lock/proof-3.jfif',
    },
    {
      title: 'Retail Box and Contents',
      image: '/images/steering-lock/proof-4.jfif',
    },
    {
      title: 'Additional Product Image 1',
      image: '/images/steering-lock/extra-1.jpeg',
    },
    {
      title: 'Additional Product Image 2',
      image: '/images/steering-lock/extra-2.jpeg',
    },
    {
      title: 'Additional Product Image 3',
      image: '/images/steering-lock/extra-3.jpeg',
    },
  ],

  videos: [
    { title: 'Product Demonstration 1', url: 'https://res.cloudinary.com/dchx8lhox/video/upload/v1796912933/WhatsApp_Video_2026-12-09_at_7.00.34_AM_g3jn1e.mp4' },
    { title: 'Product Demonstration 2', url: 'https://res.cloudinary.com/dchx8lhox/video/upload/v1796912899/WhatsApp_Video_2026-12-09_at_7.00.32_AM_vo3wde.mp4' },
    { title: 'Product Demonstration 3', url: 'https://res.cloudinary.com/dchx8lhox/video/upload/v1796912898/WhatsApp_Video_2026-12-09_at_7.00.33_AM_depf24.mp4' },
    { title: 'Product Demonstration 4', url: 'https://res.cloudinary.com/dchx8lhox/video/upload/v1796912892/WhatsApp_Video_2026-12-09_at_6.59.22_AM_qfclqn.mp4' },
  ],

  startingPrice: 30000,

  packages: [
    {
      id: 'single',
      name: '1 Steering Lock',
      quantity: 1,
      price: 30000,
      label: '',
    },
    {
      id: 'double',
      name: '2 Steering Locks',
      quantity: 2,
      price: 56000,
      label: 'RECOMMENDED',
    },
    {
      id: 'triple',
      name: '3 Steering Locks',
      quantity: 3,
      price: 84000,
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
