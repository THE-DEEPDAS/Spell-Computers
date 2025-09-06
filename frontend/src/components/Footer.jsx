import React from "react";
import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Youtube,
} from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mr-4">
                <span className="text-2xl font-bold text-white">S</span>
              </div>
              <div>
                <h3 className="text-2xl font-bold">Spell Computers</h3>
                <p className="text-blue-400">BILIMORA</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Your trusted computer partner in Bilimora since 2010. We provide
              premium laptops, printers, accessories, and expert technical
              support to over 5000+ satisfied customers.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/laptops"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  Laptops
                </Link>
              </li>
              <li>
                <Link
                  to="/printers"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  Printers
                </Link>
              </li>
              <li>
                <Link
                  to="/accessories"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  Accessories
                </Link>
              </li>
              <li>
                <Link
                  to="/desktops"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  Desktops
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div
                  href="https://share.google/UTdJRf3PvUIoLGC6y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  <a
                    href="https://share.google/UTdJRf3PvUIoLGC6y"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <p>Below Snehal Hospital</p>
                    <p>Bilimora, Gujarat 396321</p>
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <a
                  href="tel:+919825759660"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  +91 98257 59660
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <a
                  href="mailto:sphitesh@gmail.com"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  sphitesh@gmail.com
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-300">Mon-Sat: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-300">Sunday: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} Spell Computers Bilimora. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                to="/privacy"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                to="/terms"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
              >
                Terms of Service
              </Link>
              <Link
                to="/warranty"
                className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
              >
                Warranty
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;