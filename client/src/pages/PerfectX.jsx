import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Check,
  CheckCheck,
  ShieldCheck,
  Truck,
  MessageCircle,
  ChevronDown,
  ArrowRight,
  AlertCircle,
  XCircle,
  Play,
  Star,
  Clock,
  Award,
  Flame,
  Package,
  CheckCircle2,
} from 'lucide-react';
import emailjs from '@emailjs/browser';

import perfectX from '../data/perfectX';

const WHATSAPP_PROOFS = [
  {
    id: 1,
    sender: 'Mrs. Funke A. (Ikeja, Lagos)',
    time: '10:27 AM',
    replyTime: '10:30 AM',
    message:
      'Good morning sir. I just want to thank you for this PerfectX cream! You will not believe that within 10 days of massaging it on my swollen knee, I climbed my staircase yesterday without holding the rail.',
    reply: 'Amazing news ma! Keep applying morning and night for full recovery 🙌',
    tag: 'Knee & Staircase Relief',
  },
  {
    id: 2,
    sender: 'Engr. Chukwuma O. (Abuja)',
    time: '1:14 PM',
    replyTime: '1:16 PM',
    message:
      'God bless whoever formulated PerfectX. After 4 years of lower back stiffness and waist pain from long driving, I slept straight through the night without waking up in pain. Please send 2 more tubs for my father.',
    reply: 'Thank you for trusting us sir! Dispatching your 2-pack order today.',
    tag: 'Chronic Waist & Back Pain',
  },
  {
    id: 3,
    sender: 'Alhaji Musa B. (Kano)',
    time: '4:42 PM',
    replyTime: '4:45 PM',
    message:
      'My wife could barely fold her fingers in the morning because of arthritis stiffness. Just 2 weeks on the Double Pack and the swelling has gone down completely. Delivery to Kano was super fast too!',
    reply: 'Alhamdulillah! So glad Madam is feeling much better sir.',
    tag: 'Joint Swelling & Stiffness',
  },
];

const SYMPTOMS_LIST = [
  'Sharp pain or cracking sounds in your knees when standing up or climbing stairs',
  'Persistent lower back or waist stiffness that makes bending difficult',
  'Swollen, warm, or tender joints in your fingers, wrists, ankles, or shoulders',
  'Morning body stiffness that takes 30+ minutes to loosen up',
  'Painkillers and balms that only mask the pain for 2 hours before it returns',
  'Numbness, tingling, or heaviness in your legs after standing or walking',
  'Difficulty sleeping comfortably on your side due to hip or shoulder ache',
  'Fear of losing your mobility or becoming dependent on walking sticks',
];

