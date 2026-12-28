import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const DEPARTMENTS = [
  {
    id: 'laptops',
    title: 'Laptops',
    subtitle: 'Work, study & creative machines',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    to: '/laptops',
  },
  {
    id: 'desktops',
    title: 'Desktops',
    subtitle: 'Custom builds & studio towers',
    image: 'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg',
    to: '/desktops',
  },
  {
    id: 'printers',
    title: 'Printers',
    subtitle: 'LaserJet, ink tank & refill care',
    image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
    to: '/printers',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    subtitle: 'Keyboards, mice & essentials',
    image: 'https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg',
    to: '/accessories',
  },
  {
    id: 'gaming',
    title: 'Gaming',
    subtitle: 'High-refresh rigs & peripherals',
    image: 'https://images.pexels.com/photos/7974/pexels-photo.jpg',
    to: '/gaming',
  },
  {
    id: 'networking',
    title: 'Networking',
    subtitle: 'Routers & dependable Wi-Fi',
    image: 'https://images.pexels.com/photos/2582937/pexels-photo-2582937.jpeg',
    to: '/networking',
  },
];

const Categories = () => {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-2">
            Departments
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">
            Shop by Category
          </h2>
        </div>
        <Link
          to="/products"
          className="text-sm font-medium text-[#1b3b4b] border-b border-[#1b3b4b]/30 hover:border-[#b85d3b] hover:text-[#b85d3b] pb-0.5 transition-colors"
        >
          View all products
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEPARTMENTS.map((dept) => (
          <Link
            key={dept.id}
            to={dept.to}
            className="group block bg-white border border-[#e8e3d9] rounded-sm overflow-hidden hover:border-[#1b3b4b]/50 transition-all duration-300"
          >
            <div className="aspect-[16/10] bg-[#f2ede4] overflow-hidden">
              <img
                src={dept.image}
                alt={dept.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-xl font-medium text-[#181816] group-hover:text-[#b85d3b] transition-colors">
                  {dept.title}
                </h3>
                <p className="text-xs text-[#635f57] mt-0.5">{dept.subtitle}</p>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#1b3b4b] group-hover:text-[#b85d3b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
