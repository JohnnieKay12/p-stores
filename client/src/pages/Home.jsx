
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Headphones,
  ShoppingBag,
  Sparkles,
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
      tag: 'Featured Product',
    },
    {
      name: 'Steering Lock',
      description:
        'Explore our steering wheel security lock, its features, available packages and ordering options.',
      image: '/images/steering-lock/steering-lock.jpg',
      price: '₦18,500',
      link: '/steering-lock/',
      tag: 'Security Product',
    },
  ];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#f8f8f8]">
        <div className="absolute -top-32 -right-20 w-96 h-96 bg-orange-100/60 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-20 w-96 h-96 bg-orange-50 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 lg:py-32 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-orange-100 text-orange-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider mb-7">
              <Sparkles size={14} />
              Welcome to P-Stores
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black leading-[1.08] tracking-tight">
              Products You'll Love.
              <span className="block text-orange-600 mt-2">
                Shopping Made Simple.
              </span>
            </h1>

            <p className="text-gray-500 text-base md:text-lg leading-8 mt-7 max-w-lg">
              Discover our collection, explore product details and
              enjoy a convenient way to place your orders.
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-9">
              <Link
                to="/#products"
                className="inline-flex items-center justify-center gap-3 bg-orange-600 text-white px-7 py-4 rounded-full font-semibold hover:bg-orange-700 transition-all duration-300 shadow-lg shadow-orange-600/20"
              >
                Explore Products
                <ArrowRight size={19} />
              </Link>

              <span className="text-sm text-gray-500 font-medium">
                Browse our collection
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3 mt-12 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-orange-600" />
                Easy ordering
              </div>
              <div className="flex items-center gap-2">
                <Headphones size={18} className="text-orange-600" />
                Customer support
              </div>
            </div>
          </div>

          {/* Product showcase */}
          <div className="relative max-w-xl mx-auto w-full">
            <div className="absolute inset-5 bg-orange-200/40 rounded-[2rem] rotate-3" />

            <div className="relative bg-white p-4 sm:p-6 rounded-[2rem] shadow-xl shadow-gray-200/70 border border-gray-100">
              <div className="flex items-center justify-between mb-5 px-1">
                <div>
                  <p className="text-xs uppercase tracking-widest text-orange-600 font-bold">
                    The collection
                  </p>
                  <h2 className="text-xl font-extrabold mt-1">
                    Discover P-Stores
                  </h2>
                </div>
                <ShoppingBag className="text-orange-600" size={25} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-5">
                <Link
                  to="/berberine/"
                  className="group bg-[#f8f8f8] rounded-2xl p-3 sm:p-4"
                >
                  <div className="h-44 sm:h-60 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/berberine/berberine-500mg.png"
                      alt="Berberine 500mg"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-bold text-sm sm:text-base mt-3">
                    Berberine 500mg
                  </p>
                  <p className="text-orange-600 text-sm font-bold mt-1">
                    ₦17,500
                  </p>
                </Link>

                <Link
                  to="/steering-lock/"
                  className="group bg-[#f8f8f8] rounded-2xl p-3 sm:p-4"
                >
                  <div className="h-44 sm:h-60 flex items-center justify-center overflow-hidden">
                    <img
                      src="/images/steering-lock/steering-lock.jpg"
                      alt="Steering Lock"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-bold text-sm sm:text-base mt-3">
                    Steering Lock
                  </p>
                  <p className="text-orange-600 text-sm font-bold mt-1">
                    ₦18,500
                  </p>
                </Link>
              </div>

              <p className="text-center text-xs sm:text-sm text-gray-400 mt-5">
                Explore our products and find what you need.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service features */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 md:px-8 py-9 grid sm:grid-cols-3 gap-8">

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0">
              <ShieldCheck className="text-orange-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Simple Ordering</h3>
              <p className="text-sm text-gray-500 mt-1">
                A convenient ordering process
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0">
              <Truck className="text-orange-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Delivery Options</h3>
              <p className="text-sm text-gray-500 mt-1">
                Delivery information when ordering
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0">
              <Headphones className="text-orange-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Customer Support</h3>
              <p className="text-sm text-gray-500 mt-1">
                Assistance when you need it
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Products */}
      <section
        id="products"
        className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28 scroll-mt-24"
      >
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-orange-600 font-bold uppercase tracking-[0.2em] text-xs">
            Our Collection
          </span>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight">
            Explore Our Products
          </h2>

          <p className="text-gray-500 leading-8 mt-5">
            Take a closer look at our available products. Visit each
            product page to discover its details, packages and
            ordering information.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-7 lg:gap-10 max-w-5xl mx-auto">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="bg-[#f8f8f8] py-20 md:py-24 scroll-mt-24"
      >
        <div className="max-w-4xl mx-auto px-5 text-center">
          <span className="inline-block text-orange-600 font-bold uppercase tracking-[0.2em] text-xs">
            About P-Stores
          </span>

          <h2 className="text-3xl sm:text-4xl font-black mt-5 tracking-tight">
            Discover. Explore. Order.
          </h2>

          <p className="text-gray-500 leading-8 mt-6 max-w-2xl mx-auto">
            P-Stores brings our product offerings together in one
            convenient place. Explore individual product pages,
            review the available information and place your order
            through a simple ordering experience.
          </p>

          <Link
            to="/#products"
            className="inline-flex items-center gap-2 mt-8 text-orange-600 font-bold hover:gap-4 transition-all"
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