const PerfectX = () => {
  const navigate = useNavigate();

  const [selectedPackage, setSelectedPackage] = useState('double');
  const [openFaq, setOpenFaq] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsapp: '',
    address: '',
    state: '',
    city: '',
  });

  const currentPackage = perfectX.packages.find(
    (item) => item.id === selectedPackage
  );

  const formatPrice = (price) =>
    `₦${Number(price).toLocaleString('en-NG')}`;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const scrollToOrder = () => {
    document.getElementById('perfectx-order')?.scrollIntoView({
      behavior: 'smooth',
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!currentPackage) {
      setError('Please select a package.');
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/api/orders`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            product: 'perfectx',
            packageId: selectedPackage,
            customerName: formData.fullName,
            customerEmail: formData.email,
            customerPhone: formData.phone,
            customerWhatsApp: formData.whatsapp,
            address: formData.address,
            state: formData.state,
            city: formData.city,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to submit your order.');
      }

      const emailParams = {
        order_reference: data.orderReference,
        product_name: perfectX.name,
        package_name: currentPackage.name,
        quantity: currentPackage.quantity,
        price: formatPrice(currentPackage.price),
        full_name: formData.fullName,
        customer_email: formData.email || 'Not provided',
        phone: formData.phone,
        whatsapp: formData.whatsapp,
        address: formData.address,
        city: formData.city,
        state: formData.state,
      };

      try {
        await emailjs.send(
          'service_q6jei58',
          'template_z0p0t4f',
          emailParams,
          'j4rEUd5nIitCcMjN_'
        );
      } catch (emailError) {
        console.error('Email notification failed:', emailError);
      }

      navigate('/success', {
        state: {
          orderReference: data.orderReference,
          whatsappUrl: data.whatsappUrl,
          productName: perfectX.name,
          packageName: currentPackage.name,
          price: currentPackage.price,
        },
      });
    } catch (err) {
      console.error('PerfectX order error:', err);
      setError(
        err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A] selection:bg-[#0D9488] selection:text-white">
      {/* 1. STICKY TOP URGENCY BAR (Like Reference Top Bar) */}
      <header className="sticky top-0 z-50 border-b-2 border-[#F59E0B] bg-[#0B192C] px-4 py-3 shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <p className="text-xs font-extrabold uppercase tracking-wide text-[#FBBF24] sm:text-sm md:text-base">
            FINALLY! A DEEP-PENETRATING THERAPY CREAM THAT RELIEVES STUBBORN JOINT &amp; BONE PAIN!!
          </p>
          <button
            onClick={scrollToOrder}
            className="shrink-0 rounded-full bg-[#F59E0B] px-5 py-2 text-xs font-black uppercase tracking-wider text-[#0B192C] shadow-md transition hover:scale-105 hover:bg-[#FBBF24] sm:px-6 sm:py-2.5 sm:text-sm"
          >
            ORDER NOW
          </button>
        </div>
      </header>

      {/* 2. DIRECT-RESPONSE HERO SECTION WITH FRAMED HOOK */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white px-4 pb-16 pt-10 md:pt-14">
        <div className="mx-auto max-w-5xl">
          {/* Framed High-Contrast Headline Box */}
          <div className="mx-auto max-w-4xl border-[3px] border-[#0B192C] bg-white p-6 text-center shadow-[8px_8px_0px_#0D9488] sm:p-10">
            <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-[#FEF3C7] px-4 py-1 text-xs font-black uppercase tracking-widest text-[#B45309]">
              <Flame size={14} /> Urgent Health Notice For Adults 35+
            </span>

            <h1 className="text-2xl font-black uppercase leading-tight tracking-tight text-[#0B192C] sm:text-4xl md:text-[42px]">
              YOU THINK IT IS JUST &ldquo;OLD AGE&rdquo;, STRESS, OR TIREDNESS WHEN{' '}
              <span className="text-[#E11D48]">
                DEEP JOINT &amp; CARTILAGE INFLAMMATION IS THE REAL PROBLEM!
              </span>
            </h1>
          </div>

          {/* Sub-headline */}
          <p className="mx-auto mt-7 max-w-3xl text-center text-base font-semibold leading-relaxed text-[#334155] sm:text-xl">
            This Fast-Absorbing <strong className="text-[#0D9488]">PerfectX Joint &amp; Bone Therapy Formula</strong> penetrates deep beneath the skin to soothe stiff knees, waist pain, swollen ankles, and arthritis discomfort—without harsh stomach-damaging pills.
          </p>

          {/* Split Product Spotlight & Social Proof */}
          <div className="mt-10 grid items-center gap-8 rounded-3xl border border-[#CBD5E1] bg-white p-6 shadow-xl sm:p-10 md:grid-cols-2">
            {/* Left: Product Image Frame */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -left-3 -top-3 z-10 rounded-xl bg-[#E11D48] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white shadow-md">
                Best Seller 2026
              </div>

              <div className="flex aspect-square items-center justify-center overflow-hidden rounded-2xl border-2 border-[#0D9488]/30 bg-gradient-to-br from-[#F0FDFA] to-[#E0F2FE] p-6">
                <img
                  src={perfectX.image}
                  alt={perfectX.name}
                  className="h-full max-h-[340px] w-full object-contain drop-shadow-xl transition duration-300 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>

              <div className="mt-4 flex items-center justify-center gap-1 text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
                <span className="ml-2 text-xs font-bold text-[#475569]">
                  4.9/5 Rating (1,420+ Verified Buyers)
                </span>
              </div>
            </div>

            {/* Right: Proof Banners & Primary CTA */}
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#0B192C] p-5 text-center text-white shadow-md">
                <p className="text-sm font-bold leading-snug sm:text-base">
                  Our Newly Improved Deep-Penetrating Therapy Cream is currently trusted by over{' '}
                  <span className="text-[#2DD4BF]">4,890+ Nigerians</span> for daily joint &amp; bone comfort.
                </p>
              </div>

              <div className="rounded-2xl border-2 border-[#0D9488] bg-[#F0FDFA] p-4 text-center">
                <p className="text-xs font-black uppercase tracking-wider text-[#0F766E] sm:text-sm">
                  ✓ Pay On Delivery Available Nationwide &nbsp;|&nbsp; ✓ Fast 24–48hr Dispatch
                </p>
              </div>

              <ul className="space-y-2.5 pt-1 text-sm font-semibold text-[#1E293B]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
                    <Check size={13} />
                  </span>
                  Targets knees, lower back, neck, shoulders, wrists &amp; ankles
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
                    <Check size={13} />
                  </span>
                  Non-greasy, soothing botanical &amp; glucosamine-enriched formula
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#0D9488] text-white">
                    <Check size={13} />
                  </span>
                  Helps restore flexibility so you can walk, bend, and sleep freely
                </li>
              </ul>

              <div className="pt-3">
                <button
                  onClick={scrollToOrder}
                  className="flex w-full items-center justify-center gap-3 rounded-full bg-[#F59E0B] px-8 py-4 text-base font-black uppercase tracking-wide text-[#0B192C] shadow-lg shadow-[#F59E0B]/30 transition hover:-translate-y-0.5 hover:bg-[#FBBF24] sm:text-lg"
                >
                  I WANT THIS NOW — ORDER HERE
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHATSAPP SCREENSHOT TESTIMONIALS SECTION (Like Reference Screenshots 3 & 4) */}
      <section className="bg-[#F1F5F9] px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-10 max-w-2xl rounded-2xl bg-[#0D9488] px-6 py-4 text-center text-white shadow-lg">
            <h2 className="text-lg font-black uppercase tracking-wide sm:text-2xl">
              SEE SOME OF OUR REAL WHATSAPP TESTIMONIALS 👇
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {WHATSAPP_PROOFS.map((chat) => (
              <div
                key={chat.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#0B192C] bg-[#0B141A] shadow-xl"
              >
                {/* WhatsApp Top Header */}
                <div className="flex items-center justify-between bg-[#202C33] px-4 py-3 text-white">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0D9488] text-xs font-black">
                      {chat.sender.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold leading-tight">{chat.sender}</p>
                      <p className="text-[11px] text-[#25D366]">online</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#0D9488]/20 px-2.5 py-0.5 text-[10px] font-bold text-[#2DD4BF]">
                    Verified
                  </span>
                </div>

                {/* WhatsApp Chat Body */}
                <div className="flex-1 space-y-3 bg-[#0B141A] p-4 text-xs leading-relaxed">
                  <div className="inline-block rounded-lg bg-[#182229] px-2.5 py-1 text-[10px] font-semibold text-[#8696A0]">
                    {chat.tag}
                  </div>

                  {/* Incoming Customer Bubble */}
                  <div className="max-w-[90%] rounded-2xl rounded-tl-none bg-[#202C33] p-3.5 text-[#E9EDEF] shadow">
                    <p>{chat.message}</p>
                    <p className="mt-1.5 text-right text-[10px] text-[#8696A0]">
                      {chat.time}
                    </p>
                  </div>

                  {/* Outgoing Store Reply */}
                  <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-none bg-[#005C4B] p-3 text-[#E9EDEF] shadow">
                    <p>{chat.reply}</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-[#8696A0]">
                      <span>{chat.replyTime}</span>
                      <CheckCheck size={13} className="text-[#53BDEB]" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Video / Celebrity & Customer Proof Strip */}
          <div className="mt-12 rounded-3xl border border-[#CBD5E1] bg-white p-6 shadow-lg sm:p-8">
            <div className="mb-6 text-center">
              <span className="inline-block rounded-full bg-[#0B192C] px-5 py-2 text-xs font-black uppercase tracking-widest text-[#FBBF24]">
                HEAR WHAT USERS ARE SAYING ABOUT PERFECTX 👇
              </span>
            </div>

            <div className="mx-auto flex aspect-video max-w-3xl flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#0D9488] bg-[#0B192C] p-6 text-center text-white">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F59E0B] text-[#0B192C] shadow-lg">
                <Play size={30} fill="currentColor" />
              </div>
              <h3 className="text-lg font-black sm:text-xl">
                PerfectX Product &amp; Customer Video Demonstration
              </h3>
              <p className="mt-2 max-w-md text-xs text-slate-300 sm:text-sm">
                Embed your YouTube or MP4 demonstration video here so visitors can watch how fast PerfectX absorbs into stiff joints.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SYMPTOMS CHECKLIST (Like Reference Screenshot 5) */}
      <section className="bg-white px-4 py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center text-2xl font-black text-[#0B192C] sm:text-4xl">
            Do you experience any of these?
          </h2>

          <div className="mt-8 rounded-3xl border-2 border-[#FECDD3] bg-[#FFF1F2] p-6 shadow-sm sm:p-10">
            <div className="grid gap-4 sm:grid-cols-2">
              {SYMPTOMS_LIST.map((symptom, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <AlertCircle
                    size={20}
                    className="mt-0.5 shrink-0 text-[#E11D48]"
                  />
                  <p className="text-sm font-semibold leading-snug text-[#1E293B]">
                    {symptom}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Warning Callout Box */}
          <div className="mt-6 rounded-2xl border-2 border-[#E11D48] bg-white p-6 text-center shadow-md">
            <p className="text-base font-extrabold leading-relaxed text-[#9F1239] sm:text-lg">
              These are not random signs. These are warning signals that your joints and cartilage are wearing down, inflamed, and crying out for targeted support!
            </p>
          </div>
        </div>
      </section>

      {/* 5. REAL TRANSFORMATION & CASE STUDY SPOTLIGHT (Like Reference Screenshots 6 & 7) */}
      <section className="bg-[#F8FAFC] px-4 py-16">
        <div className="mx-auto max-w-5xl space-y-10">
          {/* Before / After Visual Comparison Card */}
          <div className="overflow-hidden rounded-3xl border-2 border-[#0B192C] bg-white shadow-xl">
            <div className="bg-[#0B192C] py-4 text-center">
              <h2 className="text-2xl font-black uppercase tracking-wider text-white sm:text-3xl">
                REAL TRANSFORMATION.
              </h2>
            </div>

            <div className="grid sm:grid-cols-2">
              {/* BEFORE */}
              <div className="border-b border-[#E2E8F0] p-6 sm:border-b-0 sm:border-r">
                <span className="inline-block rounded bg-[#E11D48] px-4 py-1 text-xs font-black uppercase tracking-widest text-white">
                  BEFORE PERFECTX
                </span>
                <div className="mt-4 flex aspect-[4/3] flex-col items-center justify-center rounded-2xl bg-[#FFF1F2] p-6 text-center border border-[#FECDD3]">
                  <XCircle size={40} className="mb-3 text-[#E11D48]" />
                  <p className="font-bold text-[#881337]">
                    Swollen Knees, Morning Stiffness &amp; Painful Walking
                  </p>
                  <p className="mt-2 text-xs text-[#9F1239]">
                    (Swap this box with your customer &ldquo;Before&rdquo; photo in /public/images/)
                  </p>
                </div>
              </div>

              {/* AFTER */}
              <div className="p-6">
                <span className="inline-block rounded bg-[#0D9488] px-4 py-1 text-xs font-black uppercase tracking-widest text-white">
                  AFTER 3 WEEKS OF USE
                </span>
                <div className="mt-4 flex aspect-[4/3] flex-col items-center justify-center rounded-2xl bg-[#F0FDFA] p-6 text-center border border-[#99F6E4]">
                  <Check size={40} className="mb-3 text-[#0D9488]" />
                  <p className="font-bold text-[#115E59]">
                    Active, Pain-Free Movement &amp; Restful Nights
                  </p>
                  <p className="mt-2 text-xs text-[#0F766E]">
                    (Swap this box with your customer &ldquo;After&rdquo; photo in /public/images/)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Featured Customer Banner (Like "Meet Mrs. Ngozi" Banner) */}
          <div className="grid items-center gap-6 rounded-3xl bg-gradient-to-r from-[#0B192C] via-[#132A4A] to-[#0B192C] p-6 text-white shadow-2xl sm:p-10 md:grid-cols-[120px_1fr_120px]">
            <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl bg-white/10 p-2 backdrop-blur">
              <img
                src={perfectX.image}
                alt={perfectX.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="text-center">
              <h3 className="text-2xl font-black text-[#FBBF24] sm:text-3xl">
                Meet Elder &amp; Mrs. Adeyemi
              </h3>
              <p className="mt-3 text-sm font-semibold leading-relaxed text-slate-100 sm:text-lg">
                Retired school principals who struggled with severe knee &amp; waist stiffness for 6 years—until consistently applying{' '}
                <span className="text-[#2DD4BF] underline">PerfectX Therapy Cream</span>{' '}
                helped them walk comfortably and enjoy daily activities again!
              </p>
            </div>

            <div className="mx-auto hidden h-28 w-28 items-center justify-center rounded-2xl bg-white/10 p-2 backdrop-blur md:flex">
              <img
                src={perfectX.image}
                alt={perfectX.name}
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. DARK AGITATION & URGENCY SECTION (Like Reference Screenshots 8 & 9) */}
      <section className="bg-[#0B192C] px-4 py-16 text-white">
        <div className="mx-auto max-w-4xl space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-black uppercase text-[#FB7185] sm:text-3xl">
              IGNORING JOINT PAIN ONLY MAKES IT WORSE OVER TIME...
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
              What starts as a mild ache in your knee, waist, or fingers can quietly progress if you only cover it up with temporary painkillers:
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border-l-4 border-[#E11D48] bg-[#16243B] p-5">
              <p className="text-sm leading-relaxed sm:text-base">
                <strong className="text-[#FB7185]">Cartilage Wear &amp; Bone Friction:</strong>{' '}
                When joint lubrication dries up, bones begin to rub together—causing sharp, agonizing pain every time you stand, bend, or climb stairs.
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#E11D48] bg-[#16243B] p-5">
              <p className="text-sm leading-relaxed sm:text-base">
                <strong className="text-[#FB7185]">Painkiller Side Effects:</strong>{' '}
                Swallowing strong pain tablets every week puts heavy stress on your stomach lining, liver, and kidneys without repairing the affected joint.
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#E11D48] bg-[#16243B] p-5">
              <p className="text-sm leading-relaxed sm:text-base">
                <strong className="text-[#FB7185]">Loss of Independence:</strong>{' '}
                Untreated chronic stiffness slowly robs you of your ability to drive, travel, pray comfortably, or play with your children and grandchildren.
              </p>
            </div>
          </div>

          <div className="pt-6 text-center">
            <p className="text-lg font-extrabold text-[#FBBF24] sm:text-2xl">
              Listen, My Friend... You Don&rsquo;t Have To Live In Daily Pain!
            </p>
            <p className="mt-3 text-sm text-slate-300 sm:text-base">
              With consistent daily application of <strong className="text-white">PerfectX Joint &amp; Bone Therapy Cream</strong>, you give your joints direct, soothing relief right where it hurts most.
            </p>

            <div className="mt-8 rounded-3xl bg-[#0D9488] p-8 text-center shadow-xl">
              <p className="text-sm font-bold uppercase tracking-widest text-[#CCFBF1]">
                Stop Suffering In Silence
              </p>
              <p className="mt-1 text-4xl font-black text-[#FBBF24] sm:text-5xl">
                HOW?
              </p>
              <p className="mt-2 text-sm font-bold text-white">
                Apply PerfectX Directly To The Affected Area Twice Daily 👇
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRODUCT FEATURES & HOW TO USE */}
      <section id="product-details" className="bg-white px-4 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-xs font-black uppercase tracking-widest text-[#0D9488]">
              Why PerfectX Works So Well
            </span>
            <h2 className="mt-2 text-3xl font-black text-[#0B192C] sm:text-4xl">
              Targeted Relief In Every Application
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
              {perfectX.description}
            </p>
          </div>

          {/* 4 Feature Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {perfectX.features.map((feature, index) => (
              <div
                key={index}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 transition hover:-translate-y-1 hover:border-[#0D9488] hover:shadow-lg"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                  <Check size={22} />
                </div>
                <h3 className="font-bold leading-snug text-[#0B192C]">
                  {feature}
                </h3>
              </div>
            ))}
          </div>

          {/* Simple 3-Step Usage Strip */}
          <div className="mt-14 rounded-3xl border border-[#CBD5E1] bg-[#EFF6FF] p-6 sm:p-10">
            <h3 className="text-center text-2xl font-black text-[#0B192C]">
              How To Apply PerfectX For Maximum Results
            </h3>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {perfectX.howToUse.map((step, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0B192C] text-sm font-black text-[#FBBF24]">
                    {index + 1}
                  </span>
                  <p className="text-sm font-semibold leading-relaxed text-[#334155]">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. PACKAGES SELECTION */}


        {/* 8. PACKAGES SELECTION */}
        <section id="perfectx-packages" className="bg-[#F1F5F9] px-4 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl">

                <div className="mb-14 text-center">
                <span className="inline-block rounded-full bg-[#FEF3C7] px-5 py-2 text-xs font-black uppercase tracking-widest text-[#B45309]">
                    Choose Your Package
                </span>

                <h2 className="mt-5 text-3xl font-black text-[#0B192C] sm:text-4xl lg:text-5xl">
                    Get Your PerfectX Today
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#475569] sm:text-base">
                    Select your preferred package below and complete your order
                    using our simple order form.
                </p>
                </div>

                <div className="grid items-stretch gap-8 md:grid-cols-3">

                {perfectX.packages.map((item) => {
                    const isSelected = selectedPackage === item.id;

                    return (
                    <div
                        key={item.id}
                        className={`relative flex flex-col overflow-hidden rounded-[2rem] border-2 transition duration-300 ${
                        isSelected
                            ? 'scale-[1.02] border-[#0D9488] bg-[#0B192C] text-white shadow-2xl shadow-[#0B192C]/20'
                            : 'border-[#CBD5E1] bg-white text-[#0B192C] shadow-lg hover:-translate-y-2 hover:border-[#0D9488] hover:shadow-xl'
                        }`}
                    >
                        {item.label && (
                        <div className="bg-[#F59E0B] px-4 py-3 text-center text-xs font-black uppercase tracking-widest text-[#0B192C]">
                            {item.label}
                        </div>
                        )}

                        <div className="flex flex-1 flex-col p-7 sm:p-9">

                        <div className="mb-7 text-center">
                            <div className={`mx-auto flex h-20 w-20 items-center justify-center rounded-2xl ${
                            isSelected ? 'bg-white/10' : 'bg-[#E0F2FE]'
                            }`}>
                            <Package
                                size={38}
                                className={isSelected ? 'text-[#2DD4BF]' : 'text-[#0D9488]'}
                            />
                            </div>

                            <p className={`mt-6 text-xs font-black uppercase tracking-widest ${
                            isSelected ? 'text-[#2DD4BF]' : 'text-[#0D9488]'
                            }`}>
                            PerfectX Package
                            </p>

                            <h3 className="mt-3 text-3xl font-black sm:text-4xl">
                            {item.name}
                            </h3>

                            <p className={`mt-3 text-sm ${
                            isSelected ? 'text-slate-300' : 'text-[#64748B]'
                            }`}>
                            {item.quantity} {item.quantity === 1 ? 'Tube' : 'Tubes'} of PerfectX Cream
                            </p>
                        </div>

                        <div className={`rounded-2xl p-6 text-center ${
                            isSelected ? 'bg-white/10' : 'bg-[#F1F5F9]'
                        }`}>
                            <p className={`text-xs font-bold uppercase tracking-widest ${
                            isSelected ? 'text-slate-300' : 'text-[#64748B]'
                            }`}>
                            Package Price
                            </p>

                            <p className={`mt-3 text-4xl font-black sm:text-5xl ${
                            isSelected ? 'text-[#FBBF24]' : 'text-[#0B192C]'
                            }`}>
                            {formatPrice(item.price)}
                            </p>
                        </div>

                        <div className="my-7 space-y-4">
                            <div className="flex items-center gap-3">
                            <CheckCircle2
                                size={20}
                                className={isSelected ? 'text-[#2DD4BF]' : 'text-[#0D9488]'}
                            />
                            <span className="text-sm font-semibold">
                                {item.quantity} {item.quantity === 1 ? 'Tube' : 'Tubes'} included
                            </span>
                            </div>

                            <div className="flex items-center gap-3">
                            <CheckCircle2
                                size={20}
                                className={isSelected ? 'text-[#2DD4BF]' : 'text-[#0D9488]'}
                            />
                            <span className="text-sm font-semibold">
                                Easy online ordering
                            </span>
                            </div>

                            <div className="flex items-center gap-3">
                            <CheckCircle2
                                size={20}
                                className={isSelected ? 'text-[#2DD4BF]' : 'text-[#0D9488]'}
                            />
                            <span className="text-sm font-semibold">
                                Customer order confirmation
                            </span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                            setSelectedPackage(item.id);
                            scrollToOrder();
                            }}
                            className={`mt-auto flex w-full items-center justify-center gap-3 rounded-full px-6 py-5 text-sm font-black uppercase tracking-wide transition ${
                            isSelected
                                ? 'bg-[#F59E0B] text-[#0B192C] hover:bg-[#FBBF24]'
                                : 'bg-[#0B192C] text-white hover:bg-[#0D9488]'
                            }`}
                        >
                            {isSelected ? 'Selected Package' : 'Choose This Package'}
                            <ArrowRight size={20} />
                        </button>

                        </div>
                    </div>
                    );
                })}

                </div>

                <p className="mt-10 text-center text-xs leading-6 text-[#64748B]">
                Prices shown are temporary sample prices pending confirmation
                from the supplier.
                </p>

            </div>
        </section>


      {/* 9. DIRECT-RESPONSE ORDER FORM */}
      <section id="perfectx-order" className="bg-white px-4 py-16">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Left Column: Guarantee & Delivery Info */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#F0FDFA] px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#0D9488]">
              <Clock size={14} /> Fast Nationwide Dispatch
            </div>

            <h2 className="text-3xl font-black leading-tight text-[#0B192C] sm:text-4xl">
              Complete Your Order Form Below
            </h2>

            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              Please fill in your accurate phone number and delivery address. Our dispatch team will contact you via WhatsApp/Phone to confirm your delivery time.
            </p>

            <div className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 shrink-0 text-[#0D9488]" size={22} />
                <div>
                  <h4 className="font-bold text-[#0B192C]">Pay On Delivery</h4>
                  <p className="text-xs text-[#64748B]">
                    Inspect your sealed PerfectX package when our rider arrives before paying.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 shrink-0 text-[#0D9488]" size={22} />
                <div>
                  <h4 className="font-bold text-[#0B192C]">Instant WhatsApp Confirmation</h4>
                  <p className="text-xs text-[#64748B]">
                    You will receive your order reference immediately after submitting.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award className="mt-0.5 shrink-0 text-[#0D9488]" size={22} />
                <div>
                  <h4 className="font-bold text-[#0B192C]">100% Original Sealed Tub</h4>
                  <p className="text-xs text-[#64748B]">
                    Directly sourced and quality-checked before dispatch.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-[#FEF3C7] bg-[#FFFBEB] p-4 text-xs font-semibold text-[#92400E]">
              ⚠️ <strong>Serious Buyers Only:</strong> Please ensure your phone is reachable and your funds are ready so our delivery rider is not delayed.
            </div>
          </div>

          {/* Right Column: Form Card */}
          <div className="rounded-3xl border-2 border-[#0B192C] bg-white p-6 shadow-2xl sm:p-9">
            <div className="mb-7 rounded-2xl bg-[#0B192C] p-5 text-white">
              <p className="text-xs font-bold uppercase tracking-widest text-[#FBBF24]">
                Your Selected Bundle
              </p>
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-black">
                    {currentPackage?.name || 'Select a package'}
                  </h3>
                  <p className="text-xs text-slate-300">
                    PerfectX Joint &amp; Bone Therapy Cream
                  </p>
                </div>
                <p className="text-2xl font-black text-[#2DD4BF]">
                  {currentPackage ? formatPrice(currentPackage.price) : '—'}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  minLength={2}
                  placeholder="e.g. Chinedu Okafor"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                    Active Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    minLength={7}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                    WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    minLength={7}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                  Email Address (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email for order receipt"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                  Full Delivery Address *
                </label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="House number, street name, and closest landmark"
                  className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Lagos, Abuja, Rivers"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-bold text-[#0B192C]">
                    City / Area *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    placeholder="e.g. Lekki, Wuse, Aba"
                    className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3.5 text-sm outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-semibold text-red-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || !currentPackage}
                className="flex w-full items-center justify-center gap-3 rounded-full bg-[#F59E0B] px-6 py-4 text-base font-black uppercase tracking-wider text-[#0B192C] shadow-lg transition hover:bg-[#FBBF24] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? 'PROCESSING YOUR ORDER...' : 'SUBMIT ORDER NOW'}
                {!submitting && <ArrowRight size={20} />}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 10. FAQ SECTION */}
      <section className="bg-[#F8FAFC] px-4 py-16">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center text-3xl font-black text-[#0B192C]">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {perfectX.faqs.map((faq, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold text-[#0B192C]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-[#0D9488] transition ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-[#E2E8F0] px-5 py-4 text-sm leading-relaxed text-[#475569]">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA & FOOTER */}
      <footer className="bg-[#0B192C] px-4 py-14 text-center text-white">
        <div className="mx-auto max-w-2xl">
          <h3 className="text-2xl font-black sm:text-3xl">
            Ready To Move Without Pain Again?
          </h3>
          <p className="mt-3 text-sm text-slate-300">
            Click below to claim your discounted PerfectX Joint &amp; Bone Therapy Cream before stock runs out.
          </p>
          <button
            onClick={scrollToOrder}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-8 py-4 text-sm font-black uppercase tracking-wider text-[#0B192C] transition hover:bg-[#FBBF24]"
          >
            ORDER PERFECTX NOW <ArrowRight size={18} />
          </button>

          <div className="mt-10 border-t border-white/10 pt-6 text-xs text-slate-400">
            © {new Date().getFullYear()} P-Stores • PerfectX Joint and Bone Therapy Cream. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
};

export default PerfectX;