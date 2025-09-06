import React from 'react';
import { Wrench, Shield, Truck, Headphones, Clock, Award } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: 'Technical Support',
      description: 'Expert technical assistance for all your computer needs',
      features: ['Hardware Repair', 'Software Installation', 'Virus Removal', 'System Optimization']
    },
    {
      icon: Shield,
      title: 'Warranty Service',
      description: 'Comprehensive warranty coverage on all products',
      features: ['Extended Warranty', 'Quick Replacement', 'Authorized Service', 'Genuine Parts']
    },
    {
      icon: Truck,
      title: 'Affordable Installation',
      description: 'Professional installation and setup services',
      features: ['Home Installation', 'Office Setup', 'Network Configuration', 'Training Support']
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support',
      features: ['Phone Support', 'WhatsApp Support', 'Email Support', 'Live Chat']
    },
    {
      icon: Clock,
      title: 'Same Day Service',
      description: 'Quick turnaround for urgent repairs',
      features: ['Express Service', 'Priority Support', 'Emergency Repairs', 'Quick Diagnostics']
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Premium products and guaranteed satisfaction',
      features: ['Genuine Products', 'Quality Testing', 'Customer Satisfaction', 'Best Prices']
    }
  ];

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Our Premium Services
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We don't just sell computers, we provide complete solutions 
            with exceptional service and support
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-900 rounded-2xl p-8 hover:bg-gray-800 transition-all duration-300 transform hover:scale-105 border border-gray-800"
              >
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-300 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-400">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 inline-block p-1 rounded-2xl">
            <button className="bg-black text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-900 transition-colors duration-300">
              Contact Us for Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
