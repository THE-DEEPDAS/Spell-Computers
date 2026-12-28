import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1b3b4b] text-[#e8e3d9] mt-auto">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-2xl text-[#faf8f4] tracking-tight">
              Spell Computers
            </div>
            <p className="text-sm text-[#cbd5d9] leading-relaxed max-w-sm">
              Curated laptops, desktops, printers, and honest technical care — proudly serving Bilimora and South Gujarat since 2010.
            </p>
            <div className="space-y-2 pt-2 text-xs text-[#d7e0e3]">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#e09d7f] flex-shrink-0 mt-0.5" />
                <a
                  href="https://share.google/UTdJRf3PvUIoLGC6y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Below Snehal Hospital, Bilimora, Gujarat 396321
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#e09d7f] flex-shrink-0" />
                <a href="tel:+919825759660" className="hover:text-white transition-colors">
                  +91 98257 59660
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#e09d7f] flex-shrink-0" />
                <a href="mailto:sphitesh@gmail.com" className="hover:text-white transition-colors">
                  sphitesh@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Collections */}
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#e09d7f] font-semibold mb-4">
              Catalog
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d7e0e3]">
              <li><Link to="/laptops" className="hover:text-white transition-colors">Laptops</Link></li>
              <li><Link to="/desktops" className="hover:text-white transition-colors">Desktops</Link></li>
              <li><Link to="/printers" className="hover:text-white transition-colors">Printers</Link></li>
              <li><Link to="/accessories" className="hover:text-white transition-colors">Accessories</Link></li>
              <li><Link to="/gaming" className="hover:text-white transition-colors">Gaming</Link></li>
              <li><Link to="/networking" className="hover:text-white transition-colors">Networking</Link></li>
            </ul>
          </div>

          {/* Care & Account */}
          <div className="md:col-span-2">
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#e09d7f] font-semibold mb-4">
              Store
            </h4>
            <ul className="space-y-2.5 text-sm text-[#d7e0e3]">
              <li><Link to="/services" className="hover:text-white transition-colors">Repair &amp; Services</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
              <li><Link to="/account" className="hover:text-white transition-colors">My Account</Link></li>
              <li><Link to="/cart" className="hover:text-white transition-colors">Shopping Bag</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
            </ul>
          </div>

          {/* Hours */}
          <div className="md:col-span-3">
            <h4 className="text-xs uppercase tracking-[0.18em] text-[#e09d7f] font-semibold mb-4">
              Hours
            </h4>
            <div className="space-y-2 text-sm text-[#d7e0e3]">
              <div className="flex justify-between">
                <span>Monday – Saturday</span>
                <span className="text-white">9:00 AM – 8:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-white">10:00 AM – 6:00 PM</span>
              </div>
            </div>
            <p className="text-xs text-[#9cb3bd] mt-4">
              Same-day diagnostics and pickup available locally in Bilimora.
            </p>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#a9bdc6]">
          <p>© {currentYear} Spell Computers Bilimora. Crafted with care in Gujarat.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">About</Link>
            <Link to="/services" className="hover:text-white transition-colors">Services</Link>
            <Link to="/admin" className="text-[#9cb3bd]/70 hover:text-[#e09d7f] transition-colors">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
