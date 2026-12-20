import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Phone, Mail, Shield } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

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
            <a href="tel:+919825759660" className="flex items-center space-x-2 hover:text-white">
              <Phone className="h-4 w-4" />
              <span>+91 98257 59660</span>
            </a>
            <a href="mailto:sphitesh@gmail.com" className="hidden sm:flex items-center space-x-2 hover:text-white">
              <Mail className="h-4 w-4" />
              <span>sphitesh@gmail.com</span>
            </a>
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
            {/* Logo — navigates cleanly to Home */}
            <Link to="/" className="flex items-center focus:outline-none">
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                Spell Computers
              </div>
              <div className="ml-2 text-xs text-gray-400 font-light hidden sm:block">BILIMORA</div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-8">
              <Link to="/" className="hover:text-blue-400 transition-colors font-medium">Home</Link>
              <Link to="/laptops" className="hover:text-blue-400 transition-colors font-medium">Laptops</Link>
              <Link to="/desktops" className="hover:text-blue-400 transition-colors font-medium">Desktops</Link>
              <Link to="/printers" className="hover:text-blue-400 transition-colors font-medium">Printers</Link>
              <Link to="/accessories" className="hover:text-blue-400 transition-colors font-medium">Accessories</Link>
              <Link to="/services" className="hover:text-blue-400 transition-colors font-medium">Services</Link>
              <Link to="/about" className="hover:text-blue-400 transition-colors font-medium">About</Link>
            </nav>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              <button
                type="button"
                aria-label="Search products"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hover:text-blue-400 transition-colors"
              >
                <Search className="h-6 w-6" />
              </button>

              {isAdmin && (
                <Link
                  to="/admin"
                  title="Admin Panel"
                  className="hidden sm:inline-flex items-center gap-1 rounded-full bg-blue-600/20 border border-blue-500/40 px-2.5 py-1 text-xs font-medium text-blue-300 hover:bg-blue-600/30"
                >
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}

              <Link
                to={isAuthenticated ? '/account' : '/login'}
                title={isAuthenticated ? `Account (${user?.name || user?.email})` : 'Sign In'}
                className="hover:text-blue-400 transition-colors relative"
              >
                <User className="h-6 w-6" />
                {isAuthenticated && (
                  <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-black" />
                )}
              </Link>

              <Link to="/cart" className="hover:text-blue-400 transition-colors relative">
                <ShoppingCart className="h-6 w-6" />
                {getCartItemsCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartItemsCount()}
                  </span>
                )}
              </Link>

              <button
                type="button"
                aria-label="Toggle menu"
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
              <nav className="space-y-3">
                <Link to="/" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Home</Link>
                <Link to="/laptops" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Laptops</Link>
                <Link to="/desktops" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Desktops</Link>
                <Link to="/printers" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Printers</Link>
                <Link to="/accessories" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Accessories</Link>
                <Link to="/gaming" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Gaming</Link>
                <Link to="/networking" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Networking</Link>
                <Link to="/services" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">Services</Link>
                <Link to="/about" onClick={() => setIsMenuOpen(false)} className="block hover:text-blue-400 font-medium">About</Link>
                <div className="border-t border-gray-800 pt-3 flex items-center gap-4">
                  <Link
                    to={isAuthenticated ? '/account' : '/login'}
                    onClick={() => setIsMenuOpen(false)}
                    className="text-blue-400 font-medium"
                  >
                    {isAuthenticated ? 'My Account' : 'Sign In / Sign Up'}
                  </Link>
                  {isAdmin && (
                    <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-purple-400 font-medium">
                      Admin Panel
                    </Link>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
