import React from 'react';
import { Wrench, Shield, Truck, Headphones, Clock, Award } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: 'Technical Support',
      description: 'Expert technical assistance for all your computer needs',
      features: ['Hardware Repair', 'Software Installation', 'Virus & Malware Removal', 'System Optimization']
    },
    {
      icon: Shield,
      title: 'Warranty & Returns',
      description: 'Comprehensive warranty handling and return support',
      features: ['Warranty Registration', 'Claims Support', 'Quick Replacements', 'Genuine Parts']
    },
    {
      icon: Truck,
      title: 'On-site Repair',
      description: 'Technician visit to diagnose and repair hardware issues at your location',
      features: ['Home Visit', 'Office Visit', 'Diagnostics', 'Minor Repairs']
    },
    {
      icon: Headphones,
      title: '24/7 Customer Support',
      description: 'Round-the-clock help via phone, chat and email',
      features: ['Phone Support', 'WhatsApp Support', 'Email Support', 'Live Chat']
    },
    {
      icon: Clock,
      title: 'Same Day Service',
      description: 'Quick turnaround for urgent repairs and diagnostics',
      features: ['Express Diagnostics', 'Priority Repairs', 'Fast Parts Sourcing']
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Premium products and guaranteed satisfaction',
      features: ['Genuine Parts', 'Quality Testing', 'Customer Satisfaction']
    },
    {
      icon: Wrench,
      title: 'Printer Cartridge Refill',
      description: 'Fast and reliable cartridge refilling for most printer models',
      features: ['Color & Black Refills', 'Genuine/Compatible Options', 'Drop-off & Pickup']
    },
    {
      icon: Wrench,
      title: 'Ink Refill & Head Cleaning',
      description: 'Ink tank refills and printhead maintenance to restore print quality',
      features: ['Ink Tank Refill', 'Head Cleaning', 'Nozzle Check', 'Color Calibration']
    },
    {
      icon: Truck,
      title: 'Printer Servicing',
      description: 'Full printer servicing including rollers, firmware updates, and parts replacement',
      features: ['Roller Replacement', 'Firmware Update', 'Alignment', 'Preventive Maintenance']
    },
    {
      icon: Shield,
      title: 'Laptop Battery Replacement',
      description: 'Genuine and high-quality replacement batteries with warranty',
      features: ['Battery Health Diagnostics', 'Fast Replacement', 'Warranty Included']
    },
    {
      icon: Wrench,
      title: 'Data Recovery',
      description: 'Recover lost data from HDDs, SSDs, USB drives and memory cards',
      features: ['Logical Recovery', 'Physical Recovery Assessment', 'Secure Handling']
    },
    {
      icon: Headphones,
      title: 'Network Setup & Security',
      description: 'Home and office network installations with security best practices',
      features: ['Wi-Fi Setup', 'Router Configuration', 'VPN & Firewall Setup']
    },
    {
      icon: Truck,
      title: 'Software & OS Installation',
      description: 'Windows, Linux and macOS installations, upgrades and license setup',
      features: ['Fresh Install', 'Upgrade', 'Driver Installation', 'System Tuning']
    },
    {
      icon: Shield,
      title: 'Hardware Upgrades',
      description: 'Memory, storage and GPU upgrades to boost performance',
      features: ['RAM Upgrades', 'SSD/HDD Installation', 'GPU Upgrades', 'Thermal Paste Service']
    },
    {
      icon: Wrench,
      title: 'Custom PC Builds',
      description: 'Tailored PC builds for gaming, content creation and professional use',
      features: ['Component Selection', 'Assembly & Testing', 'Cable Management', 'Benchmarking']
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
