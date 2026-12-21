import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Menu,
  Phone,
  Search,
  Shield,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const SEARCH_CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'laptops', label: 'Laptops' },
  { value: 'desktops', label: 'Desktops' },
  { value: 'printers', label: 'Printers' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'networking', label: 'Networking' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('all');
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const firstName = user?.name ? user.name.trim().split(' ')[0] : '';
  const cartCount = getCartItemsCount();

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}${searchCategory !== 'all' ? `&category=${searchCategory}` : ''}`);
    } else if (searchCategory !== 'all') {
      navigate(`/${searchCategory}`);
    } else {
      navigate('/products');
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Primary Amazon-style Navy Bar */}
      <div className="bg-[#131921] text-white">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 h-16 flex items-center gap-3 md:gap-4">
          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-1.5 rounded border border-transparent hover:border-white/70"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Brand Logo */}
          <Link
            to="/"
            className="flex flex-col leading-none px-2 py-1 rounded border border-transparent hover:border-white/70 flex-shrink-0"
          >
            <div className="flex items-baseline gap-0.5">
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">spell</span>
              <span className="text-sm font-semibold text-[#febd69]">.computers</span>
            </div>
            <span className="text-[10px] tracking-widest text-gray-300 uppercase mt-0.5">Bilimora</span>
          </Link>

          {/* Delivery Location (desktop) */}
          <div className="hidden xl:flex items-center gap-1.5 px-2 py-1 rounded border border-transparent hover:border-white/70 flex-shrink-0">
            <MapPin className="h-4 w-4 text-white mt-2 flex-shrink-0" />
            <div className="leading-tight">
              <div className="text-[11px] text-gray-300">Deliver to</div>
              <div className="text-sm font-bold text-white whitespace-nowrap">Bilimora 396321</div>
            </div>
          </div>

          {/* Wide Central Search Bar (desktop/tablet) */}
          <form
            onSubmit={handleSearch}
            className="hidden md:flex flex-1 min-w-0 h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#f90]"
          >
            <select
              aria-label="Search category"
              value={searchCategory}
              onChange={(e) => setSearchCategory(e.target.value)}
              className="bg-[#e6e6e6] hover:bg-[#dadada] text-[#333] text-xs font-medium px-2.5 border-r border-gray-300 outline-none cursor-pointer"
            >
              {SEARCH_CATEGORIES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search laptops, desktops, printers, keyboards, routers..."
              className="flex-1 min-w-0 bg-white text-[#0f1111] placeholder-gray-500 px-3.5 text-sm outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-[#febd69] hover:bg-[#f3a847] text-[#131921] px-4 flex items-center justify-center transition-colors"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>

          {/* Right Actions */}
          <div className="flex items-center gap-1 sm:gap-2 ml-auto flex-shrink-0">
            {isAdmin && (
              <Link
                to="/admin"
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded bg-[#232f3e] border border-[#febd69]/60 text-[#febd69] hover:bg-[#37475a] text-xs font-semibold"
              >
                <Shield className="h-3.5 w-3.5" />
                Admin
              </Link>
            )}

            {/* Account & Lists */}
            <Link
              to={isAuthenticated ? '/account' : '/login'}
              className="flex items-center gap-1 px-2 py-1 rounded border border-transparent hover:border-white/70 leading-tight"
            >
              <User className="h-5 w-5 sm:hidden" />
              <div className="hidden sm:block">
                <div className="text-[11px] text-gray-300">
                  {isAuthenticated ? `Hello, ${firstName || 'User'}` : 'Hello, sign in'}
                </div>
                <div className="text-sm font-bold text-white whitespace-nowrap">
                  Account &amp; Profile
                </div>
              </div>
            </Link>

            {/* Orders */}
            <Link
              to={isAuthenticated ? '/account' : '/login'}
              className="hidden lg:block px-2 py-1 rounded border border-transparent hover:border-white/70 leading-tight"
            >
              <div className="text-[11px] text-gray-300">Returns</div>
              <div className="text-sm font-bold text-white whitespace-nowrap">&amp; Orders</div>
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center gap-1.5 px-2 py-1 rounded border border-transparent hover:border-white/70"
            >
              <div className="relative flex items-center">
                <ShoppingCart className="h-7 w-7 text-white" />
                <span className="absolute -top-1.5 left-3.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#f08804] text-[#131921] text-[11px] font-extrabold flex items-center justify-center">
                  {cartCount}
                </span>
              </div>
              <span className="hidden sm:inline text-sm font-bold text-white pt-2">Cart</span>
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-3 pb-2.5">
          <form
            onSubmit={handleSearch}
            className="flex h-10 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#f90]"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Spell Computers..."
              className="flex-1 min-w-0 bg-white text-[#0f1111] placeholder-gray-500 px-3 text-sm outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="bg-[#febd69] hover:bg-[#f3a847] text-[#131921] px-3.5 flex items-center justify-center"
            >
              <Search className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>

      {/* Secondary Sub-Nav Bar */}
      <nav className="bg-[#232f3e] text-white text-sm">
        <div className="max-w-[1440px] mx-auto px-3 sm:px-4 h-10 flex items-center gap-1 overflow-x-auto no-scrollbar">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 font-bold px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap"
          >
            <Menu className="h-4 w-4" />
            All Products
          </Link>
          <Link to="/laptops" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            Laptops
          </Link>
          <Link to="/desktops" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            Desktops
          </Link>
          <Link to="/printers" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            Printers
          </Link>
          <Link to="/accessories" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            Accessories
          </Link>
          <Link to="/gaming" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            Gaming
          </Link>
          <Link to="/networking" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            Networking
          </Link>
          <Link to="/services" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap text-[#febd69]">
            Repair &amp; Services
          </Link>
          <Link to="/about" className="px-2.5 py-1 rounded border border-transparent hover:border-white/70 whitespace-nowrap">
            About Store
          </Link>

          <a
            href="tel:+919825759660"
            className="hidden xl:inline-flex items-center gap-1.5 ml-auto px-2.5 py-1 text-xs text-gray-200 hover:text-white whitespace-nowrap"
          >
            <Phone className="h-3.5 w-3.5 text-[#febd69]" />
            Same-day Bilimora support: +91 98257 59660
          </a>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white text-[#0f1111] border-b border-gray-300 shadow-lg">
          <div className="px-4 py-3 bg-[#232f3e] text-white flex items-center gap-2 font-bold">
            <User className="h-5 w-5" />
            <Link to={isAuthenticated ? '/account' : '/login'} onClick={() => setIsMenuOpen(false)}>
              {isAuthenticated ? `Hello, ${firstName || 'User'}` : 'Hello, Sign in'}
            </Link>
          </div>
          <div className="divide-y divide-gray-200 text-sm">
            <div className="py-2">
              <div className="px-4 py-1 text-xs font-bold uppercase text-gray-500">Shop by Category</div>
              {[
                { to: '/products', label: 'All Products' },
                { to: '/laptops', label: 'Laptops' },
                { to: '/desktops', label: 'Desktops' },
                { to: '/printers', label: 'Printers' },
                { to: '/accessories', label: 'Accessories' },
                { to: '/gaming', label: 'Gaming' },
                { to: '/networking', label: 'Networking' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-4 py-2.5 hover:bg-gray-100"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="py-2">
              <Link to="/services" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 hover:bg-gray-100">
                Repair &amp; Services
              </Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 hover:bg-gray-100">
                About Store
              </Link>
              <Link to={isAuthenticated ? '/account' : '/login'} onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 hover:bg-gray-100 font-medium text-[#007185]">
                {isAuthenticated ? 'My Account & Orders' : 'Sign In / Create Account'}
              </Link>
              {isAdmin && (
                <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="block px-4 py-2.5 hover:bg-gray-100 font-semibold text-[#c7511f]">
                  Admin Panel
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
