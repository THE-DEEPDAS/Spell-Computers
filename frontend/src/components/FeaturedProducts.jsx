import React from 'react';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const featuredProducts = [
    {
      id: 'laptop-1',
      name: 'MacBook Air M2',
      brand: 'Apple',
      price: 114900,
      originalPrice: 119900,
      category: 'laptops',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      rating: 4.8,
      reviews: 234,
      isFeatured: true,
      inStock: true
    },
    {
      id: 'laptop-2',
      name: 'Dell XPS 13 Plus',
      brand: 'Dell',
      price: 159900,
      originalPrice: 179900,
      category: 'laptops',
      image: 'https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg',
      rating: 4.6,
      reviews: 156,
      isFeatured: true,
      inStock: true
    },
    {
      id: 'printer-1',
      name: 'HP LaserJet Pro M404n',
      brand: 'HP',
      price: 15990,
      originalPrice: 18990,
      category: 'printers',
      image: 'https://images.pexels.com/photos/4484078/pexels-photo-4484078.jpeg',
      rating: 4.7,
      reviews: 89,
      isFeatured: true,
      inStock: true
    },
    {
      id: 'accessory-1',
      name: 'Logitech MX Master 3',
      brand: 'Logitech',
      price: 8990,
      originalPrice: 9990,
      category: 'accessories',
      image: 'https://images.pexels.com/photos/3945683/pexels-photo-3945683.jpeg',
      rating: 4.9,
      reviews: 312,
      isFeatured: true,
      inStock: true
    }
  ];

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-blue-500/20 rounded-full text-blue-300 text-sm font-medium mb-4">
            ⭐ Best Sellers
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Featured <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Products</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Handpicked premium technology solutions at unbeatable prices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 inline-block p-1 rounded-2xl">
            <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:bg-gray-800 transition-colors duration-300">
              View All Products
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;