import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Truck,
  CreditCard,
  Award,
  Droplet,
  XSquare,
} from 'lucide-react';
import emailjs from '@emailjs/browser';

import berberine from '../data/berberine';

function formatPrice(price) {
  return `₦${price.toLocaleString('en-NG')}`;
}

const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue',
  'Borno', 'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT - Abuja',
  'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi',
  'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo',
  'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
];

const symptomsLeft = [
  'Constant tiredness and energy crashes even after a full night’s sleep',
  'Frequent urination, especially waking up multiple times at night',
  'Unusual thirst and dry mouth that never seems satisfied',
  'Stubborn belly fat and weight that refuses to drop',
  'Heavy fatigue and brain fog right after eating carbohydrates',
  'Slow-healing cuts, bruises, or recurring skin irritation',
];

const symptomsRight = [
  'Tingling, numbness, or pins-and-needles in your hands or feet',
  'Intense sugar and carb cravings throughout the day',
  'Blurred or fluctuating vision',
  'Years of high-sugar/carb diets putting strain on your metabolism',
  'Borderline or elevated blood sugar & cholesterol readings',
];

const dangerCards = [
  {
    title: 'Nerve & Vision Complications:',
    text: 'Uncontrolled blood sugar silently damages delicate blood vessels and nerves over time — affecting your eyesight, kidneys, and sensation in your feet.',
  },
  {
    title: 'Cardiovascular & Metabolic Strain:',
    text: 'High glucose and unhealthy cholesterol levels put constant pressure on your heart, blood pressure, and daily energy.',
  },
  {
    title: 'Chronic Metabolic Decline:',
    text: 'Many people do not realize their insulin sensitivity and blood sugar balance are slipping until complications become harder to manage.',
  },
];

const extraFaqs = [
  {
    question: 'Will it work if I take daily medication or eat heavy meals?',
    answer:
      'Always read the original product label carefully and consult your doctor or pharmacist before combining any supplement with prescription medications, especially blood sugar or blood pressure drugs.',
  },
  {
    question: 'What if I have questions about my order or delivery?',
    answer:
      'Fill out the order form with your phone and WhatsApp number so our team can confirm your delivery details with you directly.',
  },
];

function Berberine() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Order form state matching the bottom form screenshot
  const [selectedPkgId, setSelectedPkgId] = useState('double');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    state: '',
    city: '',
    ready24To72h: 'Yes, I am ready within 24 - 72 hours',
  });

  
