import React from 'react';
import { CheckCircle2, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#eaeded] py-8 px-4">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="bg-white border border-[#e3e6e6] rounded-md p-8">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#007185] mb-2">
            <ShieldCheck className="h-4 w-4" />
            Since 2010 • Bilimora, Gujarat
          </div>
          <h1 className="text-3xl font-bold text-[#0f1111] mb-4">About Spell Computers</h1>
          <p className="text-sm text-[#333] leading-relaxed mb-3">
            Welcome to Spell Computers — your trusted technology store and service center in Bilimora. We specialize in carefully selected laptops, desktops, printers, genuine accessories, and reliable repair solutions for homes, students, and businesses.
          </p>
          <p className="text-sm text-[#333] leading-relaxed">
            Our team combines hands-on technical expertise with transparent pricing and customer-first after-sales support — serving over 5,000+ satisfied customers across Bilimora and South Gujarat.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#e3e6e6] rounded-md p-6">
            <h2 className="text-lg font-bold text-[#0f1111] mb-3">Why Shop With Us</h2>
            <ul className="space-y-2 text-sm text-[#333]">
              {[
                '100% genuine products with official warranty',
                'Experienced technicians and certified replacements',
                'Same-day diagnostics and local support options',
                'Personalized PC builds for home, gaming & office',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#007600] flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#e3e6e6] rounded-md p-6 space-y-3 text-sm text-[#333]">
            <h2 className="text-lg font-bold text-[#0f1111] mb-2">Visit Our Store</h2>
            <div className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-[#007185] flex-shrink-0 mt-0.5" />
              <a
                href="https://share.google/UTdJRf3PvUIoLGC6y"
                target="_blank"
                rel="noopener noreferrer"
                className="retail-link"
              >
                Below Snehal Hospital, Bilimora, Gujarat 396321
              </a>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-[#007185]" />
              <a href="tel:+919825759660" className="retail-link">+91 98257 59660</a>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-[#007185]" />
              <a href="mailto:sphitesh@gmail.com" className="retail-link">sphitesh@gmail.com</a>
            </div>
            <div className="text-xs text-[#565959] pt-2 border-t border-gray-200">
              Mon–Sat: 9:00 AM – 8:00 PM • Sunday: 10:00 AM – 6:00 PM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
