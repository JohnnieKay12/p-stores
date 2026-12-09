
import { Link } from 'react-router-dom';
import {
  ShoppingBag,
  ArrowUpRight,
} from 'lucide-react';

function Footer() {
  return (
    <footer id="contact" className="bg-[#111111] text-white">

      <div className="max-w-7xl mx-auto px-5 md:px-8 pt-16 md:pt-20 pb-8">

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block text-3xl font-black tracking-tight">
              P-<span className="text-orange-500">STORES</span>
            </Link>

            <p className="text-gray-400 mt-5 leading-8 max-w-md text-sm">
              Discover our collection of products, explore their
              details and enjoy a simple, convenient ordering
              experience with P-Stores.
            </p>

            <div className="flex items-center gap-3 mt-7">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                <ShoppingBag size={18} className="text-orange-500" />
              </div>

              <span className="text-sm text-gray-300 font-medium">
                Discover. Explore. Order.
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <Link to="/" className="hover:text-orange-500 transition-colors">
                Home
              </Link>

              <Link to="/#products" className="hover:text-orange-500 transition-colors">
                Our Products
              </Link>

              <Link to="/#about" className="hover:text-orange-500 transition-colors">
                About Us
              </Link>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-bold text-base mb-6">
              Our Products
            </h3>

            <div className="flex flex-col gap-4 text-gray-400 text-sm">
              <Link to="/berberine/" className="hover:text-orange-500 transition-colors">
                Berberine 500mg
              </Link>

              <Link to="/steering-lock/" className="hover:text-orange-500 transition-colors">
                Steering Lock
              </Link>
            </div>

            <Link
              to="/#products"
              className="inline-flex items-center gap-2 mt-7 text-orange-500 text-sm font-bold hover:gap-3 transition-all"
            >
              Explore Collection
              <ArrowUpRight size={17} />
            </Link>
          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-7 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-gray-500 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} P-Stores. All rights reserved.
          </p>

          <p className="text-gray-500 text-xs">
            Made with care for a better shopping experience.
          </p>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
