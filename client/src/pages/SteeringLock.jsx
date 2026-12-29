import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ShieldCheck,
  LockKeyhole,
  CarFront,
  Truck,
  MessageCircle,
  KeyRound,
  AlertCircle,
  Play,
  Sparkles,
} from 'lucide-react';

import emailjs from '@emailjs/browser';

import steeringLock from '../data/steeringLock';

function formatPrice(price) {
  return `₦${price.toLocaleString('en-NG')}`;
}

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa',
  'Benue', 'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo',
  'Ekiti', 'Enugu', 'FCT - Abuja', 'Gombe', 'Imo', 'Jigawa',
  'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara',
  'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun',
  'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe',
  'Zamfara',
];

const usageSteps = [
  {
    number: '01',
    title: 'Unlock with Key',
    description:
      'Insert and turn the precision key to release the locking mechanism smoothly.',
  },
  {
    number: '02',
    title: 'Fit on Wheel',
    description:
      'Position the reinforced bar across your steering wheel according to the guide.',
  },
  {
    number: '03',
    title: 'Engage Lock',
    description:
      'Snap and lock firmly in place so steering rotation is physically restricted.',
  },
  {
    number: '04',
    title: 'Remove Before Driving',
    description:
      'Always unlock and remove the steering lock completely before starting your car.',
  },
];

const videoHighlights = [
  'Quick 5-second installation & removal',
  'Heavy-duty steel build that resists tampering',
  'High-visibility deterrent for everyday parking',
];

// Replace this with the ID of your actual YouTube video.
// Example: https://www.youtube.com/watch?v=ABC123XYZ
// The video ID is: ABC123XYZ
const videoGallery = [
  {
    title: 'Product Demonstration 1',
    src: '',
  },
  {
    title: 'Product Demonstration 2',
    src: '',
  },
  {
    title: 'Product Demonstration 3',
    src: '',
  },
  {
    title: 'Product Demonstration 4',
    src: '',
  },
];

