import React, { useState } from 'react';
import { Award, Check, Clock, Headphones, Shield, Truck, Wrench } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Services = () => {
  const services = [
    {
      id: 'service-technical-support',
      icon: Wrench,
      title: 'Technical Support',
      description: 'Hardware repair, software installation, virus removal & tuning.',
      price: 799,
      image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg',
      brand: 'Spell Care',
      features: ['Hardware Repair', 'Software Setup', 'Malware Removal'],
    },
    {
      id: 'service-on-site-repair',
      icon: Truck,
      title: 'On-Site Visit & Repair',
      description: 'Certified technician visit to your home or office in Bilimora.',
      price: 999,
      image: 'https://images.pexels.com/photos/428333/pexels-photo-428333.jpeg',
      brand: 'Spell Care',
      features: ['Home & Office Visit', 'Diagnostics', 'Minor Repairs'],
    },
    {
      id: 'service-same-day',
      icon: Clock,
      title: 'Same-Day Diagnostics',
      description: 'Priority turnaround for urgent laptop or desktop issues.',
      price: 699,
      image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg',
      brand: 'Spell Care',
      features: ['Express Check', 'Priority Queue', 'Clear Estimate'],
    },
    {
      id: 'service-printer-refill',
      icon: Wrench,
      title: 'Printer Cartridge Refill',
      description: 'Clean, dependable cartridge refilling for home and office printers.',
      price: 199,
      image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg',
      brand: 'Spell Care',
      features: ['Black & Color', 'Drop-off & Pickup', 'Test Print'],
    },
    {
      id: 'service-ink-head-clean',
      icon: Award,
      title: 'Ink Refill & Head Cleaning',
      description: 'Tank refill and printhead care to restore sharp print output.',
      price: 249,
      image: 'https://images.pexels.com/photos/4226140/pexels-photo-4226140.jpeg',
      brand: 'Spell Care',
      features: ['Ink Tank Refill', 'Head Cleaning', 'Color Check'],
    },
    {
      id: 'service-printer-servicing',
      icon: Shield,
      title: 'Complete Printer Servicing',
      description: 'Rollers, firmware updates, alignment and preventive maintenance.',
      price: 799,
      image: 'https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg',
      brand: 'Spell Care',
      features: ['Roller Care', 'Firmware Update', 'Alignment'],
    },
    {
      id: 'service-battery-replacement',
      icon: Shield,
      title: 'Laptop Battery Replacement',
      description: 'Reliable replacement batteries tested and backed by warranty.',
      price: 1499,
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      brand: 'Spell Care',
      features: ['Health Check', 'Fast Fitting', 'Warranty Included'],
    },
    {
      id: 'service-data-recovery',
      icon: Wrench,
      title: 'Data Recovery',
      description: 'Careful, confidential recovery from HDDs, SSDs & USB drives.',
      price: 2499,
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      brand: 'Spell Care',
      features: ['Logical Recovery', 'Assessment', 'Private Handling'],
    },
    {
      id: 'service-network-setup',
      icon: Headphones,
      title: 'Network & Wi-Fi Setup',
      description: 'Home and office router installation with secure configuration.',
      price: 1199,
      image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg',
      brand: 'Spell Care',
      features: ['Wi-Fi Planning', 'Router Setup', 'Security Check'],
    },
    {
      id: 'service-os-install',
      icon: Truck,
      title: 'OS & Software Installation',
      description: 'Windows, Linux or macOS fresh install with drivers and tuning.',
      price: 599,
      image: 'https://images.pexels.com/photos/3182765/pexels-photo-3182765.jpeg',
      brand: 'Spell Care',
      features: ['Clean Install', 'Driver Setup', 'Optimization'],
    },
    {
      id: 'service-hardware-upgrades',
      icon: Shield,
      title: 'RAM & SSD Upgrades',
      description: 'Give your laptop or desktop new speed with genuine upgrades.',
      price: 899,
      image: 'https://images.pexels.com/photos/1772123/pexels-photo-1772123.jpeg',
      brand: 'Spell Care',
      features: ['RAM & SSD', 'Data Migration', 'Thermal Paste'],
    },
    {
      id: 'service-custom-pc',
      icon: Wrench,
      title: 'Custom PC Builds',
      description: 'Tailored machines for architecture, editing, business or gaming.',
      price: 4999,
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      brand: 'Spell Care',
      features: ['Part Selection', 'Clean Assembly', 'Stress Testing'],
    },
  ];

  const { addToCart } = useCart();
  const [addedId, setAddedId] = useState('');

  const handleAddService = (service) => {
    addToCart({
      id: service.id,
      name: service.title,
      price: service.price,
      image: service.image,
      brand: service.brand,
      category: 'services',
    });
    setAddedId(service.id);
    setTimeout(() => setAddedId(''), 1200);
  };

  return (
    <section className="bg-[#f2ede4] border-y border-[#e8e3d9] py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-2">
              In-Store &amp; On-Site Care
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">
              Repair &amp; Technical Services
            </h2>
          </div>
          <a
            href="tel:+919825759660"
            className="text-sm font-medium text-[#1b3b4b] border-b border-[#1b3b4b]/30 hover:border-[#b85d3b] hover:text-[#b85d3b] pb-0.5 transition-colors"
          >
            Call +91 98257 59660
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service) => {
            const IconComponent = service.icon;
            const isAdded = addedId === service.id;
            return (
              <div
                key={service.id}
                className="bg-[#faf8f4] border border-[#e3ddd0] rounded-sm p-6 flex flex-col justify-between hover:border-[#1b3b4b]/45 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <IconComponent className="w-5 h-5 text-[#1b3b4b] flex-shrink-0" />
                      <h3 className="font-display text-lg font-medium text-[#181816] leading-snug">
                        {service.title}
                      </h3>
                    </div>
                    <span className="text-base font-semibold text-[#181816] whitespace-nowrap tabular-nums">
                      ₹{service.price.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <p className="text-xs text-[#635f57] leading-relaxed mb-4">
                    {service.description}
                  </p>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 mb-5 text-[11px] text-[#3b3934]">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-[#b85d3b]" />
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleAddService(service)}
                  className="btn-outline w-full py-2 text-xs tracking-wide inline-flex items-center justify-center gap-1.5"
                >
                  {isAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" /> Added to Bag
                    </>
                  ) : (
                    'Book Service'
                  )}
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
