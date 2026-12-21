import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import { productAPI } from '../services/api';

const FeaturedProducts = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getFeatured();
        setFeaturedProducts(Array.isArray(response?.data) ? response.data : []);
      } catch (error) {
        console.error('Failed to fetch featured products:', error);
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  return (
    <section className="max-w-[1440px] mx-auto px-3 sm:px-5 mt-5">
      <div className="bg-white border border-[#e3e6e6] rounded-md p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0f1111]">
              Best Sellers &amp; Featured Electronics
            </h2>
            <p className="text-xs text-[#565959] mt-0.5">
              Top-rated laptops, desktops, printers &amp; accessories available in Bilimora
            </p>
          </div>
          <Link to="/products" className="retail-link text-sm font-medium">
            See all products
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-72 rounded-md bg-gray-100 animate-pulse" />
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="text-center py-10 text-sm text-[#565959]">
            Featured products will appear here shortly.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;
