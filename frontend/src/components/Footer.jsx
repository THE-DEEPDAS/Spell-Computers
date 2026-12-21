import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="text-white mt-auto">
      {/* Back to Top Strip */}
      <button
        type="button"
        onClick={scrollToTop}
        className="w-full bg-[#37475a] hover:bg-[#485769] text-white text-xs font-medium py-3.5 transition-colors"
      >
        Back to top
      </button>

      {/* Main Footer Columns */}
      <div className="bg-[#232f3e]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
          <div>
            <h4 className="font-bold text-white mb-3.5">Shop by Category</h4>
            <ul className="space-y-2 text-gray-300 text-xs">
              <li><Link to="/laptops" className="hover:underline">Laptops</Link></li>
              <li><Link to="/desktops" className="hover:underline">Desktops &amp; PCs</Link></li>
              <li><Link to="/printers" className="hover:underline">Printers &amp; Scanners</Link></li>
              <li><Link to="/accessories" className="hover:underline">Accessories &amp; Peripherals</Link></li>
              <li><Link to="/gaming" className="hover:underline">Gaming Gear</Link></li>
              <li><Link to="/networking" className="hover:underline">Routers &amp; Networking</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3.5">Services &amp; Support</h4>
            <ul className="space-y-2 text-gray-300 text-xs">
              <li><Link to="/services" className="hover:underline">Laptop &amp; PC Repairs</Link></li>
              <li><Link to="/services" className="hover:underline">Printer Cartridge Refill</Link></li>
              <li><Link to="/services" className="hover:underline">On-site Technical Support</Link></li>
              <li><Link to="/services" className="hover:underline">Data Recovery</Link></li>
              <li><Link to="/services" className="hover:underline">Custom PC Builds</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3.5">Your Account</h4>
            <ul className="space-y-2 text-gray-300 text-xs">
              <li><Link to="/account" className="hover:underline">My Account</Link></li>
              <li><Link to="/account" className="hover:underline">Order History</Link></li>
              <li><Link to="/cart" className="hover:underline">Shopping Cart</Link></li>
              <li><Link to="/login" className="hover:underline">Sign In</Link></li>
              <li><Link to="/register" className="hover:underline">Create Account</Link></li>
              <li><Link to="/about" className="hover:underline">About Spell Computers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-3.5">Visit Our Store</h4>
            <div className="space-y-2.5 text-gray-300 text-xs">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#febd69] flex-shrink-0 mt-0.5" />
                <a
                  href="https://share.google/UTdJRf3PvUIoLGC6y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline"
                >
                  Below Snehal Hospital, Bilimora, Gujarat 396321
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#febd69] flex-shrink-0" />
                <a href="tel:+919825759660" className="hover:underline">+91 98257 59660</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#febd69] flex-shrink-0" />
                <a href="mailto:sphitesh@gmail.com" className="hover:underline">sphitesh@gmail.com</a>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#febd69] flex-shrink-0 mt-0.5" />
                <div>
                  <p>Mon–Sat: 9:00 AM – 8:00 PM</p>
                  <p>Sun: 10:00 AM – 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[#131921] border-t border-gray-700/60">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <div className="flex items-baseline gap-1">
            <span className="text-base font-extrabold text-white">spell</span>
            <span className="text-xs font-semibold text-[#febd69]">.computers</span>
            <span className="ml-2">© {currentYear} Spell Computers Bilimora. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-white hover:underline">About</Link>
            <Link to="/services" className="hover:text-white hover:underline">Services</Link>
            <Link to="/admin" className="text-gray-500 hover:text-[#febd69] hover:underline">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
