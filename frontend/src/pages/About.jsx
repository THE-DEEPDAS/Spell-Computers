import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-[#faf8f4] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold">
            Our Story · Bilimora · Since 2010
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#181816] leading-tight">
            Built on honest advice and lasting care.
          </h1>
          <p className="text-base text-[#635f57] leading-relaxed">
            Spell Computers began in Bilimora with a simple belief: buying or repairing a computer should feel straightforward, personal, and dependable.
          </p>
        </div>

        <div className="craft-divider" />

        <div className="grid md:grid-cols-2 gap-10 text-sm text-[#3b3934] leading-relaxed">
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-medium text-[#181816]">What We Stand For</h2>
            <p>
              Whether you are a student choosing your first laptop, a family setting up a home printer, or a business equipping an office, we focus on recommending what truly fits your needs — never what is easiest to oversell.
            </p>
            <p>
              Every product we carry is backed by genuine manufacturer warranty and supported locally by our own technicians.
            </p>
          </div>

          <div className="paper-card p-6 space-y-4">
            <h2 className="font-display text-xl font-medium text-[#181816]">Visit Our Store</h2>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#b85d3b] flex-shrink-0 mt-1" />
                <a
                  href="https://share.google/UTdJRf3PvUIoLGC6y"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link"
                >
                  Below Snehal Hospital, Bilimora, Gujarat 396321
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#b85d3b]" />
                <a href="tel:+919825759660" className="editorial-link">+91 98257 59660</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#b85d3b]" />
                <a href="mailto:sphitesh@gmail.com" className="editorial-link">sphitesh@gmail.com</a>
              </div>
            </div>
            <div className="text-xs text-[#635f57] pt-3 border-t border-[#e8e3d9]">
              Mon–Sat: 9:00 AM – 8:00 PM · Sunday: 10:00 AM – 6:00 PM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
