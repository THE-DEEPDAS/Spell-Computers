import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-[#faf8f4] border-b border-[#e8e3d9]">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Editorial Copy */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold">
              <span className="w-8 h-px bg-[#b85d3b]" />
              <span>Bilimora · Gujarat · Since 2010</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.08] tracking-tight text-[#181816]">
              Thoughtful technology, chosen to last.
            </h1>

            <p className="text-base text-[#635f57] leading-relaxed max-w-lg">
              Genuine laptops, custom desktops, reliable printers, and personal technical care from a local store Bilimora has trusted for over thirteen years.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <Link
                to="/products"
                className="btn-primary inline-flex items-center gap-2.5 px-7 py-3.5 text-sm tracking-wide"
              >
                Explore Catalog
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/services"
                className="text-sm font-medium text-[#1b3b4b] border-b border-[#1b3b4b]/40 hover:border-[#b85d3b] hover:text-[#b85d3b] pb-1 transition-colors"
              >
                Repairs &amp; Support
              </Link>
            </div>

            {/* Quiet Heritage Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 mt-4 border-t border-[#e8e3d9] max-w-md">
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#181816]">13+</div>
                <div className="text-xs text-[#635f57] mt-1">Years in Bilimora</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#181816]">5,000+</div>
                <div className="text-xs text-[#635f57] mt-1">Happy Clients</div>
              </div>
              <div>
                <div className="font-display text-2xl sm:text-3xl font-medium text-[#181816]">Same Day</div>
                <div className="text-xs text-[#635f57] mt-1">Local Care</div>
              </div>
            </div>
          </div>

          {/* Right: Framed Architectural Product Visual */}
          <div className="lg:col-span-6">
            <div className="relative">
              {/* Subtle geometric offset frame */}
              <div className="hidden sm:block absolute -bottom-4 -right-4 inset-0 border border-[#d6cfc2] rounded-sm pointer-events-none" />
              <div className="relative bg-[#f2ede4] rounded-sm overflow-hidden border border-[#e8e3d9] aspect-[4/3]">
                <img
                  src="https://images.pexels.com/photos/18105/pexels-photo.jpg"
                  alt="Premium laptops at Spell Computers Bilimora"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto bg-[#faf8f4]/95 backdrop-blur-sm border border-[#e8e3d9] px-5 py-3.5 rounded-sm">
                  <div className="text-[10px] uppercase tracking-[0.2em] text-[#b85d3b] font-semibold">
                    In Store &amp; Online
                  </div>
                  <div className="font-display text-base text-[#181816] mt-0.5">
                    Apple · Dell · HP · Lenovo · ASUS
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
