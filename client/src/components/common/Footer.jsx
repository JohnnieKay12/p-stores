import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';

function Footer() {
  return (
    <footer id="contact" className="bg-[#14251A] text-white">

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 md:pt-20 pb-8">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link
              to="/"
              className="inline-block text-3xl font-black tracking-tight text-white"
            >
              P-<span className="text-[#A7C79A]">STORES</span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold -mt-1">
                Shop with ease
              </span>
            </Link>

            <p className="text-white/60 mt-5 leading-8 max-w-md text-sm">
              Discover our collection of products, explore their
              details and enjoy a simple, convenient ordering
              experience with P-Stores.
            </p>

            <div className="flex items-center gap-3 mt-7">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <ShoppingBag size={18} className="text-[#A7C79A]" />
              </div>

              <span className="text-sm text-white/75 font-medium">
                Discover. Explore. Order.
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-extrabold text-base mb-6 text-white">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-white/55 text-sm">
              <Link to="/" className="hover:text-[#A7C79A] transition-colors">
                Home
              </Link>

              <Link to="/#products" className="hover:text-[#A7C79A] transition-colors">
                Our Products
              </Link>

              <Link to="/#about" className="hover:text-[#A7C79A] transition-colors">
                About Us
              </Link>

              <Link to="/#contact" className="hover:text-[#A7C79A] transition-colors">
                Contact
              </Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-extrabold text-base mb-6 text-white">
              Our Products
            </h3>

            <div className="flex flex-col gap-4 text-white/55 text-sm">
              <Link to="/berberine/" className="hover:text-[#A7C79A] transition-colors">
                Berberine 500mg
              </Link>

              <Link to="/steering-lock/" className="hover:text-[#A7C79A] transition-colors">
                Steering Lock
              </Link>

              <Link to="/perfectx/" className="hover:text-[#A7C79A] transition-colors">
                PerfectX Cream
              </Link>
            </div>

            <Link
              to="/#products"
              className="inline-flex items-center gap-2 mt-7 text-[#A7C79A] text-sm font-extrabold hover:gap-3 transition-all"
            >
              Explore Collection
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* Trust message */}
        <div className="mt-14 p-5 sm:p-6 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-[#A7C79A]/10 flex items-center justify-center shrink-0">
            <ShieldCheck size={22} className="text-[#A7C79A]" />
          </div>

          <div>
            <h4 className="font-bold text-sm text-white">
              A Convenient Shopping Experience
            </h4>

            <p className="text-xs sm:text-sm text-white/50 mt-1 leading-relaxed">
              Explore product information and contact us if you need assistance with your order.
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-12 pt-7 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-white/40 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} P-Stores. All rights reserved.
          </p>

          <p className="text-white/40 text-xs text-center">
            Made with care for a better shopping experience.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;