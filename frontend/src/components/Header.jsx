import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, Search, Shield, ShoppingBag, User, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const SpellEmblem = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect x="18" y="2.5" width="21.92" height="21.92" transform="rotate(45 18 2.5)" stroke="currentColor" strokeWidth="1.4" />
    <rect x="18" y="8" width="14.14" height="14.14" transform="rotate(45 18 8)" stroke="#b85d3b" strokeWidth="1.2" />
    <circle cx="18" cy="18" r="2.2" fill="currentColor" />
  </svg>
);

const NAV_LINKS = [
  { to: '/products', label: 'Shop' },
  { to: '/laptops', label: 'Laptops' },
  { to: '/desktops', label: 'Desktops' },
  { to: '/printers', label: 'Printers' },
  { to: '/accessories', label: 'Accessories' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'Our Story' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const cartCount = getCartItemsCount();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#faf8f4]/95 backdrop-blur-md border-b border-[#e8e3d9]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[72px] flex items-center justify-between gap-4">
          {/* Left: Brand Emblem + Wordmark */}
          <Link to="/" className="flex items-center gap-3 text-[#1b3b4b] group flex-shrink-0">
            <SpellEmblem className="w-8 h-8 transition-transform duration-300 group-hover:rotate-45" />
            <div className="leading-none">
              <div className="font-display text-xl sm:text-[22px] font-medium tracking-tight text-[#181816]">
                Spell Computers
              </div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#635f57] mt-1">
                Bilimora · Est. 2010
              </div>
            </div>
          </Link>

          {/* Center: Clean Editorial Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="text-[13px] font-medium tracking-wide text-[#3b3934] hover:text-[#b85d3b] transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Restrained Utility Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Search catalog"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 text-[#181816] hover:text-[#b85d3b] transition-colors"
            >
              {isSearchOpen ? <X className="h-[19px] w-[19px]" /> : <Search className="h-[19px] w-[19px]" />}
            </button>

            {isAdmin && (
              <Link
                to="/admin"
                title="Admin Dashboard"
                className="hidden sm:inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-semibold text-[#1b3b4b] border border-[#1b3b4b]/30 hover:border-[#1b3b4b] px-2.5 py-1 rounded-sm transition-colors"
              >
                <Shield className="h-3 w-3 text-[#b85d3b]" />
                Admin
              </Link>
            )}

            <Link
              to={isAuthenticated ? '/account' : '/login'}
              title={isAuthenticated ? user?.name || 'Account' : 'Sign in'}
              className="p-2 text-[#181816] hover:text-[#b85d3b] transition-colors relative"
            >
              <User className="h-[19px] w-[19px]" />
              {isAuthenticated && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#2f6f4e]" />
              )}
            </Link>

            <Link
              to="/cart"
              aria-label="Shopping bag"
              className="inline-flex items-center gap-1.5 p-2 text-[#181816] hover:text-[#b85d3b] transition-colors relative"
            >
              <ShoppingBag className="h-[19px] w-[19px]" />
              {cartCount > 0 && (
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#b85d3b] text-white text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-[#181816] hover:text-[#b85d3b]"
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Clean Expandable Search Drawer */}
        {isSearchOpen && (
          <div className="py-4 border-t border-[#e8e3d9]">
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex items-center gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-[#635f57]" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search laptops, desktops, printers, accessories..."
                  className="field-input pl-10"
                />
              </div>
              <button type="submit" className="btn-primary px-5 py-2.5 text-xs uppercase tracking-wider">
                Search
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden border-t border-[#e8e3d9] bg-[#faf8f4]">
          <nav className="px-6 py-5 space-y-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMenuOpen(false)}
                className="block py-1 text-base font-display text-[#181816] hover:text-[#b85d3b]"
              >
                {link.label}
              </Link>
            ))}
            <div className="craft-divider my-3" />
            <div className="flex items-center gap-5 pt-1 text-sm">
              <Link
                to={isAuthenticated ? '/account' : '/login'}
                onClick={() => setIsMenuOpen(false)}
                className="font-medium text-[#1b3b4b] hover:text-[#b85d3b]"
              >
                {isAuthenticated ? 'My Account' : 'Sign In'}
              </Link>
              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsMenuOpen(false)}
                  className="font-medium text-[#b85d3b]"
                >
                  Admin Panel
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
