import React from 'react';
import { Link } from 'react-router-dom';
import { Headphones, RotateCcw, ShieldCheck, Truck } from 'lucide-react';

const CATEGORY_CARDS = [
  {
    id: 'laptops',
    title: 'Laptops for work & study',
    subtitle: 'Apple, Dell, HP, Lenovo & more',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    to: '/laptops',
    cta: 'Shop laptops',
  },
  {
    id: 'desktops',
    title: 'Desktops & gaming rigs',
    subtitle: 'Custom & branded PC towers',
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg',
    to: '/desktops',
    cta: 'Shop desktops',
  },
  {
    id: 'printers',
    title: 'Printers & ink tanks',
    subtitle: 'Home & office printing solutions',
    image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
    to: '/printers',
    cta: 'Shop printers',
  },
  {
    id: 'accessories',
    title: 'Keyboards, mice & gear',
    subtitle: 'Essential computer accessories',
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg',
    to: '/accessories',
    cta: 'Shop accessories',
  },
];

const MORE_CATEGORIES = [
  { id: 'gaming', name: 'Gaming', image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg', to: '/gaming' },
  { id: 'networking', name: 'Networking & Wi-Fi', image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg', to: '/networking' },
  { id: 'services', name: 'Repairs & Refills', image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg', to: '/services' },
  { id: 'all', name: 'View All Products', image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg', to: '/products' },
];

const Categories = () => {
  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 md:-mt-20 relative z-20 space-y-5">
      {/* 4-Column Primary Amazon-style Category Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {CATEGORY_CARDS.map((card) => (
          <div
            key={card.id}
            className="bg-white border border-[#e3e6e6] rounded-md p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <h2 className="text-lg font-bold text-[#0f1111] leading-snug mb-3">{card.title}</h2>
              <Link to={card.to} className="block overflow-hidden rounded bg-[#f7f8f8] aspect-[4/3] mb-3">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <p className="text-xs text-[#565959] mb-3">{card.subtitle}</p>
            </div>
            <Link to={card.to} className="retail-link text-xs font-medium">
              {card.cta}
            </Link>
          </div>
        ))}
      </div>

      {/* Store Trust Strip */}
      <div className="bg-white border border-[#e3e6e6] rounded-md px-5 py-4 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#f0f2f2] flex items-center justify-center text-[#007185] flex-shrink-0">
            <Truck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#0f1111]">Free Delivery</div>
            <div className="text-xs text-[#565959]">On orders above ₹25,000</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#f0f2f2] flex items-center justify-center text-[#007185] flex-shrink-0">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#0f1111]">100% Genuine</div>
            <div className="text-xs text-[#565959]">Official brand warranty</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#f0f2f2] flex items-center justify-center text-[#007185] flex-shrink-0">
            <Headphones className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#0f1111]">Local Store Support</div>
            <div className="text-xs text-[#565959]">Same-day help in Bilimora</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#f0f2f2] flex items-center justify-center text-[#007185] flex-shrink-0">
            <RotateCcw className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold text-[#0f1111]">Easy Returns</div>
            <div className="text-xs text-[#565959]">7-day replacement support</div>
          </div>
        </div>
      </div>

      {/* Compact Secondary Categories Strip */}
      <div className="bg-white border border-[#e3e6e6] rounded-md p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-[#0f1111]">Explore more departments</h2>
          <Link to="/products" className="retail-link text-xs font-medium">
            See all products
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {MORE_CATEGORIES.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group flex flex-col items-center text-center p-3 rounded-md border border-[#e3e6e6] hover:border-[#007185] transition-colors bg-[#f7f8f8]"
            >
              <div className="w-full h-24 rounded overflow-hidden mb-2.5 bg-white">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <span className="text-sm font-semibold text-[#0f1111] group-hover:text-[#c7511f]">
                {item.name}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
