import React from 'react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Patel',
      role: 'Patel Enterprises, Bilimora',
      content:
        'Spell Computers has looked after our office systems for over five years. Honest advice, genuine parts, and quick turnaround every time.',
    },
    {
      name: 'Priya Sharma',
      role: 'Software Developer',
      content:
        'They helped me pick the exact laptop configuration I needed for work without pushing anything unnecessary. Truly thoughtful service.',
    },
    {
      name: 'Meera Desai',
      role: "St. Mary's School",
      content:
        'We outfitted our entire computer lab through Spell Computers. Clean installation, dependable follow-up, and fair pricing.',
    },
  ];

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className="mb-10">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-2">
          Community Voices
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">
          Trusted Across Bilimora
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((t, index) => (
          <figure key={index} className="border-t border-[#d6cfc2] pt-6 flex flex-col justify-between">
            <blockquote className="font-display text-lg text-[#181816] leading-relaxed mb-6">
              “{t.content}”
            </blockquote>
            <figcaption className="text-xs">
              <div className="font-semibold text-[#181816]">{t.name}</div>
              <div className="text-[#635f57] mt-0.5">{t.role}</div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
