import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Rajesh Patel',
      role: 'Business Owner',
      company: 'Patel Enterprises',
      content: 'Spell Computers has been our trusted partner for over 5 years. Their technical support is exceptional and they always deliver quality products.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
    },
    {
      name: 'Priya Sharma',
      role: 'Software Developer',
      company: 'Tech Solutions Ltd',
      content: 'I bought my laptop from Spell Computers and the service was outstanding. They helped me choose the perfect configuration for my development work.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg'
    },
    {
      name: 'Amit Kumar',
      role: 'Student',
      company: 'Gujarat University',
      content: 'Great prices and excellent after-sales support. They installed all the software I needed and provided training on how to use my new laptop.',
      rating: 5,
      image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg'
    },
    {
      name: 'Meera Desai',
      role: 'Teacher',
      company: 'St. Mary\'s School',
      content: 'We equipped our computer lab with products from Spell Computers. The installation was smooth and they provided excellent training for our staff.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3777946/pexels-photo-3777946.jpeg'
    },
    {
      name: 'Vikram Singh',
      role: 'Gaming Enthusiast',
      company: 'Gaming Community',
      content: 'Best gaming laptop I\'ve ever owned! Spell Computers helped me build the perfect gaming setup with great accessories and support.',
      rating: 5,
      image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg'
    },
    {
      name: 'Sunita Verma',
      role: 'Home User',
      company: 'Bilimora Resident',
      content: 'I was worried about buying a computer online, but Spell Computers made it so easy. They delivered and set up everything perfectly.',
      rating: 5,
      image: 'https://images.pexels.com/photos/3777944/pexels-photo-3777944.jpeg'
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our valued customers 
            have to say about their experience with Spell Computers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-800 rounded-2xl p-8 hover:bg-gray-700 transition-all duration-300 transform hover:scale-105 border border-gray-700"
            >
              <div className="flex items-center mb-6">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <h4 className="text-xl font-bold text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-400 text-sm">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-blue-500">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              <div className="relative">
                <Quote className="w-8 h-8 text-blue-400 mb-4" />
                <p className="text-gray-300 leading-relaxed">
                  "{testimonial.content}"
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 inline-block p-1 rounded-2xl">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-300">
              Read More Reviews
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
