import React from 'react';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Patel',
      role: 'Patel Enterprises',
      content:
        'Spell Computers has been our trusted partner for over 5 years. Their technical support is fast and they always deliver genuine products.',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      role: 'Software Developer',
      content:
        'Bought my laptop from Spell Computers and the setup was seamless. They helped me pick the right configuration for development work.',
      rating: 5,
    },
    {
      name: 'Amit Kumar',
      role: 'Student, Gujarat University',
      content:
        'Competitive pricing and reliable after-sales support. They installed everything I needed and explained warranty coverage clearly.',
      rating: 5,
    },
    {
      name: 'Meera Desai',
      role: "St. Mary's School",
      content:
        'We equipped our computer lab through Spell Computers. Smooth delivery, clean installation, and helpful staff training.',
      rating: 5,
    },
    {
      name: 'Vikram Singh',
      role: 'Gaming Enthusiast',
      content:
        'Best gaming laptop experience in Bilimora. Great recommendations on accessories, cooling, and upgrades.',
      rating: 5,
    },
    {
      name: 'Sunita Verma',
      role: 'Bilimora Resident',
      content:
        'Very trustworthy local store. Delivered and set up our home PC and Wi-Fi printer the very same day.',
      rating: 5,
    },
  ];

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 mt-5">
      <div className="bg-white border border-[#e3e6e6] rounded-md p-5 sm:p-6">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0f1111]">
            Customer Reviews
          </h2>
          <p className="text-xs text-[#565959] mt-0.5">
            Trusted by 5,000+ customers across Bilimora and South Gujarat since 2010
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, index) => (
            <div
              key={index}
              className="border border-[#e3e6e6] rounded-md p-4 bg-[#fafafa]"
            >
              <div className="flex items-center gap-0.5 mb-2">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-[#ffa41c] fill-[#ffa41c]" />
                ))}
                <span className="ml-2 text-xs font-semibold text-[#c7511f]">Verified Buyer</span>
              </div>
              <p className="text-sm text-[#0f1111] leading-relaxed mb-3">
                "{t.content}"
              </p>
              <div className="text-xs">
                <span className="font-bold text-[#0f1111]">{t.name}</span>
                <span className="text-[#565959]"> — {t.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
