import React from 'react';
import { Award, Check, Clock, Headphones, Shield, Truck, Wrench } from 'lucide-react';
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
      brand: 'Spell Service',
      features: ['Hardware Repair', 'Software Installation', 'Virus & Malware Removal', 'System Optimization'],
    },
    {
      id: 'service-warranty-returns',
      icon: Shield,
      title: 'Warranty & Returns',
      description: 'Comprehensive warranty handling and return support',
      price: 499,
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      brand: 'Spell Service',
      features: ['Warranty Registration', 'Claims Support', 'Quick Replacements', 'Genuine Parts'],
    },
    {
      id: 'service-on-site-repair',
      icon: Truck,
      title: 'On-site Repair',
      description: 'Technician visit to diagnose and repair hardware issues at your location',
      price: 999,
      image: 'https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg',
      brand: 'Spell Service',
      features: ['Home Visit', 'Office Visit', 'Diagnostics', 'Minor Repairs'],
    },
    {
      id: 'service-24-7-support',
      icon: Headphones,
      title: 'Priority Support Plan',
      description: 'Fast help via phone, WhatsApp, and email for home or office',
      price: 299,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      brand: 'Spell Service',
      features: ['Phone Support', 'WhatsApp Support', 'Email Support', 'Remote Assistance'],
    },
    {
      id: 'service-same-day',
      icon: Clock,
      title: 'Same Day Diagnostics',
      description: 'Quick turnaround for urgent repairs and diagnostics in Bilimora',
      price: 699,
      image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg',
      brand: 'Spell Service',
      features: ['Express Diagnostics', 'Priority Repairs', 'Fast Parts Sourcing'],
    },
    {
      id: 'service-quality-assurance',
      icon: Award,
      title: 'Full System Tune-up',
      description: 'Complete cleaning, thermal check, and optimization service',
      price: 399,
      image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
      brand: 'Spell Service',
      features: ['Genuine Parts', 'Quality Testing', 'Performance Check'],
    },
    {
      id: 'service-printer-refill',
      icon: Wrench,
      title: 'Printer Cartridge Refill',
      description: 'Fast and reliable cartridge refilling for most printer models',
      price: 199,
      image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
      brand: 'Spell Service',
      features: ['Color & Black Refills', 'Compatible Options', 'Drop-off & Pickup'],
    },
    {
      id: 'service-ink-head-clean',
      icon: Wrench,
      title: 'Ink Refill & Head Cleaning',
      description: 'Ink tank refills and printhead maintenance to restore print quality',
      price: 249,
      image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg',
      brand: 'Spell Service',
      features: ['Ink Tank Refill', 'Head Cleaning', 'Nozzle Check', 'Color Calibration'],
    },
    {
      id: 'service-printer-servicing',
      icon: Truck,
      title: 'Printer Servicing',
      description: 'Full printer servicing including rollers, firmware updates, and parts replacement',
      price: 799,
      image: 'https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg',
      brand: 'Spell Service',
      features: ['Roller Replacement', 'Firmware Update', 'Alignment', 'Preventive Maintenance'],
    },
    {
      id: 'service-battery-replacement',
      icon: Shield,
      title: 'Laptop Battery Replacement',
      description: 'Genuine and high-quality replacement batteries with warranty',
      price: 1499,
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      brand: 'Spell Service',
      features: ['Battery Health Check', 'Fast Replacement', 'Warranty Included'],
    },
    {
      id: 'service-data-recovery',
      icon: Wrench,
      title: 'Data Recovery',
      description: 'Recover lost data from HDDs, SSDs, USB drives and memory cards',
      price: 2499,
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      brand: 'Spell Service',
      features: ['Logical Recovery', 'Assessment', 'Confidential Handling'],
    },
    {
      id: 'service-network-setup',
      icon: Headphones,
      title: 'Network Setup & Security',
      description: 'Home and office Wi-Fi & router installations with security setup',
      price: 1199,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      brand: 'Spell Service',
      features: ['Wi-Fi Setup', 'Router Configuration', 'Security Hardening'],
    },
    {
      id: 'service-os-install',
      icon: Truck,
      title: 'Software & OS Installation',
      description: 'Windows, Linux and macOS installations, upgrades and driver setup',
      price: 599,
      image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg',
      brand: 'Spell Service',
      features: ['Fresh Install', 'Driver Setup', 'System Tuning'],
    },
    {
      id: 'service-hardware-upgrades',
      icon: Shield,
      title: 'Hardware Upgrades',
      description: 'RAM, SSD and GPU upgrades to boost laptop or desktop speed',
      price: 899,
      image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg',
      brand: 'Spell Service',
      features: ['RAM Upgrades', 'SSD/HDD Installation', 'Thermal Paste Service'],
    },
    {
      id: 'service-custom-pc',
      icon: Wrench,
      title: 'Custom PC Builds',
      description: 'Tailored PC builds for gaming, editing and office workloads',
      price: 4999,
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      brand: 'Spell Service',
      features: ['Component Selection', 'Assembly & Testing', 'Cable Management'],
    },
  ];

  const { addToCart } = useCart();

  const handleAddService = (service) => {
    addToCart({
      id: service.id,
      name: service.title,
      price: service.price,
      image: service.image,
      brand: service.brand,
      category: 'services',
    });
  };

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 mt-5">
      <div className="bg-white border border-[#e3e6e6] rounded-md p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0f1111]">
              Repair, Refill &amp; Installation Services
            </h2>
            <p className="text-xs text-[#565959] mt-0.5">
              Professional technicians in Bilimora — book directly online or visit our store
            </p>
          </div>
          <a href="tel:+919825759660" className="retail-link text-sm font-medium">
            Call +91 98257 59660
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="border border-[#e3e6e6] rounded-md p-5 bg-[#fafafa] hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-md bg-[#232f3e] text-[#febd69] flex items-center justify-center flex-shrink-0">
                        <IconComponent className="w-5 h-5" />
                      </div>
                      <h3 className="text-base font-bold text-[#0f1111] leading-snug">
                        {service.title}
                      </h3>
                    </div>
                    <div className="text-lg font-bold text-[#0f1111] whitespace-nowrap tabular-nums">
                      ₹{service.price.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <p className="text-xs text-[#565959] leading-relaxed mb-3">
                    {service.description}
                  </p>

                  <ul className="space-y-1.5 mb-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-[#333]">
                        <Check className="h-3.5 w-3.5 text-[#007600] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddService(service)}
                  className="btn-cart w-full py-2 text-xs font-medium"
                >
                  Book Service • ₹{service.price.toLocaleString('en-IN')}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
