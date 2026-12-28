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
    <section className="border-t border-[#e8e3d9] bg-white/60 py-16 sm:py-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-2">
              Handpicked
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">
              Featured Collection
            </h2>
          </div>
          <Link
            to="/products"
            className="text-sm font-medium text-[#1b3b4b] border-b border-[#1b3b4b]/30 hover:border-[#b85d3b] hover:text-[#b85d3b] pb-0.5 transition-colors"
          >
            Browse full catalog
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-80 rounded-sm bg-[#f2ede4] animate-pulse" />
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          <div className="text-center py-12 text-sm text-[#635f57]">
            Featured selections will appear here shortly.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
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
