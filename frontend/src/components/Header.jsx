import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Phone, Mail } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ADMIN_UNLOCK_CLICKS = 5;
const ADMIN_CLICK_RESET_MS = 1200;

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [logoClickCount, setLogoClickCount] = useState(0);
  const [lastLogoClick, setLastLogoClick] = useState(0);
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();

  const handleLogoClick = () => {
    const now = Date.now();

    if (now - lastLogoClick > ADMIN_CLICK_RESET_MS) {
      setLogoClickCount(1);
      setLastLogoClick(now);
      return;
    }

    const nextCount = logoClickCount + 1;
    setLogoClickCount(nextCount);
    setLastLogoClick(now);

    if (nextCount >= ADMIN_UNLOCK_CLICKS) {
      navigate('/admin');
      setLogoClickCount(0);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-gray-900 text-gray-300 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+91 98257 59660</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>sphitesh@gmail.com</span>
            </div>
          </div>
          <div className="hidden md:block">
            Affordable installation & support | Same-day service available in Bilimora
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-black/95 backdrop-blur-sm text-white shadow-2xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <button type="button" onClick={handleLogoClick} className="flex items-center focus:outline-none">
              <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Spell Computers
              </div>
              <div className="ml-2 text-xs text-gray-400 font-light">BILIMORA</div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              <Link to="/" className="hover:text-blue-400 transition-colors font-medium">Home</Link>
              <Link to="/laptops" className="hover:text-blue-400 transition-colors font-medium">Laptops</Link>
              <Link to="/printers" className="hover:text-blue-400 transition-colors font-medium">Printers</Link>
              <Link to="/accessories" className="hover:text-blue-400 transition-colors font-medium">Accessories</Link>
              <Link to="/services" className="hover:text-blue-400 transition-colors font-medium">Services</Link>
              <Link to="/about" className="hover:text-blue-400 transition-colors font-medium">About</Link>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hover:text-blue-400 transition-colors"
              >
                <Search className="h-6 w-6" />
              </button>
              <Link to="/admin" className="hover:text-blue-400 transition-colors font-medium text-sm">
                Admin
              </Link>
              <button className="hover:text-blue-400 transition-colors">
                <User className="h-6 w-6" />
              </button>
              <Link to="/cart" className="hover:text-blue-400 transition-colors relative">
                <ShoppingCart className="h-6 w-6" />
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </Link>
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden hover:text-blue-400 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {isSearchOpen && (
            <div className="py-4 border-t border-gray-800">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for laptops, printers, accessories..."
                  className="w-full bg-gray-900 text-white px-4 py-3 pr-10 rounded-lg border border-gray-700 focus:border-blue-500 focus:outline-none"
                />
                <button type="submit" className="absolute right-3 top-3">
                  <Search className="h-6 w-6 text-gray-400" />
                </button>
              </form>
            </div>
          )}

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-800">
              <nav className="space-y-4">
                <Link to="/laptops" className="block hover:text-blue-400 transition-colors font-medium">Laptops</Link>
                <Link to="/printers" className="block hover:text-blue-400 transition-colors font-medium">Printers</Link>
                <Link to="/accessories" className="block hover:text-blue-400 transition-colors font-medium">Accessories</Link>
                <Link to="/services" className="block hover:text-blue-400 transition-colors font-medium">Services</Link>
                <Link to="/about" className="block hover:text-blue-400 transition-colors font-medium">About</Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;