const singlePkg = berberine.packages.find((p) => p.id === 'single');
const doublePkg = berberine.packages.find((p) => p.id === 'double');
const triplePkg = berberine.packages.find((p) => p.id === 'triple');
const familyPkg = berberine.packages.find((p) => p.id === 'family');


  const allFaqs = [...berberine.faqs, ...extraFaqs];

  const handleSelectPackageAndScroll = (pkgId) => {
    setSelectedPkgId(pkgId);
    const el = document.getElementById('order-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };


  const handleScrollToOrderForm = () => {
    document.getElementById('order-form')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  
  
  
  
const handleOrderSubmit = async (e) => {
  e.preventDefault();

  if (isSubmitting) return;

  setIsSubmitting(true);
  setSubmitError('');

  const orderData = {
    product: 'berberine',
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

    const selectedPackage = berberine.packages.find(
      (pkg) => pkg.id === selectedPkgId
    );

    // Send order notification through EmailJS
    // Send order notification through EmailJS
    try {
      console.log('Sending email with Service ID:', 'service_aon85mm');
      const emailResponse = await emailjs.send(
        'service_aon85mm',
        'template_z0p0t4f',
        {
          order_reference: data.orderReference,
          product_name: "Nature's Field Berberine 500mg",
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
      console.log('EmailJS response:', emailResponse);

    } catch (emailError) {
      console.error('Email notification failed:', emailError);
    }

    navigate('/success', {
      state: {
        order: {
          orderReference: data.orderReference,
          customerName: orderData.customerName,
          customerPhone: orderData.customerPhone,
          productName: "Nature's Field Berberine 500mg",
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
    console.error('Order submission error:', error);

    setSubmitError(
      error.message || 'Unable to submit your order. Please try again.'
    );

    setIsSubmitting(false);
  }
};



  return (
    <div id="top" className="min-h-screen bg-white text-[#111827] font-sans antialiased">
      {/* 1. STICKY TOP ANNOUNCEMENT BAR */}
      <header className="sticky top-0 z-50 bg-[#093119] border-b-2 border-[#EAB308] shadow-md">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
          <p className="text-[#FF2A2A] font-black text-xs sm:text-sm md:text-base uppercase tracking-wide leading-tight">
            FINALLY A PROVEN PLANT-BASED FORMULA THAT SUPPORTS HEALTHY BLOOD SUGAR &amp; METABOLISM!!
          </p>
          
          <button
            type="button"
            onClick={handleScrollToOrderForm}
            className="shrink-0 bg-[#EAB308] hover:bg-[#CA8A04] text-[#093119] font-black text-xs sm:text-sm uppercase px-5 sm:px-7 py-2.5 rounded-full shadow transition"
          >
            ORDER NOW
          </button>
          
        </div>
      </header>

      {/* 2. CREAM HERO SECTION */}
      <section className="bg-[#FEF4CE] pt-8 pb-14 px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="w-full border-[2.5px] border-black bg-[#FEF4CE] px-4 sm:px-8 py-6 text-center">
            <h1 className="text-2xl sm:text-4xl md:text-[42px] font-black uppercase leading-[1.15] tracking-tight text-[#093119]">
              YOU THINK YOU ARE JUST STRESSED, TIRED, HAVING CONSTANT CRAVINGS OR GAINING BELLY FAT{' '}
              <span className="text-[#C82333]">
                WHEN YOUR BLOOD SUGAR &amp; METABOLISM ARE THE PROBLEM!
              </span>
            </h1>
          </div>

          <p className="mt-6 text-base sm:text-xl font-bold text-[#111827] leading-relaxed text-left w-full">
            This Pure Plant-Powered{' '}
            <span className="underline">Nature’s Field Berberine 500mg</span> Formula gives your
            body daily metabolic support, helps maintain healthy blood sugar &amp; lipid balance, and
            supports steady daily energy.
          </p>

          <div className="mt-8 bg-white p-3 sm:p-4 rounded-xl shadow-lg border border-black/10 max-w-sm w-full">
            <div className="bg-[#f8f6f0] rounded-lg p-4 flex items-center justify-center">
              <img
                src="/images/berberine/berberine-pic.jpeg"
                alt={berberine.name}
                className="w-full h-72 sm:h-80 object-cover"
              />
            </div>
          </div>

          <div className="mt-8 w-full bg-[#0D3B20] text-white rounded-2xl px-6 py-5 text-center shadow-md">
            <p className="font-extrabold text-base sm:text-xl leading-snug">
              Our Pure Plant-Based Berberine 500mg Formula is used by thousands of customers for
              daily Blood Sugar &amp; Metabolic Support.
            </p>
          </div>

          <a
            href="#details"
            className="mt-4 w-full bg-[#0D3B20] hover:bg-[#093119] transition text-white rounded-2xl px-6 py-5 text-center shadow-md block"
          >
            <p className="font-black text-base sm:text-xl uppercase tracking-wide">
              SEE WHY CUSTOMERS CHOOSE NATURE’S FIELD BERBERINE 500MG 👇
            </p>
          </a>

          <button
            type="button"
            onClick={handleScrollToOrderForm}
            className="mt-7 inline-block bg-[#EAB308] hover:bg-[#CA8A04] text-[#093119] font-black text-base sm:text-lg uppercase px-10 py-4 rounded-full shadow-lg transition"
          >
            I WANT THIS NOW
          </button>
        </div>
      </section>

      {/* 3. WHATSAPP TESTIMONIALS SECTION */}
      <section className="bg-[#FEF4CE] border-t border-amber-200/70 py-12 px-4">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <div className="w-full bg-[#0D3B20] text-white rounded-2xl px-6 py-4 text-center shadow-md">
            <h2 className="font-black text-base sm:text-xl uppercase tracking-wide">
              SEE SOME OF OUR WHATSAPP TESTIMONIALS 👇
            </h2>
          </div>

          <div className="mt-8 w-full max-w-[320px] sm:max-w-[360px] mx-auto space-y-5">
            {[
              {
                src: '/images/berberine/testimonial-1.jfif',
                fallbackTitle: 'Customer WhatsApp Review #1',
                fallbackNote:
                  'Drop your screenshot at public/images/berberine/testimonial-1.jpg',
              },
              {
                src: '/images/berberine/testimonial-2.jfif',
                fallbackTitle: 'Customer WhatsApp Review #2',
                fallbackNote:
                  'Drop your screenshot at public/images/berberine/testimonial-2.jpg',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0b141a] rounded-2xl overflow-hidden shadow-xl border-4 border-[#1f2c34]"
              >
                <img
                  src={item.src}
                  alt={item.fallbackTitle}
                  className="block w-full max-h-[480px] object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden flex-col items-center justify-center text-center p-8 text-white min-h-[240px]">
                  <MessageCircle className="text-[#25D366] mb-3" size={36} />
                  <p className="font-bold text-lg">{item.fallbackTitle}</p>
                  <p className="text-xs text-gray-300 mt-2 max-w-xs">{item.fallbackNote}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NIGERIAN FACEBOOK CUSTOMER FEEDBACK */}
      <section className="bg-[#F2FBF5] py-14 px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-widest text-[#15803D]">
              Customer feedback
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#093119] mt-3">
              See What Other Customers Are Saying
            </h2>
            <p className="text-sm text-gray-600 leading-7 mt-3">
              Customer comments and feedback shared with permission.
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {[
              {
                src: '/images/berberine/facebook-review-1.jpeg',
                title: 'Facebook customer comment 1',
              },
              {
                src: '/images/berberine/facebook-review-2.jpeg',
                title: 'Facebook customer comment 2',
              },
              {
                src: '/images/berberine/facebook-review-3.jpeg',
                title: 'Facebook customer comment 3',
              },
            ].map((item) => (
              <div
                key={item.src}
                className="bg-white rounded-2xl border border-emerald-100 p-3 shadow-sm max-w-xl mx-auto"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="block w-full max-h-[420px] object-contain rounded-xl"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextSibling.style.display = 'flex';
                  }}
                />
                <div className="hidden min-h-40 flex-col items-center justify-center text-center p-6">
                  <MessageCircle size={28} className="text-[#1877F2]" />
                  <p className="font-bold text-[#093119] mt-3">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    Add a genuine Facebook comment screenshot here.
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-gray-500 mt-5">
            Customer feedback is individual experience, not medical evidence
            or a promise of results.
          </p>
        </div>
      </section>



      {/* 4. SYMPTOMS CHECKLIST SECTION */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl sm:text-4xl font-black text-[#093119]">
            Do you experience any of these ?
          </h2>

          <div className="mt-8 bg-[#FDF0EE] border border-[#F5C6CB] rounded-2xl p-6 sm:p-10">
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
              <ul className="space-y-4">
                {symptomsLeft.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-3">
                    <AlertCircle
                      className="text-[#C82333] fill-[#C82333] text-white shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="text-sm sm:text-base font-medium text-[#1F2937] leading-snug">
                      {symptom}
                    </span>
                  </li>
                ))}
              </ul>

              <ul className="space-y-4">
                {symptomsRight.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-3">
                    <AlertCircle
                      className="text-[#C82333] fill-[#C82333] text-white shrink-0 mt-0.5"
                      size={20}
                    />
                    <span className="text-sm sm:text-base font-medium text-[#1F2937] leading-snug">
                      {symptom}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 border-2 border-[#C82333] bg-white rounded-2xl px-6 py-6 text-center shadow-sm">
            <p className="text-[#9B1C1C] font-extrabold text-base sm:text-xl leading-relaxed">
              These are not random signs. These are signs your body is struggling to regulate blood
              sugar, insulin response, and metabolic balance.
            </p>
          </div>


          {/* CUSTOMER-SHARED TRANSFORMATION PHOTOS */}
          <div className="mt-10">
            <div className="text-center">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-[#15803D]">
                Shared customer experiences
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-[#093119] mt-3">
                Real Stories From Real People
              </h3>
              <p className="text-sm text-gray-600 leading-7 mt-3 max-w-2xl mx-auto">
                See customer-shared progress photos and experiences. Individual results
                differ, and these images do not establish that a supplement caused a
                particular change.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 mt-7 max-w-5xl mx-auto">
              {[
                {
                  src: '/images/berberine/transformation-1.jpg',
                  label: 'Customer-shared photo 1',
                },
                {
                  src: '/images/berberine/transformation-2.jpg',
                  label: 'Customer-shared photo 2',
                },
              ].map((item) => (
                <div
                  key={item.src}
                  className="bg-[#F8F6F0] border border-amber-200 rounded-2xl p-2 sm:p-3 shadow-sm"
                >
                  <div className="relative h-[340px] sm:h-[400px] w-full overflow-hidden rounded-xl bg-white">
                    <img
                      src={item.src}
                      alt={item.label}
                      loading="lazy"
                      className="block h-full w-full object-cover object-top"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) {
                          e.currentTarget.nextElementSibling.classList.remove('hidden');
                          e.currentTarget.nextElementSibling.classList.add('flex');
                        }
                      }}
                    />

                    <div className="hidden h-full w-full flex-col items-center justify-center text-center p-6 bg-white">
                      <Droplet size={30} className="text-[#15803D]" />
                      <p className="font-bold text-[#093119] mt-3">{item.label}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        Add a genuine customer-approved image here.
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-center text-xs text-gray-500 mt-4">
              Photos should be authentic, shared with permission, and accurately
              captioned. They are not a guarantee of results.
            </p>
          </div>

        </div>
      </section>

      {/* 5. PRODUCT HIGHLIGHT BANNER */}
      <section id="details" className="bg-white pb-14 px-4">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          <div className="w-full bg-[#062C16] text-white rounded-2xl p-6 sm:p-10 grid md:grid-cols-[150px_1fr_150px] gap-6 items-center text-center shadow-xl">
            <div className="bg-white rounded-xl p-3 mx-auto w-32 sm:w-36">
              <img
                src="/images/berberine/berberine-500mg.png"
                alt={berberine.name}
                className="w-full h-32 object-contain"
              />
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Nature’s Field Berberine 500mg
              </h3>
              <p className="mt-3 text-base sm:text-xl font-bold text-[#FDE047] leading-relaxed">
                500mg pure Berberine supplement designed to support healthy blood glucose metabolism,
                cardiovascular wellness, and daily energy.
              </p>
            </div>

            <div className="hidden md:block bg-white rounded-xl p-3 mx-auto w-36">
              <img
                src="/images/berberine/berberine-500mg.png"
                alt={berberine.name}
                className="w-full h-32 object-contain"
              />
            </div>
          </div>

          <p className="mt-8 text-center text-xl sm:text-2xl font-black text-[#093119]">
            OR... Are you seeing any of these from your Body? 👇👇
          </p>

          <a
            href="#packages"
            className="mt-5 w-full max-w-2xl bg-[#116932] hover:bg-[#0D3B20] transition text-white font-black text-sm sm:text-lg uppercase py-4 px-6 rounded-full text-center shadow-md"
          >
            GET YOUR NATURE’S FIELD BERBERINE 500MG TODAY 👇
          </a>
        </div>
      </section>

      {/* 6. DARK BROWN WARNING SECTION */}
      <section className="bg-[#231411] text-white py-14 px-4">
        <div className="max-w-3xl mx-auto space-y-5">
          {dangerCards.map((card) => (
            <div
              key={card.title}
              className="bg-[#2D1D1A] border-l-4 border-[#EF4444] rounded-xl p-5 sm:p-6 shadow"
            >
              <p className="text-sm sm:text-base leading-relaxed text-gray-200">
                <span className="inline-flex items-center gap-1.5 font-extrabold text-[#F87171] mr-1.5">
                  <Droplet size={15} className="fill-[#EF4444] text-[#EF4444]" />
                  {card.title}
                </span>
                {card.text}
              </p>
            </div>
          ))}

          <div className="pt-8 text-center">
            <h2 className="text-2xl sm:text-3xl font-black text-[#FACC15] leading-snug">
              Listen, My Friend... When Your Blood Sugar Is Struggling, One of These Two Things Can
              Happen...
            </h2>
          </div>

          <div className="space-y-4 pt-2">
            <div className="bg-[#2D1D1A] border border-white/10 rounded-xl p-5 flex items-start gap-3">
              <XSquare className="text-[#22C55E] shrink-0 mt-0.5" size={20} />
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                Metabolic imbalance rarely causes sharp pain right away. It can quietly drain your
                energy, affect your cravings, and strain your body over time before you realize how
                much it has progressed.
              </p>
            </div>

            <div className="bg-[#2D1D1A] border border-white/10 rounded-xl p-5 flex items-start gap-3">
              <XSquare className="text-[#22C55E] shrink-0 mt-0.5" size={20} />
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                <span className="font-extrabold text-[#F87171]">OR</span> You wait until a checkup
                shows elevated readings that require major lifestyle adjustments.
              </p>
            </div>
          </div>

          <div className="pt-8 text-center space-y-4">
            <h3 className="text-xl sm:text-2xl font-black uppercase text-[#F87171] leading-snug">
              IGNORING BLOOD SUGAR &amp; METABOLIC STRAIN IS RISKY, AND WE DON’T WANT YOU TO GO
              THROUGH THAT PAIN...
            </h3>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Taking consistent action with smart nutrition, daily activity, and quality
              supplementation helps support long-term balance.
            </p>
            <p className="text-lg sm:text-xl font-black text-white pt-2">
              You Could Face Long-Term Health Stress...
            </p>
            <p className="text-xl sm:text-3xl font-black uppercase text-white leading-tight pt-2">
              WITH CONSISTENT USE OF NATURE’S FIELD BERBERINE 500MG, YOU WILL SUPPORT:
            </p>

            <div className="grid sm:grid-cols-2 gap-3 text-left pt-4">
              {[
                'Healthy Blood Sugar & Glucose Metabolism',
                'Better Insulin Sensitivity & Craving Control',
                'Healthy Cholesterol & Lipid Balance',
                'Steady Energy Throughout the Day',
                'Healthy Weight & Metabolic Function',
                'Digestive & Gut Wellness',
              ].map((benefit) => (
                <div
                  key={benefit}
                  className="bg-[#2D1D1A] border border-amber-500/30 rounded-xl px-4 py-3.5 flex items-center gap-3"
                >
                  <CheckCircle2 className="text-[#FACC15] shrink-0" size={20} />
                  <span className="text-sm sm:text-base font-bold text-white">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. DARK GREEN "HOW?" TRANSITION SECTION */}
      <section className="bg-[#093119] text-white py-14 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-base sm:text-xl font-medium text-gray-100">
            You can support your blood sugar &amp; metabolism
          </p>
          <h2 className="text-5xl sm:text-7xl font-black text-[#EAB308] my-3 tracking-tight">
            HOW?
          </h2>
          <p className="text-lg sm:text-xl font-extrabold">Just One Way... 👇👇</p>
          <p className="mt-4 text-2xl sm:text-4xl font-black uppercase leading-tight">
            The Complete Daily Berberine 500mg Support Routine
          </p>


          <div className="mt-9 bg-white text-[#093119] rounded-3xl p-5 sm:p-8 shadow-xl max-w-2xl mx-auto">
            <div className="bg-[#F8F6F0] rounded-2xl p-5">
              <img
                src={berberine.image}
                alt={berberine.name}
                className="w-full h-64 sm:h-80 object-contain"
              />
            </div>

            <p className="text-[#15803D] text-xs font-black uppercase tracking-widest mt-6">
              Nature’s Field
            </p>

            <h3 className="text-2xl sm:text-3xl font-black mt-2">
              Berberine 500mg
            </h3>

            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-3">
              Explore Nature’s Field Berberine 500mg and review the available
              package options. Always check the product label and speak with
              a qualified healthcare professional if you have questions about
              whether this supplement is suitable for you.
            </p>

            <button
              type="button"
              onClick={handleScrollToOrderForm}
              className="mt-6 w-full bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] font-black uppercase py-4 px-6 rounded-xl shadow-md transition"
            >
              I WANT THIS NOW — ORDER HERE
            </button>
          </div>

        </div>
      </section>


      {/* WHY CHOOSE THIS PRODUCT */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#15803D]">
              Product details
            </p>
            <h2 className="text-2xl sm:text-4xl font-black text-[#093119] mt-3">
              Why Consider Nature’s Field Berberine 500mg?
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-7 mt-4 max-w-2xl mx-auto">
              Make an informed choice by checking the product strength,
              packaging, ingredients and manufacturer’s directions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center mt-9">
            <div className="bg-[#F8F6F0] rounded-3xl p-5">
              <img
                src="/images/berberine/berberine-benefits.jpg"
                alt="Nature’s Field Berberine 500mg product information"
                className="w-full h-80 object-contain rounded-2xl"
                onError={(e) => {
                  e.currentTarget.src = berberine.image;
                }}
              />
            </div>

            <div>
              <h3 className="text-xl sm:text-2xl font-black text-[#093119]">
                What to look for before ordering
              </h3>

              <div className="space-y-4 mt-6">
                {[
                  'Check the stated 500mg product strength.',
                  'Review the ingredients on the original label.',
                  'Read the manufacturer’s directions and warnings.',
                  'Choose the package quantity that suits your needs.',
                  'Ask questions before submitting your order.',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      size={20}
                      className="text-[#15803D] shrink-0 mt-0.5"
                    />
                    <p className="text-sm sm:text-base text-gray-700 leading-6">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleScrollToOrderForm}
                className="mt-8 w-full sm:w-auto bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] font-black uppercase px-8 py-4 rounded-full shadow transition"
              >
                ORDER NOW
              </button>
            </div>
          </div>
        </div>
      </section>


      {/* 8. "<<<More Testimonials From Our Customers>>>" QUOTE CARDS */}
      <section className="bg-[#FEF8E7] py-14 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-center text-2xl sm:text-4xl font-black text-[#093119] leading-tight">
            &lt;&lt;&lt;More Testimonials From
            <span className="block">Our Customers&gt;&gt;&gt;</span>
          </h2>

          <div className="mt-8 space-y-6">
            <div className="bg-white border-2 border-[#EAB308] rounded-xl p-6 sm:p-8 shadow-sm">
              <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                “I had been struggling with afternoon tiredness, heavy cravings, and worry over my
                checkup numbers for months. Adjusting my meals and taking{' '}
                <strong className="font-extrabold text-black">
                  Nature’s Field Berberine 500mg consistently
                </strong>{' '}
                helped me feel much steadier and more energetic week after week. I’m genuinely glad
                I took action early.”
              </p>
              <div className="border-t border-dashed border-amber-300 mt-5 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-gray-800">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-[#16A34A] text-white inline-flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Chief Biodun A., Verified Buyer</span>
                </span>
                <span className="text-[#EAB308] tracking-wider">★★★★★</span>
              </div>
            </div>

            <div className="bg-white border-2 border-[#EAB308] rounded-xl p-6 sm:p-8 shadow-sm">
              <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                “I wanted something reliable to support my daily blood sugar and wellness routine
                alongside my diet. After staying consistent with Nature’s Field Berberine 500mg, my
                energy feels much better and I don’t get those heavy sluggish crashes anymore. Very
                satisfied with the service and fast delivery.”
              </p>
              <div className="border-t border-dashed border-amber-300 mt-5 pt-4 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold text-gray-800">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded bg-[#16A34A] text-white inline-flex items-center justify-center">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span>Mrs. Ngozi K., Verified Buyer</span>
                </span>
                <span className="text-[#EAB308] tracking-wider">★★★★★</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. DARK GREEN SPECIAL OFFER + 3-COLUMN PACKAGE CARDS */}
      <section id="packages" className="bg-[#092C18] text-white py-14 px-4">
        <div className="max-w-5xl mx-auto">
          
          {/* Special Offer Header & Bottle */}
          
          <div className="max-w-xl mx-auto text-center flex flex-col items-center">
            <p className="text-[#EAB308] font-extrabold text-xs uppercase tracking-[0.2em]">
              GET YOUR BERBERINE
            </p>

            <h2 className="mt-2 text-2xl sm:text-4xl font-black text-white">
              Get Nature’s Field Berberine 500mg Today!
            </h2>

            <div className="mt-6 bg-white p-3 rounded-2xl shadow-xl w-44 sm:w-52">
              <img
                src="/images/berberine/berberine-500mg.png"
                alt={berberine.name}
                className="w-full h-44 sm:h-52 object-contain"
              />
            </div>

            <p className="mt-6 text-sm sm:text-lg text-gray-100 leading-relaxed">
              Get one bottle of {berberine.shortName} for just{' '}
              <span className="text-[#FACC15] font-extrabold">
                {formatPrice(singlePkg.price)}!
              </span>
            </p>

            <div className="mt-5 w-full space-y-2.5 text-sm sm:text-base font-extrabold">
              <div className="bg-white/10 rounded-lg py-3 px-4">
                Price: {' '}
                <span className="text-[#FACC15]">
                  {formatPrice(singlePkg.price)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => handleSelectPackageAndScroll(singlePkg.id)}
                className="w-full bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] font-black py-3.5 px-6 rounded-lg shadow-lg transition cursor-pointer"
              >
                ORDER NOW – {formatPrice(singlePkg.price)}
              </button>
            </div>

            {/* Trust Strip */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-gray-200">
              <span className="inline-flex items-center gap-1.5">
                <Truck size={15} className="text-[#EAB308]" /> Fast Delivery
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CreditCard size={15} className="text-[#EAB308]" /> Easy Ordering
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} className="text-[#EAB308]" /> Quality Assured
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Award size={15} className="text-[#EAB308]" /> Nature’s Field 500mg
              </span>
            </div>
          </div>


          {/* 4-Column Pricing Cards */}
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch text-[#111827]">
            {[
              {
                pkg: singlePkg,
                badge: 'STARTER PACK',
                badgeStyle: 'border border-[#15803D] text-[#15803D] bg-white',
                cardStyle: 'bg-white border-2 border-[#22C55E]',
                btnStyle:
                  'border-2 border-[#092C18] text-[#092C18] hover:bg-[#092C18] hover:text-white bg-white',
              },
              {
                pkg: doublePkg,
                badge: 'RECOMMENDED',
                badgeStyle: 'bg-[#15803D] text-white',
                cardStyle: 'bg-white border-2 border-[#22C55E] shadow-xl',
                btnStyle: 'bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] shadow-md',
              },
              {
                pkg: triplePkg,
                badge: '3-BOTTLE PACK',
                badgeStyle: 'bg-[#0D3B20] text-white',
                cardStyle: 'bg-white border-2 border-[#15803D]',
                btnStyle: 'bg-[#15803D] hover:bg-[#093119] text-white shadow-md',
              },
              {
                pkg: familyPkg,
                badge: 'BEST VALUE',
                badgeStyle: 'bg-[#EAB308] text-[#092C18]',
                cardStyle: 'bg-[#FFFDF5] border-2 border-[#EAB308]',
                btnStyle: 'bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] shadow-md',
              },
            ].filter(({ pkg }) => pkg).map(({ pkg, badge, badgeStyle, cardStyle, btnStyle }) => (
              <div
                key={pkg.id}
                className={`${cardStyle} rounded-2xl p-5 sm:p-6 flex flex-col items-center text-center`}
              >
                <span
                  className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${badgeStyle}`}
                >
                  {badge}
                </span>

                <h3 className="mt-4 text-xl sm:text-2xl font-black text-[#092C18]">
                  {pkg.name}
                </h3>

                <p className="mt-3 text-2xl sm:text-3xl font-black text-[#15803D]">
                  {formatPrice(pkg.price)}
                </p>

                <p className="text-xs text-gray-500 mt-2">
                  {formatPrice(Math.round(pkg.price / pkg.quantity))} per bottle
                </p>

                <ul className="mt-6 pt-5 border-t border-gray-100 w-full text-left space-y-3 text-xs sm:text-sm text-gray-700 font-medium flex-1">
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-[#15803D] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>
                      {pkg.quantity} {pkg.quantity === 1 ? 'Bottle' : 'Bottles'} of {berberine.name}
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-[#15803D] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>500mg Supplement Strength</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-[#15803D] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Priority Order Processing</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check size={16} className="text-[#15803D] shrink-0 mt-0.5" strokeWidth={3} />
                    <span>Direct Customer Support</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectPackageAndScroll(pkg.id)}
                  className={`mt-7 w-full py-3.5 px-4 rounded-lg font-black uppercase text-xs tracking-wide transition cursor-pointer ${btnStyle}`}
                >
                  ORDER NOW
                </button>
              </div>
            ))}
          </div>


          <div className="mt-8 border border-dashed border-white/30 rounded-xl py-3.5 px-5 text-center text-xs sm:text-sm text-gray-200">
            Looking for a longer supply? We recommend the 2 Bottles or 4 Bottles package for
            consistent daily use.
          </div>
        </div>
      </section>

      {/* 10. BONUSES & STOCK SCARCITY BOX */}
      <section className="bg-white py-14 px-4">
        <div className="max-w-2xl mx-auto flex flex-col items-center">
          <div className="w-full bg-[#FFFBEB] border border-[#F59E0B] rounded-2xl p-6 sm:p-8 text-center shadow-sm">
            <h2 className="text-xl sm:text-2xl font-black uppercase text-[#092C18] leading-snug">
              HERE’S EVERYTHING YOU GET WHEN YOU ORDER TODAY:
            </h2>
            <p className="mt-2 text-sm sm:text-base font-extrabold text-[#DC2626]">
              Special Bundle Value — When You Order Today!
            </p>

            <button
              type="button"
              onClick={() => handleSelectPackageAndScroll(selectedPkgId)}
              className="mt-5 bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] font-black text-xs sm:text-sm uppercase px-7 py-3.5 rounded-full shadow transition cursor-pointer"
            >
              YES! I WANT THIS PACKAGE — ORDER NOW
            </button>

            <ul className="mt-6 text-left divide-y divide-amber-200/80 text-xs sm:text-sm font-semibold text-gray-800">
              <li className="py-3 flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                <span>Your {berberine.name} Package</span>
              </li>
              <li className="py-3 flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                <span>Daily Blood Sugar &amp; Meal Routine Guide</span>
              </li>
              <li className="py-3 flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                <span>Order Confirmation &amp; Delivery Updates</span>
              </li>
              <li className="py-3 flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                <span>Nationwide Dispatch Across Nigeria</span>
              </li>
              <li className="py-3 flex items-center gap-2.5">
                <CheckCircle2 size={18} className="text-[#16A34A] shrink-0" />
                <span>Responsive Customer Support Team</span>
              </li>
            </ul>
          </div>

          <div className="mt-6 w-full bg-[#FEF2F2] border border-dashed border-[#EF4444] rounded-xl p-5 sm:p-6 text-xs sm:text-sm text-gray-800 leading-relaxed space-y-3">
            <p>
              Because demand for Nature’s Field Berberine 500mg moves quickly, stock on our current
              batch is limited.
            </p>
            <p>
              If you want to start right away, select your preferred package below and complete the
              order form while stock is available.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleSelectPackageAndScroll(selectedPkgId)}
            className="mt-6 bg-[#EAB308] hover:bg-[#CA8A04] text-[#092C18] font-black text-sm sm:text-base uppercase px-9 py-4 rounded-full shadow-lg transition cursor-pointer"
          >
            I WANT IT NOW
          </button>
        </div>
      </section>

      {/* 11. "How It Works — 4 Simple Steps" */}
      <section className="bg-[#F2FBF5] py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl sm:text-4xl font-black text-[#092C18]">
            How It Works — 4 Simple Steps
          </h2>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                step: 'STEP 1',
                title: 'Choose Your Pack & Fill the Form',
                desc: 'Pick your package and fill out the order form below.',
              },
              {
                step: 'STEP 2',
                title: 'We Confirm Your Order',
                desc: 'Our team reaches out to confirm your order and delivery details.',
              },
              {
                step: 'STEP 3',
                title: 'Dispatch & Delivery',
                desc: 'Your Berberine 500mg package is dispatched for delivery.',
              },
              {
                step: 'STEP 4',
                title: 'Receive & Follow Label',
                desc: 'Receive your package and follow the directions on the product label.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-emerald-100 rounded-xl p-6 text-center shadow-sm flex flex-col items-center"
              >
                <span className="bg-[#15803D] text-white text-[11px] font-black uppercase tracking-wider px-4 py-1 rounded-full">
                  {item.step}
                </span>
                <h3 className="mt-4 font-extrabold text-base sm:text-lg text-[#092C18]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER ORDER ASSURANCE */}
      <section className="bg-[#F2FBF5] py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-center text-2xl sm:text-3xl font-black text-[#092C18]">
            Order With Clear Information
          </h2>

          <div className="grid sm:grid-cols-3 gap-4 mt-8">
            {[
              {
                icon: <ShieldCheck size={27} />,
                title: 'Product Information',
                text: 'Review the product details and original packaging before ordering.',
              },
              {
                icon: <Truck size={27} />,
                title: 'Delivery Confirmation',
                text: 'Your delivery details will be confirmed with you after submitting your order.',
              },
              {
                icon: <MessageCircle size={27} />,
                title: 'Customer Support',
                text: 'Provide a reachable phone or WhatsApp number for order communication.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-emerald-100 p-6 text-center"
              >
                <div className="text-[#15803D] flex justify-center">{item.icon}</div>
                <h3 className="font-black text-[#092C18] mt-4">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-6 mt-2">
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-gray-500 mt-6">
            Delivery availability, charges and timelines should be confirmed
            with the seller before an order is accepted.
          </p>
        </div>
      </section>



      {/* 12. ORDER FORM SECTION ("Fill This Form To Order...") */}
      <section id="order-form" className="bg-white py-14 px-4">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-6">
            <span className="inline-block bg-[#EAB308] text-[#092C18] font-black text-xs uppercase px-4 py-1.5 rounded-md shadow-sm">
              QUALITY ASSURED ORDER
            </span>
            <h2 className="mt-4 text-2xl sm:text-4xl font-black text-[#DC2626]">
              Fill This Form To Order {berberine.shortName} Now
            </h2>
          </div>

          <div className="bg-[#0D3B20] text-white rounded-xl p-4 text-center text-xs sm:text-sm font-bold leading-relaxed mb-7 shadow">
            Please be sure you are <span className="text-[#FACC15]">FULLY ready</span> for the
            package &amp; available to receive delivery because stock is limited.
          </div>

          <form onSubmit={handleOrderSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                FULL NAME <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                name="fullName"
                required
                value={formData.fullName}
                onChange={handleFormChange}
                placeholder="Enter your full name"
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                EMAIL
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleFormChange}
                placeholder="Enter your email address (optional)"
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                PHONE NUMBER <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleFormChange}
                placeholder="e.g. 08012345678"
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                FULL ADDRESS <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                name="address"
                required
                value={formData.address}
                onChange={handleFormChange}
                placeholder="Street name, house number, landmark"
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                STATE <span className="text-[#DC2626]">*</span>
              </label>
              <select
                name="state"
                required
                value={formData.state}
                onChange={handleFormChange}
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              >
                <option value="">Select state...</option>
                {NIGERIAN_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                CITY <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                name="city"
                required
                value={formData.city}
                onChange={handleFormChange}
                placeholder="Enter your city / town"
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                WHATSAPP NUMBER <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="tel"
                name="whatsapp"
                required
                value={formData.whatsapp}
                onChange={handleFormChange}
                placeholder="e.g. 08012345678"
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wide text-[#092C18] mb-1.5">
                ARE YOU READY TO RECEIVE THE PRODUCT WITHIN 24 – 72 HOURS
              </label>
              <input
                type="text"
                name="ready24To72h"
                value={formData.ready24To72h}
                onChange={handleFormChange}
                className="w-full border border-[#15803D] rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#15803D]"
              />
            </div>

            {/* Package Radio Selector */}
            <div className="space-y-3 pt-2">
              {berberine.packages.map((pkg) => {
                const isChecked = selectedPkgId === pkg.id;
                return (
                  <label
                    key={pkg.id}
                    className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition ${
                      isChecked
                        ? 'border-[#EAB308] bg-[#FFFBEB] shadow-sm'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <input
                      type="radio"
                      name="packageOption"
                      value={pkg.id}
                      checked={isChecked}
                      onChange={() => setSelectedPkgId(pkg.id)}
                      className="mt-1 accent-[#2563EB] w-4 h-4"
                    />
                    <div>
                      <p className="font-black text-xs sm:text-sm uppercase text-[#092C18]">
                        {pkg.name.toUpperCase()} OF {berberine.name.toUpperCase()}{' '}
                        {pkg.label ? `(${pkg.label})` : ''}
                      </p>
                      <p className="font-extrabold text-xs sm:text-sm text-gray-800 mt-0.5">
                        {formatPrice(pkg.price)}
                      </p>
                    </div>
                  </label>
                );
              })}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-4 w-full bg-[#EAB308] hover:bg-[#CA8A04] disabled:opacity-60 disabled:cursor-not-allowed text-[#092C18] font-black uppercase text-sm sm:text-base py-4 rounded-lg shadow-md transition cursor-pointer"
            >
              {isSubmitting ? 'SUBMITTING YOUR ORDER...' : 'SUBMIT ORDER'}
            </button>
          </form>
        </div>
      </section>

      {/* 13. FAQs */}
      <section id="faq" className="bg-white pb-14 px-4">
        <div className="max-w-3xl mx-auto space-y-3">
          {allFaqs.map((faq, index) => (
            <div
              key={faq.question}
              className="border border-emerald-200/80 rounded-xl overflow-hidden bg-[#F4FAF6]"
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                className="w-full flex items-center justify-between gap-4 text-left px-5 py-4 font-extrabold text-sm sm:text-base text-[#092C18] cursor-pointer"
                aria-expanded={openFaq === index}
              >
                <span>
                  <span className="mr-2 font-black">{openFaq === index ? '−' : '+'}</span>
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-[#092C18] transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openFaq === index && (
                <div className="px-5 pb-4 text-gray-700 text-xs sm:text-sm leading-relaxed border-t border-emerald-100 pt-3 bg-white">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 14. FOOTER (Matches Dark Green Meta Disclaimer Footer) */}
      <footer className="bg-[#092C18] text-gray-300 py-10 px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-3 text-xs leading-relaxed">
          <div className="flex items-center justify-center gap-3 font-semibold text-gray-200">
            <a href="#top" className="hover:text-[#EAB308] transition">
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#top" className="hover:text-[#EAB308] transition">
              Terms &amp; Conditions
            </a>
          </div>

          <p className="font-semibold text-gray-200">
            © {new Date().getFullYear()} {berberine.name}
          </p>

          <p className="text-gray-400 max-w-2xl mx-auto">
            This site is not a part of the Facebook website or Meta Platforms, Inc. Additionally,
            this site is not endorsed by Facebook in any way. FACEBOOK is a trademark of Meta
            Platforms, Inc.
          </p>

          <p className="text-gray-400">
            Results may vary from person to person due to differences in individual body type and
            lifestyle. Always follow the product label and consult a healthcare professional.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default Berberine;