function SteeringLock() {
  const navigate = useNavigate();

  const trackTikTokEvent = (eventName, eventData = {}) => {
  if (window.ttq && typeof window.ttq.track === 'function') {
    window.ttq.track(eventName, eventData);
  }
};
  

useEffect(() => {
  // META PIXEL
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;

    n = f.fbq = function () {
      n.callMethod
        ? n.callMethod.apply(n, arguments)
        : n.queue.push(arguments);
    };

    if (!f._fbq) f._fbq = n;

    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];

    t = b.createElement(e);
    t.async = true;
    t.src = v;

    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  );

  if (!window.__steeringLockMetaInitialized) {
    window.fbq('init', '1196196259654381');
    window.__steeringLockMetaInitialized = true;
    window.fbq('track', 'PageView');
  }

  // TIKTOK PIXEL
  const pixelId = 'DCDDUKBC77UE19KLV93G';

  if (window.ttq) {
    window.ttq.page();

    window.ttq.track('ViewContent', {
      content_id: 'steering-lock',
      content_type: 'product',
      content_name: 'Steering Lock',
      currency: 'NGN',
    });

    return;
  }

  (function (w, d, t) {
    w.TiktokAnalyticsObject = t;

    const ttq = (w[t] = w[t] || []);

    ttq.methods = [
      'page', 'track', 'identify', 'instances', 'debug',
      'on', 'off', 'once', 'ready', 'alias', 'group',
      'enableCookie', 'disableCookie', 'holdConsent',
      'revokeConsent', 'grantConsent'
    ];

    ttq.setAndDefer = function (t, e) {
      t[e] = function () {
        t.push([e].concat(Array.prototype.slice.call(arguments)));
      };
    };

    for (let i = 0; i < ttq.methods.length; i++) {
      ttq.setAndDefer(ttq, ttq.methods[i]);
    }

    ttq.load = function (e, n) {
      const url = 'https://analytics.tiktok.com/i18n/pixel/events.js';

      ttq._i = ttq._i || {};
      ttq._i[e] = [];
      ttq._i[e]._u = url;
      ttq._t = ttq._t || {};
      ttq._t[e] = +new Date();
      ttq._o = ttq._o || {};
      ttq._o[e] = n || {};

      const script = d.createElement('script');
      script.type = 'text/javascript';
      script.async = true;
      script.src = url + '?sdkid=' + e + '&lib=' + t;

      const firstScript = d.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(script, firstScript);
    };

    ttq.load(pixelId);
    ttq.page();

    ttq.track('ViewContent', {
      content_id: 'steering-lock',
      content_type: 'product',
      content_name: 'Steering Lock',
      currency: 'NGN',
    });

  })(window, document, 'ttq');
}, []);




  const [openFaq, setOpenFaq] = useState(0);
  const [selectedPkgId, setSelectedPkgId] = useState('double');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  // const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    state: '',
    city: '',
  });

  const singlePkg =
    steeringLock.packages.find((pkg) => pkg.id === 'single') ||
    steeringLock.packages[0];

  const doublePkg =
    steeringLock.packages.find((pkg) => pkg.id === 'double') ||
    steeringLock.packages[1];

  const triplePkg =
  steeringLock.packages.find((pkg) => pkg.id === 'triple') ||
  steeringLock.packages[2];

  
  const handleScrollToOrderForm = () => {
    const selectedPackage = steeringLock.packages.find(
      (pkg) => pkg.id === selectedPkgId
    );

    trackTikTokEvent('InitiateCheckout', {
      content_id: 'steering-lock',
      content_type: 'product',
      content_name: 'Steering Lock',
      currency: 'NGN',
      value: selectedPackage?.price || 0,
      quantity: selectedPackage?.quantity || 1,
    });

    document.getElementById('order-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };


  const handleSelectPackageAndScroll = (pkgId) => {
    const selectedPackage = steeringLock.packages.find(
      (pkg) => pkg.id === pkgId
    );

    trackTikTokEvent('InitiateCheckout', {
      content_id: 'steering-lock',
      content_type: 'product',
      content_name: 'Steering Lock',
      currency: 'NGN',
      value: selectedPackage?.price || 0,
      quantity: selectedPackage?.quantity || 1,
    });

    setSelectedPkgId(pkgId);

    document.getElementById('order-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  
  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError('');

    const orderData = {
      product: 'steering-lock',
      packageId: selectedPkgId,
      customerName: formData.fullName.trim(),
      customerEmail: formData.email.trim(),
      customerPhone: formData.phone.trim(),
      customerWhatsApp: formData.whatsapp.trim(),
      address: formData.address.trim(),
      state: formData.state,
      city: formData.city.trim(),
    };

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your order.');
      }

      const selectedPackage = steeringLock.packages.find(
        (pkg) => pkg.id === selectedPkgId
      );

      trackTikTokEvent('SubmitForm', {
        content_id: 'steering-lock',
        content_type: 'product',
        content_name: 'Steering Lock',
        currency: 'NGN',
        value: selectedPackage?.price || 0,
        quantity: selectedPackage?.quantity || 1,
      });

      // Send order notification through EmailJS
      try {
        await emailjs.send(
          'service_aon85mm',
          'template_z0p0t4f',
          {
            order_reference: data.orderReference,
            product_name: 'Steering Lock',
            package_name: selectedPackage?.name || 'Selected package',
            quantity: selectedPackage?.quantity || '',
            price: selectedPackage?.price || 0,
            full_name: orderData.customerName,
            customer_email: orderData.customerEmail,
            phone: orderData.customerPhone,
            whatsapp: orderData.customerWhatsApp,
            address: orderData.address,
            city: orderData.city,
            state: orderData.state,
          },
          'j4rEUd5nIitCcMjN_'
        );
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
      }

      navigate('/success', {
        state: {
          order: {
            orderReference: data.orderReference,
            customerName: orderData.customerName,
            customerPhone: orderData.customerPhone,
            productName: steeringLock.name,
            packageName: selectedPackage?.name || 'Selected package',
            price: selectedPackage?.price || 0,
            address: orderData.address,
            city: orderData.city,
            state: orderData.state,
          },
          whatsappUrl: data.whatsappUrl || '',
        },
      });

    } catch (error) {
      console.error('Steering Lock order error:', error);

      setSubmitError(
        error.message || 'Unable to submit your order. Please try again.'
      );

      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAF8F5] text-slate-900 font-sans antialiased selection:bg-amber-200 selection:text-slate-950"
    >
      {/* 1. REFINED STICKY NAVBAR */}
      
      {/* 2. EDITORIAL SPLIT HERO SECTION */}
      <section className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6 bg-gradient-to-b from-[#F3EFE8] via-[#FAF8F5] to-[#FAF8F5]">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-white border border-stone-200/90 text-slate-800 text-xs font-bold px-4 py-2 rounded-full shadow-2xs">
              <Sparkles size={14} className="text-amber-600" />
              <span>Trusted Vehicle Security Accessory</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-slate-950 leading-[1.08]">
              Stronger peace of mind{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                every time you park.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Add a visible physical layer of protection to your vehicle with the{' '}
              <strong className="text-slate-900 font-semibold">{steeringLock.name}</strong>.
              Crafted to restrict steering wheel movement when locked and give
              everyday drivers extra confidence.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={handleScrollToOrderForm}
                className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base px-7 py-4 rounded-2xl shadow-md transition cursor-pointer"
              >
                Get Your Steering Lock
              </button>

              <a
                href="#video-showcase"
                className="inline-flex items-center gap-2 bg-white hover:bg-stone-100 text-slate-900 border border-stone-300 font-bold text-sm sm:text-base px-6 py-4 rounded-2xl transition"
              >
                <Play size={16} className="text-amber-600 fill-amber-600" />
                <span>Watch Demo</span>
              </a>
            </div>

            <div className="pt-4 border-t border-stone-200/80 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Starting At
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-950 mt-0.5">
                  {formatPrice(steeringLock.startingPrice)}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Fit &amp; Lock
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-950 mt-0.5">
                  Quick &amp; Firm
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                  Delivery
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-slate-950 mt-0.5">
                  Nationwide
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative bg-white rounded-[2rem] p-5 sm:p-7 border border-stone-200/90 shadow-xl shadow-stone-900/5">
              <div className="aspect-[4/4.3] w-full overflow-hidden rounded-2xl bg-stone-100">
                <img
                  src="/images/steering-lock/steering-lock.jpg"
                  alt={steeringLock.name}
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-[1.02]"
                />
              </div>

              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Featured Accessory
                  </p>
                  <h2 className="text-xl font-extrabold text-slate-950">
                    {steeringLock.name}
                  </h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200/80 text-amber-700 flex items-center justify-center shrink-0">
                  <LockKeyhole size={22} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEDICATED VIDEO SHOWCASE SECTION */}
      <section
        id="video-showcase"
        className="py-16 sm:py-20 px-4 sm:px-6 bg-[#EFECE6] border-y border-stone-200/80"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-700 bg-amber-100/80 px-3.5 py-1.5 rounded-full">
              Product Walkthrough
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950 leading-tight">
              See how it fits and locks in seconds
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Watch a quick overview of how the steering lock mounts onto your
              wheel, locks securely with the supplied key, and deters
              unauthorized movement when parked.
            </p>

            <ul className="space-y-3 pt-1">
              {videoHighlights.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-3 text-sm font-semibold text-slate-800"
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-5">
              {steeringLock.videos.map((video, index) => (
                <div
                  key={video.title}
                  className="overflow-hidden rounded-2xl bg-slate-950 border border-slate-800 shadow-xl"
                >
                  <div className="aspect-video bg-black">
                    {video.url ? (
                      <video
                        src={video.url}
                        controls
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-contain"
                      >
                        Your browser does not support video playback.
                      </video>
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-3">
                        <Play size={34} className="text-amber-400" />
                        <p className="text-sm font-semibold">
                          Video {index + 1} coming soon
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="p-4">
                    <p className="text-sm font-bold text-white">
                      {video.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECURITY AWARENESS SECTION */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

          <div>
            <span className="inline-block bg-amber-500/15 text-amber-400 px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-widest">
              Think Ahead. Park Smart.
            </span>

            <h2 className="mt-5 text-3xl sm:text-5xl font-extrabold leading-tight">
              Your vehicle deserves
              <span className="text-amber-400"> an extra layer of protection.</span>
            </h2>

            <p className="mt-5 text-slate-300 leading-relaxed text-sm sm:text-base">
              Parking your vehicle is part of everyday life. Whether you are at home,
              at work, visiting someone, or running errands, taking additional
              precautions can make a difference.
            </p>

            <p className="mt-4 text-slate-300 leading-relaxed text-sm sm:text-base">
              The Steering Lock gives you a visible physical security measure
              designed to restrict steering wheel movement when properly installed.
            </p>

            <div className="mt-8 space-y-4">
              {[
                'Add a visible physical security measure.',
                'Use it when parking at home or away.',
                'Combine it with responsible parking habits.',
                'Take an additional precaution before leaving your car.'
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="text-amber-400 shrink-0 mt-0.5" size={20} />
                  <p className="text-sm sm:text-base text-slate-200">{item}</p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleScrollToOrderForm}
              className="mt-9 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-7 py-4 rounded-xl transition cursor-pointer"
            >
              Get Yours Now
            </button>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 bg-amber-500/10 rounded-[2rem] blur-xl" />

            <div className="relative bg-slate-900 border border-white/10 rounded-[2rem] p-5 sm:p-7 shadow-2xl shadow-black/30">
              <div className="bg-white rounded-2xl p-4 sm:p-6 flex items-center justify-center overflow-hidden">
                <img
                  src="/images/steering-lock/steering-lock-main.jpg"
                  alt={steeringLock.name}
                  className="w-full h-72 sm:h-96 object-contain"
                />
              </div>

              <div className="mt-5 bg-white/5 border border-white/10 rounded-2xl p-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center shrink-0">
                    <LockKeyhole size={23} />
                  </div>

                  <div>
                    <h3 className="font-extrabold text-white">
                      Additional Physical Security
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      A practical addition to your parking routine.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 4. WHY DRIVERS ADD A SECOND LAYER (3 CLEAN CARDS) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Layered Vehicle Care
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Why rely on a single precaution?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              Pairing smart parking habits and vehicle alarms with a visible
              steering lock adds practical everyday protection.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: <ShieldCheck size={24} />,
                title: 'Extra Physical Layer',
                description:
                  'Adds a tangible locking mechanism to your vehicle beyond factory features.',
              },
              {
                icon: <LockKeyhole size={24} />,
                title: 'Clear Visual Presence',
                description:
                  'Clearly visible inside the cabin whenever you step away from your vehicle.',
              },
              {
                icon: <CarFront size={24} />,
                title: 'Built for Daily Routines',
                description:
                  'Easy to use at home, at work, or while running errands around town.',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-3xl p-7 border border-stone-200/90 shadow-xs hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-2xl bg-stone-100 text-slate-900 flex items-center justify-center">
                  {card.icon}
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-slate-950">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRODUCT DETAILS & FEATURES */}
      <section
        id="features"
        className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-y border-stone-200/80"
      >
        <div className="max-w-6xl mx-auto grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="bg-[#FAF8F5] border border-stone-200/90 rounded-[2rem] p-6 sm:p-10 flex items-center justify-center">
              <img
                src="/images/steering-lock/steering-lock-main.jpg"
                alt={steeringLock.name}
                className="w-full h-72 sm:h-96 object-contain mix-blend-multiply"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-slate-700 bg-stone-100 px-3.5 py-1.5 rounded-full">
              Key Highlights
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Designed for practical everyday security
            </h2>

            <div className="space-y-4">
              {steeringLock.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#FAF8F5] border border-stone-200/70"
                >
                  <span className="mt-0.5 w-6 h-6 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center shrink-0">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <p className="text-sm sm:text-base font-medium text-slate-800 leading-relaxed">
                    {feature}
                  </p>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleScrollToOrderForm}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-sm sm:text-base px-8 py-4 rounded-2xl shadow-sm transition cursor-pointer"
            >
              Order Yours Today
            </button>
          </div>
        </div>
      </section>


      {/* CUSTOMER TESTIMONIALS */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white">
        <div className="max-w-6xl mx-auto">

          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Customer Feedback
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Hear From Our Customers
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed">
              See genuine feedback and experiences shared by customers who have
              purchased the product.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                badge: 'Verified WhatsApp Buyer',
                title: 'Quick Clip-In & Smooth Keys',
                description:
                  '“Fits perfectly into the seat belt socket, very quick to clip on and feels super sturdy. Much easier to use than bulky metal bars.”',
                image: '/images/steering-lock/testimonial-1.jpeg',
              },
              {
                badge: 'Verified WhatsApp Buyer',
                title: 'Fast Delivery & Easy Everyday Fit',
                description:
                  '“Steering lock arrived today and it works great. Super easy to loop around the wheel and clip into the seat belt buckle.”',
                image: '/images/steering-lock/testimonial-2.jpeg',
              },
              {
                badge: 'Community Review',
                title: 'Zero Scratches on Steering Wheel',
                description:
                  '“Takes 5 seconds to loop through the wheel and click in. The padded red fabric sleeve covers the cable so it never marks the wheel.”',
                image: '/images/steering-lock/testimonial-3.jpeg',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-[#FAF8F5] border border-stone-200/90 rounded-3xl overflow-hidden flex flex-col shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Taller portrait frame so screenshots look larger and readable */}
                <div className="bg-gradient-to-b from-stone-100 to-stone-200/60 px-6 pt-6 pb-4 flex items-center justify-center">
                  <div className="w-full max-w-[240px] h-[360px] rounded-2xl overflow-hidden bg-white shadow-md border border-stone-200/80">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Text & Description */}
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                    {item.badge}
                  </span>

                  <h3 className="mt-1.5 text-lg font-extrabold text-slate-950 leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* PRODUCT AND CUSTOMER PROOF */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F3F4F6]">
        <div className="max-w-6xl mx-auto">

          <div className="max-w-2xl mx-auto text-center">
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Product Gallery
            </span>

            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-950">
              See the Product Up Close
            </h2>

            <p className="mt-4 text-sm sm:text-base text-slate-600">
              View actual product photos, packaging, and customer-submitted
              pictures before placing your order.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
            {[
              {
                title: 'Product View',
                subtitle: 'Braided steel core & padded sleeve',
                image: '/images/steering-lock/proof-1.avif',
                fit: 'contain',
              },
              {
                title: 'Lock & 3 Keys Included',
                subtitle: 'Heavy-duty buckle & spare keys',
                image: '/images/steering-lock/proof-2.jfif',
                fit: 'contain',
              },
              {
                title: 'Installed in Vehicle',
                subtitle: 'Loops wheel to seat belt socket',
                image: '/images/steering-lock/proof-3.jfif',
                fit: 'cover',
              },
              {
                title: 'Retail Box & Contents',
                subtitle: 'Ready for delivery & storage',
                image: '/images/steering-lock/proof-4.jfif',
                fit: 'contain',
              },
              {
                title: 'Additional Product View 1',
                subtitle: 'More details of the steering lock',
                image: '/images/steering-lock/extra-1.jpeg',
                fit: 'contain',
              },
              {
                title: 'Additional Product View 2',
                subtitle: 'A closer look at the product',
                image: '/images/steering-lock/extra-2.jpeg',
                fit: 'contain',
              },
              {
                title: 'Additional Product View 3',
                subtitle: 'Another view of the steering lock',
                image: '/images/steering-lock/extra-3.jpeg',
                fit: 'contain',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow flex flex-col"
              >
                <div
                  className={`aspect-square bg-white overflow-hidden flex items-center justify-center ${
                    item.fit === 'cover' ? 'p-0' : 'p-4'
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={`w-full h-full transition-transform duration-300 group-hover:scale-105 ${
                      item.fit === 'cover' ? 'object-cover object-center' : 'object-contain'
                    }`}
                  />
                </div>

                <div className="px-4 py-3.5 border-t border-stone-100 bg-[#FAF8F5]/60 flex-1">
                  <p className="text-sm font-extrabold text-slate-900 leading-snug">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-slate-950 rounded-3xl p-7 sm:p-10 text-center">
            <ShieldCheck size={38} className="text-amber-400 mx-auto" />

            <h3 className="mt-4 text-xl sm:text-2xl font-extrabold text-white">
              Make an informed purchase
            </h3>

            <p className="mt-3 text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Review the product images, watch the demonstration, and contact
              the team if you need more information before ordering.
            </p>

            <button
              type="button"
              onClick={handleScrollToOrderForm}
              className="mt-6 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-7 py-3.5 rounded-xl transition cursor-pointer"
            >
              Place Your Order
            </button>
          </div>

        </div>
      </section>

      {/* 6. HOW TO USE (4 CLEAN STEPS) */}
      <section className="py-16 sm:py-20 px-4 sm:px-6 bg-[#FAF8F5]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Simple Steps
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              How to use your steering lock
            </h2>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {usageSteps.map((step) => (
              <div
                key={step.number}
                className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-2xs"
              >
                <span className="text-xs font-black tracking-widest text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                  STEP {step.number}
                </span>
                <h3 className="mt-4 text-lg font-extrabold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-amber-50/90 border border-amber-300/80 rounded-2xl p-5 flex items-start gap-3.5 max-w-4xl mx-auto">
            <AlertCircle
              size={22}
              className="text-amber-700 shrink-0 mt-0.5"
            />
            <p className="text-sm text-amber-950 leading-relaxed">
              <strong className="font-bold">Safety reminder:</strong> Always
              unlock and remove the steering lock completely before starting or
              moving your vehicle.
            </p>
          </div>
        </div>
      </section>

      {/* 7. PACKAGE PRICING BUNDLES (DARK CONTRAST BAND) */}
      
      <section
        id="packages"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-slate-950 text-white"
      >
        <div className="max-w-6xl mx-auto">

          {/* SECTION HEADING */}
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-amber-400">
              Package Options
            </p>

            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight">
              Choose Your Steering Lock Package
            </h2>

            <p className="mt-3 text-sm sm:text-base text-slate-400">
              Get the protection you need with flexible package options.
            </p>
          </div>

          {/* PACKAGE CARDS */}
          <div className="mt-12 grid md:grid-cols-3 gap-6 lg:gap-8 items-stretch">

            {[
              {
                pkg: singlePkg,
                badge: 'Single Unit',
                featured: false,
                btnClass: 'bg-white text-slate-950 hover:bg-amber-400',
              },
              {
                pkg: doublePkg,
                badge: 'Most Popular',
                featured: true,
                btnClass: 'bg-amber-500 text-slate-950 hover:bg-amber-400',
              },
              {
                pkg: triplePkg,
                badge: 'Best Value',
                featured: false,
                btnClass: 'bg-white text-slate-950 hover:bg-amber-400',
              },
            ].map(({ pkg, badge, featured, btnClass }) => (
              <div
                key={pkg.id}
                className={`relative rounded-3xl p-7 sm:p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                  featured
                    ? 'bg-white text-slate-950 ring-2 ring-amber-400 shadow-2xl shadow-amber-500/10 md:scale-105 z-10'
                    : 'bg-slate-900 text-white border border-white/10 hover:border-amber-400/50'
                }`}
              >

                {/* PACKAGE BADGE */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-full ${
                      featured
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-white/10 text-amber-400'
                    }`}
                  >
                    {badge}
                  </span>

                  {featured && (
                    <span className="text-amber-600 text-lg">★</span>
                  )}
                </div>

                {/* PACKAGE NAME */}
                <div className="mt-8">
                  <p className={`text-xs font-bold uppercase tracking-widest ${
                    featured ? 'text-stone-500' : 'text-slate-400'
                  }`}>
                    Your Selected Package
                  </p>

                  <h3 className="mt-2 text-2xl font-extrabold">
                    {pkg.name}
                  </h3>

                  <p className={`mt-2 text-sm ${
                    featured ? 'text-slate-500' : 'text-slate-400'
                  }`}>
                    {pkg.quantity} {pkg.quantity === 1 ? 'unit' : 'units'} included
                  </p>
                </div>

                {/* PRICE */}
                <div className={`mt-7 py-6 border-y ${
                  featured ? 'border-stone-200' : 'border-white/10'
                }`}>
                  <p className="text-3xl sm:text-4xl font-black tracking-tight">
                    {formatPrice(pkg.price)}
                  </p>

                  <p className={`mt-2 text-xs font-semibold ${
                    featured ? 'text-stone-500' : 'text-slate-400'
                  }`}>
                    {formatPrice(Math.round(pkg.price / pkg.quantity))} per unit
                  </p>
                </div>

                {/* PACKAGE BENEFITS */}
                <ul className="mt-7 space-y-4 flex-1 text-sm">
                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-emerald-500 shrink-0"
                    />
                    <span> {pkg.quantity} {pkg.quantity === 1 ? 'Steering Lock' : 'Steering Locks'} </span>
                  </li>

                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-emerald-500 shrink-0"
                    />
                    <span>Supplied keys and locking assembly</span>
                  </li>

                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-emerald-500 shrink-0"
                    />
                    <span>Order and delivery confirmation</span>
                  </li>

                  <li className="flex items-start gap-3">
                    <CheckCircle2
                      size={19}
                      className="text-emerald-500 shrink-0"
                    />
                    <span>Additional physical vehicle security</span>
                  </li>
                </ul>

                {/* SELECT BUTTON */}
                <button
                  type="button"
                  onClick={() => handleSelectPackageAndScroll(pkg.id)}
                  className={`mt-8 w-full py-4 px-5 rounded-xl font-extrabold text-sm transition-all duration-200 cursor-pointer ${btnClass}`}
                >
                  Choose This Package
                </button>

              </div>
            ))}
          </div>
          
        </div>
      </section>



      {/* BEFORE YOU ORDER */}
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-5">

          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-stone-200">
            <Truck className="text-amber-600" size={28} />
            <h3 className="mt-4 font-extrabold text-slate-950">
              Delivery Details
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Provide your correct address and contact information for delivery
              coordination.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-stone-200">
            <MessageCircle className="text-amber-600" size={28} />
            <h3 className="mt-4 font-extrabold text-slate-950">
              Order Confirmation
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Your submitted order details will be used to contact you about
              confirmation.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-stone-200">
            <ShieldCheck className="text-amber-600" size={28} />
            <h3 className="mt-4 font-extrabold text-slate-950">
              Check Before Ordering
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Review the package options and product information before submitting
              your details.
            </p>
          </div>

        </div>
      </section>

      {/* 8. CLEAN ORDER FORM SECTION */}
      <section
        id="order-form"
        className="py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF8F5]"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-700 bg-amber-100/80 px-3.5 py-1.5 rounded-full">
              Checkout Request
            </span>
            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Complete your order details
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600">
              Double-check your phone, WhatsApp number, and delivery address so
              our team can confirm your order smoothly.
            </p>
          </div>

          <form
            onSubmit={handleOrderSubmit}
            className="bg-white rounded-[2rem] p-6 sm:p-10 border border-stone-200/90 shadow-xl shadow-stone-900/5 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleFormChange}
                  placeholder="Enter your full name"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleFormChange}
                  placeholder="Optional email address"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Phone Number <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleFormChange}
                  placeholder="e.g. 08012345678"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  WhatsApp Number <span className="text-rose-600">*</span>
                </label>
                <input
                  type="tel"
                  name="whatsapp"
                  required
                  value={formData.whatsapp}
                  onChange={handleFormChange}
                  placeholder="Enter WhatsApp number"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                Full Delivery Address <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleFormChange}
                placeholder="Street name, house/building number, landmark"
                className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  State <span className="text-rose-600">*</span>
                </label>
                <select
                  name="state"
                  required
                  value={formData.state}
                  onChange={handleFormChange}
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
                >
                  <option value="">Select state...</option>
                  {NIGERIAN_STATES.map((state) => (
                    <option key={state} value={state}>
                      {state}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  City / Town <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  name="city"
                  required
                  value={formData.city}
                  onChange={handleFormChange}
                  placeholder="Enter your city or town"
                  className="w-full bg-[#FAF8F5] border border-stone-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/40 focus:border-amber-600 transition"
                />
              </div>
            </div>

            {/* PACKAGE SELECTOR */}
            <div className="pt-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
                Selected Package
              </label>

              <div className="space-y-3">
                {steeringLock.packages.map((pkg) => {
                  const isChecked = selectedPkgId === pkg.id;

                  return (
                    <label
                      key={pkg.id}
                      className={`flex items-center justify-between gap-3 p-4 rounded-2xl border-2 cursor-pointer transition ${
                        isChecked
                          ? 'border-amber-500 bg-amber-50/50'
                          : 'border-stone-200 bg-white hover:border-stone-300'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="packageOption"
                          value={pkg.id}
                          checked={isChecked}
                          onChange={() => setSelectedPkgId(pkg.id)}
                          className="w-4 h-4 accent-amber-600"
                        />
                        <div>
                          <p className="font-bold text-sm text-slate-950">
                            {pkg.name}
                          </p>
                          <p className="text-xs text-stone-500">
                            {pkg.quantity}{' '}
                            {pkg.quantity === 1 ? 'piece' : 'pieces'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <span className="font-extrabold text-sm sm:text-base text-slate-950">
                          {formatPrice(pkg.price)}
                        </span>
                        {isChecked && (
                          <CheckCircle2
                            size={20}
                            className="text-amber-600 shrink-0"
                          />
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            {submitError && (
              <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-4 text-sm font-medium">
                {submitError}
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-extrabold text-sm sm:text-base py-4 rounded-2xl shadow-md transition cursor-pointer"
            >
              {isSubmitting ? 'Submitting Your Order...' : 'Submit My Order'}
            </button>

            <p className="text-center text-xs text-stone-500 leading-relaxed">
              By submitting this form, you are requesting an order and agree to
              be contacted regarding confirmation and delivery.
            </p>
          </form>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section
        id="faq"
        className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-t border-stone-200/80"
      >
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-amber-700">
              Helpful Answers
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {steeringLock.faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="border border-stone-200 rounded-2xl overflow-hidden bg-[#FAF8F5]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-bold text-sm sm:text-base text-slate-950 cursor-pointer"
                  aria-expanded={openFaq === index}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-stone-600 transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5 text-slate-600 text-sm leading-relaxed border-t border-stone-200/70 pt-3.5 bg-white">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-4 text-xs leading-relaxed">
          <div className="flex items-center justify-center gap-5 font-semibold text-slate-200">
            <a href="#top" className="hover:text-amber-400 transition">
              Back to Top
            </a>
            <span>•</span>
            <a href="#video-showcase" className="hover:text-amber-400 transition">
              Demo Video
            </a>
            <span>•</span>
            <a href="#faq" className="hover:text-amber-400 transition">
              FAQs
            </a>
            <span>•</span>
            <a href="#order-form" className="hover:text-amber-400 transition">
              Order Now
            </a>
          </div>

          <p className="font-bold text-white text-sm">
            © {new Date().getFullYear()} {steeringLock.name}. All rights reserved.
          </p>

          <p className="text-slate-500 max-w-2xl mx-auto">
            A steering lock is an additional physical vehicle security measure.
            Always follow product instructions and unlock and remove the device
            completely before driving.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default SteeringLock;