
import { ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const closeMenu = () => setMenuOpen(false);

  const sectionLink = (section) =>
    location.pathname === '/'
      ? `#${section}`
      : `/#${section}`;

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[76px] flex items-center justify-between">

        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl font-black tracking-tight"
        >
          P-<span className="text-orange-600">STORES</span>
        </Link>

        <nav className="hidden md:flex items-center gap-9 text-sm font-semibold text-gray-600">
          <Link to="/" className="hover:text-orange-600 transition-colors">
            Home
          </Link>

          <a
            href={sectionLink('products')}
            className="hover:text-orange-600 transition-colors"
          >
            Our Products
          </a>

          <a
            href={sectionLink('about')}
            className="hover:text-orange-600 transition-colors"
          >
            About Us
          </a>

          <a
            href={sectionLink('contact')}
            className="hover:text-orange-600 transition-colors"
          >
            Contact
          </a>
        </nav>

        <a
          href={sectionLink('products')}
          className="hidden md:inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-orange-600 transition-all duration-300"
        >
          <ShoppingBag size={17} />
          Explore Products
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-11 h-11 rounded-xl bg-gray-50 hover:bg-orange-50 flex items-center justify-center transition"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="md:hidden border-t border-gray-100 px-5 py-6 bg-white shadow-lg"
        >
          <div className="flex flex-col gap-5 text-sm font-semibold text-gray-700">
            <Link to="/" onClick={closeMenu}>
              Home
            </Link>

            <a href={sectionLink('products')} onClick={closeMenu}>
              Our Products
            </a>

            <a href={sectionLink('about')} onClick={closeMenu}>
              About Us
            </a>

            <a href={sectionLink('contact')} onClick={closeMenu}>
              Contact
            </a>

            <a
              href={sectionLink('products')}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 bg-orange-600 text-white py-3.5 rounded-full"
            >
              <ShoppingBag size={17} />
              Explore Products
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
