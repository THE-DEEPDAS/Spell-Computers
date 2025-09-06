import React from 'react';
import { Wrench, Shield, Truck, Headphones, Clock, Award } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Services = () => {
  const services = [
    {
      id: 'service-technical-support',
      icon: Wrench,
      title: 'Technical Support',
      description: 'Expert technical assistance for all your computer needs',
      price: 799,
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
      brand: 'Service',
      features: ['Hardware Repair', 'Software Installation', 'Virus & Malware Removal', 'System Optimization']
    },
    {
      id: 'service-warranty-returns',
      icon: Shield,
      title: 'Warranty & Returns',
      description: 'Comprehensive warranty handling and return support',
      price: 499,
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      brand: 'Service',
      features: ['Warranty Registration', 'Claims Support', 'Quick Replacements', 'Genuine Parts']
    },
    {
      id: 'service-on-site-repair',
      icon: Truck,
      title: 'On-site Repair',
      description: 'Technician visit to diagnose and repair hardware issues at your location',
      price: 999,
      image: 'https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg',
      brand: 'Service',
      features: ['Home Visit', 'Office Visit', 'Diagnostics', 'Minor Repairs']
    },
    {
      id: 'service-24-7-support',
      icon: Headphones,
      title: '24/7 Customer Support',
      description: 'Round-the-clock help via phone, chat and email',
      price: 299,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      brand: 'Service',
      features: ['Phone Support', 'WhatsApp Support', 'Email Support', 'Live Chat']
    },
    {
      id: 'service-same-day',
      icon: Clock,
      title: 'Same Day Service',
      description: 'Quick turnaround for urgent repairs and diagnostics',
      price: 699,
      image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg',
      brand: 'Service',
      features: ['Express Diagnostics', 'Priority Repairs', 'Fast Parts Sourcing']
    },
    {
      id: 'service-quality-assurance',
      icon: Award,
      title: 'Quality Assurance',
      description: 'Premium products and guaranteed satisfaction',
      price: 399,
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
      brand: 'Service',
      features: ['Genuine Parts', 'Quality Testing', 'Customer Satisfaction']
    },
    {
      id: 'service-printer-refill',
      icon: Wrench,
      title: 'Printer Cartridge Refill',
      description: 'Fast and reliable cartridge refilling for most printer models',
      price: 199,
      image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
      brand: 'Service',
      features: ['Color & Black Refills', 'Genuine/Compatible Options', 'Drop-off & Pickup']
    },
    {
      id: 'service-ink-head-clean',
      icon: Wrench,
      title: 'Ink Refill & Head Cleaning',
      description: 'Ink tank refills and printhead maintenance to restore print quality',
      price: 249,
      image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg',
      brand: 'Service',
      features: ['Ink Tank Refill', 'Head Cleaning', 'Nozzle Check', 'Color Calibration']
    },
    {
      id: 'service-printer-servicing',
      icon: Truck,
      title: 'Printer Servicing',
      description: 'Full printer servicing including rollers, firmware updates, and parts replacement',
      price: 799,
      image: 'https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg',
      brand: 'Service',
      features: ['Roller Replacement', 'Firmware Update', 'Alignment', 'Preventive Maintenance']
    },
    {
      id: 'service-battery-replacement',
      icon: Shield,
      title: 'Laptop Battery Replacement',
      description: 'Genuine and high-quality replacement batteries with warranty',
      price: 1499,
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      brand: 'Service',
      features: ['Battery Health Diagnostics', 'Fast Replacement', 'Warranty Included']
    },
    {
      id: 'service-data-recovery',
      icon: Wrench,
      title: 'Data Recovery',
      description: 'Recover lost data from HDDs, SSDs, USB drives and memory cards',
      price: 2499,
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      brand: 'Service',
      features: ['Logical Recovery', 'Physical Recovery Assessment', 'Secure Handling']
    },
    {
      id: 'service-network-setup',
      icon: Headphones,
      title: 'Network Setup & Security',
      description: 'Home and office network installations with security best practices',
      price: 1199,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      brand: 'Service',
      features: ['Wi-Fi Setup', 'Router Configuration', 'VPN & Firewall Setup']
    },
    {
      id: 'service-os-install',
      icon: Truck,
      title: 'Software & OS Installation',
      description: 'Windows, Linux and macOS installations, upgrades and license setup',
      price: 599,
      image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg',
      brand: 'Service',
      features: ['Fresh Install', 'Upgrade', 'Driver Installation', 'System Tuning']
    },
    {
      id: 'service-hardware-upgrades',
      icon: Shield,
      title: 'Hardware Upgrades',
      description: 'Memory, storage and GPU upgrades to boost performance',
      price: 899,
      image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg',
      brand: 'Service',
      features: ['RAM Upgrades', 'SSD/HDD Installation', 'GPU Upgrades', 'Thermal Paste Service']
    },
    {
      id: 'service-custom-pc',
      icon: Wrench,
      title: 'Custom PC Builds',
      description: 'Tailored PC builds for gaming, content creation and professional use',
      price: 4999,
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      brand: 'Service',
      features: ['Component Selection', 'Assembly & Testing', 'Cable Management', 'Benchmarking']
    }
  ];

  const { addToCart } = useCart();

  const handleAddService = (service) => {
    // create a cart item shape similar to products
    const item = {
      id: service.id,
      name: service.title,
      price: service.price,
      image: service.image,
      brand: service.brand,
      category: 'services'
    };
    addToCart(item);
  };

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
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">
                    {service.title}
                  </h3>
                  <div className="text-2xl font-bold text-white">₹{service.price.toLocaleString()}</div>
                </div>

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
                
                <div className="mt-6">
                  <button
                    onClick={() => handleAddService(service)}
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
                  >
                    Add to Cart - ₹{service.price.toLocaleString()}
                  </button>
                </div>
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
