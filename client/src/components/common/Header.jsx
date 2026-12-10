import { ShoppingBag, Menu, X } from 'lucide-react';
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

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Our Products', section: 'products' },
    { label: 'About Us', section: 'about' },
    { label: 'Contact', section: 'contact' },
  ];

  return (
    <header className="w-full bg-white/95 backdrop-blur-xl border-b border-[#E9EDE5] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8 h-[72px] sm:h-[78px] flex items-center justify-between">

        {/* Brand */}
        <Link
          to="/"
          onClick={closeMenu}
          className="text-2xl sm:text-[27px] font-black tracking-tight text-[#173923]"
        >
          P-<span className="text-[#477B45]">STORES</span>
          <span className="block text-[9px] uppercase tracking-[0.3em] text-slate-400 font-bold -mt-1">
            Shop with ease
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-sm font-semibold text-slate-600">
          {navLinks.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                className={`transition-colors duration-200 ${
                  location.pathname === '/'
                    ? 'text-[#245532]'
                    : 'hover:text-[#477B45]'
                }`}
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={sectionLink(item.section)}
                className="hover:text-[#477B45] transition-colors duration-200"
              >
                {item.label}
              </a>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <a
          href={sectionLink('products')}
          className="hidden md:inline-flex items-center gap-2 bg-[#245532] text-white px-6 py-3 rounded-full text-sm font-bold hover:bg-[#183D25] transition-all duration-300 shadow-md shadow-green-950/10"
        >
          <ShoppingBag size={17} />
          Explore Products
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden w-11 h-11 rounded-xl bg-[#F0F4ED] hover:bg-[#E4EDE0] text-[#245532] flex items-center justify-center transition"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="md:hidden border-t border-[#E9EDE5] px-5 py-6 bg-white shadow-lg"
        >
          <div className="flex flex-col gap-5 text-sm font-semibold text-slate-700">

            {navLinks.map((item) =>
              item.to ? (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={closeMenu}
                  className="hover:text-[#477B45] transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={sectionLink(item.section)}
                  onClick={closeMenu}
                  className="hover:text-[#477B45] transition-colors"
                >
                  {item.label}
                </a>
              )
            )}

            <a
              href={sectionLink('products')}
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 bg-[#245532] text-white py-3.5 rounded-full hover:bg-[#183D25] transition"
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