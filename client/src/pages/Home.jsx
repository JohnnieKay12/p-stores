import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Headphones,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import ProductCard from '../components/home/ProductCard';

function Home() {
  const products = [
    {
      name: 'Berberine 500mg',
      description:
        'Discover Nature’s Field Berberine 500mg. Explore the product, available packages and ordering information.',
      image: '/images/berberine/berberine-500mg.png',
      price: '₦17,500',
      link: '/berberine/',
      tag: 'Wellness',
    },
    {
      name: 'Steering Lock',
      description:
        'Explore our steering wheel security lock, its features, available packages and ordering options.',
      image: '/images/steering-lock/steering-lock.jpg',
      price: '₦30,000',
      link: '/steering-lock/',
      tag: 'Vehicle Security',
    },
    {
      name: 'PerfectX Joint and Bone Therapy Cream',
      description:
        'Discover PerfectX Joint and Bone Therapy Cream. Explore product information and ordering details.',
      image: '/images/perfectx/perfectx-cream.jpeg',
      price: '₦16,500',
      link: '/perfectx/',
      tag: 'Personal Care',
    },
  ];

  const benefits = [
    {
      icon: ShieldCheck,
      title: 'Simple Ordering',
      description: 'A straightforward way to order your products.',
    },
    {
      icon: Truck,
      title: 'Delivery Options',
      description: 'Get delivery information when placing your order.',
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: 'We are available to assist with your enquiries.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-slate-900">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#F3F5ED]">
        <div className="absolute -top-40 -right-32 w-[500px] h-[500px] bg-[#DCE8D4]/70 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-32 w-[450px] h-[450px] bg-[#F2E8C9]/60 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-16 sm:py-20 lg:py-28 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-[#E2EBDD] text-[#245532] px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider mb-7">
              <Sparkles size={15} />
              Welcome to P-Stores
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.08] tracking-tight text-[#142D20]">
              Find What You Need.
              <span className="block text-[#477B45] mt-2">
                Order With Ease.
              </span>
            </h1>

            <p className="text-slate-600 text-base md:text-lg leading-8 mt-7 max-w-lg">
              Explore our collection of carefully presented products.
              Discover product details, compare available packages and
              enjoy a convenient ordering experience.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <Link
                to="/#products"
                className="inline-flex items-center justify-center gap-3 bg-[#245532] text-white px-7 py-4 rounded-full font-bold hover:bg-[#183D25] transition-all duration-300 shadow-lg shadow-green-950/15"
              >
                Explore Products
                <ArrowRight size={19} />
              </Link>

              <span className="text-sm text-slate-500 font-medium">
                Discover our collection
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mt-11 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#477B45]" />
                Easy ordering
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-[#477B45]" />
                Customer assistance
              </div>
            </div>
          </div>

          {/* Product showcase */}
          <div className="relative w-full max-w-2xl mx-auto">
            <div className="absolute inset-4 bg-[#DCE6D5] rounded-[2rem] rotate-2" />

            <div className="relative bg-white p-4 sm:p-6 rounded-[2rem] shadow-xl shadow-slate-900/10 border border-white">
              <div className="flex items-center justify-between mb-5 px-1">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#477B45] font-extrabold">
                    The P-Stores Collection
                  </p>
                  <h2 className="text-xl sm:text-2xl font-black text-[#142D20] mt-1">
                    Explore Our Products
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-full bg-[#EAF1E6] flex items-center justify-center">
                  <ShoppingBag className="text-[#245532]" size={22} />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-4">
                {products.map((product) => (
                  <Link
                    key={product.name}
                    to={product.link}
                    className="group min-w-0 bg-[#F7F7F2] rounded-xl sm:rounded-2xl p-2 sm:p-3 border border-transparent hover:border-[#D6E2D0] hover:bg-[#F0F4EC] transition-all duration-300"
                  >
                    <div className="h-28 sm:h-40 lg:h-48 flex items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <p className="font-extrabold text-[11px] sm:text-sm text-[#203C29] mt-3 leading-snug min-h-9">
                      {product.name}
                    </p>

                    <p className="text-[#477B45] text-xs sm:text-sm font-extrabold mt-2">
                      {product.price}
                    </p>

                    <div className="flex items-center gap-1 text-[10px] sm:text-xs font-bold text-slate-500 mt-2 group-hover:text-[#245532]">
                      View product
                      <ArrowRight size={12} />
                    </div>
                  </Link>
                ))}
              </div>

              <p className="text-center text-xs sm:text-sm text-slate-400 mt-5">
                Find a product and explore its details.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service benefits */}
      <section className="bg-white border-y border-[#EAECE5]">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-8 sm:py-10 grid sm:grid-cols-3 gap-7 sm:gap-8">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#EDF3E9] flex items-center justify-center shrink-0">
                  <Icon className="text-[#32643B]" size={23} />
                </div>

                <div>
                  <h3 className="font-extrabold text-[#203C29]">
                    {benefit.title}
                  </h3>

                  <p className="text-sm text-slate-500 mt-1 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 scroll-mt-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-[#477B45] font-extrabold uppercase tracking-[0.2em] text-xs">
            The P-Stores Collection
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight text-[#142D20]">
            Explore Our Products
          </h2>

          <p className="text-slate-500 leading-8 mt-5">
            Discover our available products, explore their features
            and find the package that suits your needs.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="bg-[#EDF2E9] py-20 md:py-24 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-5 text-center">
          <span className="inline-block text-[#477B45] font-extrabold uppercase tracking-[0.2em] text-xs">
            About P-Stores
          </span>

          <h2 className="text-3xl sm:text-4xl font-black mt-5 tracking-tight text-[#142D20]">
            A Simpler Way to Discover and Order
          </h2>

          <p className="text-slate-600 leading-8 mt-6 max-w-2xl mx-auto">
            P-Stores brings our product offerings together in one
            convenient place. Explore individual product pages,
            review available information and place your order
            through a simple ordering experience.
          </p>

          <Link
            to="/#products"
            className="inline-flex items-center gap-2 mt-8 text-[#245532] font-extrabold hover:gap-4 transition-all"
          >
            Browse our products
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;