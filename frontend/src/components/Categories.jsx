import React from 'react';
import { Link } from 'react-router-dom';
import { Laptop, Printer, Mouse, Monitor, Gamepad2, Wifi } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      id: 'laptops',
      name: 'Laptops',
      icon: Laptop,
      description: 'Premium laptops for work & gaming',
      count: '30+ Products',
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'printers',
      name: 'Printers',
      icon: Printer,
      description: 'Home & office printing solutions',
      count: '30+ Products',
      color: 'from-green-500 to-green-600'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: Mouse,
      description: 'Essential computer peripherals',
      count: '30+ Products',
      color: 'from-purple-500 to-purple-600'
    },
    {
      id: 'desktops',
      name: 'Desktops',
      icon: Monitor,
      description: 'Custom desktop solutions',
      count: '30+ Products',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 'gaming',
      name: 'Gaming',
      icon: Gamepad2,
      description: 'Gaming laptops & accessories',
      count: '30+ Products',
      color: 'from-red-500 to-red-600'
    },
    {
      id: 'networking',
      name: 'Networking',
      icon: Wifi,
      description: 'Routers & networking gear',
      count: '30+ Products',
      color: 'from-indigo-500 to-indigo-600'
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">
            Explore Our Categories
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Discover premium computing solutions across all categories, 
            carefully curated for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <Link
                key={category.id}
                to={`/${category.id}`}
                className="group bg-gray-800 rounded-2xl p-8 hover:bg-gray-700 transition-all duration-300 transform hover:scale-105"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  {category.name}
                </h3>
                
                <p className="text-gray-300 mb-4">
                  {category.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-blue-400 font-semibold">
                    {category.count}
                  </span>
                  <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center group-hover:bg-blue-500 transition-colors duration-300">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
