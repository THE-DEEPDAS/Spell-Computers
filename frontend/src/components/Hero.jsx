import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 'laptops',
    eyebrow: 'Authorized Sales & Service • Bilimora',
    title: 'Latest Laptops & Ultrabooks',
    subtitle: 'Genuine Apple, Dell, HP, Lenovo & ASUS laptops with full manufacturer warranty and same-day setup.',
    ctaLabel: 'Shop Laptops',
    ctaTo: '/laptops',
    secondaryLabel: 'Browse All',
    secondaryTo: '/products',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    bg: 'from-[#0f2942] via-[#133554] to-[#0b1f33]',
  },
  {
    id: 'gaming',
    eyebrow: 'High Performance Computing',
    title: 'Custom Gaming Desktops & Gear',
    subtitle: 'Upgrade-ready RTX gaming towers, 144Hz laptops, mechanical keyboards & precision mice.',
    ctaLabel: 'Shop Gaming',
    ctaTo: '/gaming',
    secondaryLabel: 'Shop Desktops',
    secondaryTo: '/desktops',
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg',
    bg: 'from-[#1a1f2c] via-[#232f3e] to-[#131921]',
  },
  {
    id: 'printers',
    eyebrow: 'Home & Office Essentials',
    title: 'Reliable Printers & Expert Repairs',
    subtitle: 'LaserJet & Ink Tank printers plus fast cartridge refilling, on-site repairs & networking support.',
    ctaLabel: 'Shop Printers',
    ctaTo: '/printers',
    secondaryLabel: 'Book Service',
    secondaryTo: '/services',
    image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
    bg: 'from-[#1b3a4b] via-[#1d4e5f] to-[#112a36]',
  },
];

const Hero = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[activeIndex];
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % SLIDES.length);

  return (
    <section className="relative w-full overflow-hidden">
      <div className={`relative bg-gradient-to-r ${slide.bg} text-white transition-all duration-500`}>
        {/* Subtle right-side hero photo */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-1/2 overflow-hidden">
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover opacity-45"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} via-transparent to-transparent`} />
        </div>

        {/* Bottom fade into light retail canvas */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#eaeded] via-[#eaeded]/40 to-transparent pointer-events-none z-10" />

        <div className="max-w-[1440px] mx-auto px-6 sm:px-12 py-14 sm:py-16 md:pb-32 md:pt-16 relative z-20">
          <div className="max-w-xl">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#febd69] mb-2">
              {slide.eyebrow}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
              {slide.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-gray-200 leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={slide.ctaTo}
                className="btn-buy px-6 py-2.5 text-sm font-semibold inline-flex items-center"
              >
                {slide.ctaLabel}
              </Link>
              <Link
                to={slide.secondaryTo}
                className="px-5 py-2.5 rounded-full border border-white/60 hover:bg-white/10 text-white text-sm font-medium transition-colors"
              >
                {slide.secondaryLabel}
              </Link>
            </div>
          </div>
        </div>

        {/* Prev / Next Arrows */}
        <button
          type="button"
          aria-label="Previous slide"
          onClick={goPrev}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded hover:bg-black/25 text-white/90 hover:text-white transition"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={goNext}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-30 p-2 rounded hover:bg-black/25 text-white/90 hover:text-white transition"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
