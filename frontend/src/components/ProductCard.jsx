import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product, layout = 'grid' }) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const safeProduct = {
    specs: {},
    rating: 0,
    reviews: 0,
    inStock: false,
    originalPrice: product?.originalPrice ?? product?.price ?? 0,
    ...product,
  };

  const price = Number(safeProduct.price) || 0;
  const mrp = Number(safeProduct.originalPrice) || price;
  const discountPercent = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  const specPreview = Object.entries(safeProduct.specs || {}).slice(0, 3);

  if (layout === 'list') {
    return (
      <div className="bg-white border border-[#e8e3d9] rounded-sm p-5 flex flex-col sm:flex-row gap-6 hover:border-[#1b3b4b]/40 transition-colors">
        <Link
          to={`/product/${product.id}`}
          className="w-full sm:w-52 aspect-[4/3] bg-[#f2ede4] rounded-sm overflow-hidden flex-shrink-0"
        >
          <img
            src={safeProduct.image}
            alt={safeProduct.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-[#b85d3b] font-semibold">
              {safeProduct.brand}
            </div>
            <Link
              to={`/product/${product.id}`}
              className="font-display text-xl font-medium text-[#181816] hover:text-[#1b3b4b] transition-colors mt-0.5 block"
            >
              {safeProduct.name}
            </Link>

            <div className="flex items-center gap-1.5 mt-2">
              <Star className="h-3.5 w-3.5 text-[#b85d3b] fill-[#b85d3b]" />
              <span className="text-xs font-semibold text-[#181816]">{Number(safeProduct.rating).toFixed(1)}</span>
              <span className="text-xs text-[#635f57]">({safeProduct.reviews} reviews)</span>
            </div>

            {specPreview.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#635f57]">
                {specPreview.map(([key, value]) => (
                  <span key={key} className="capitalize">
                    <span className="text-[#181816] font-medium">{key.replace(/([A-Z])/g, ' $1')}:</span>{' '}
                    {String(value)}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-[#f0ebe2] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-2.5">
              <span className="text-xl font-semibold text-[#181816] tabular-nums">
                ₹{price.toLocaleString('en-IN')}
              </span>
              {mrp > price && (
                <>
                  <span className="text-xs text-[#8c867c] line-through tabular-nums">
                    ₹{mrp.toLocaleString('en-IN')}
                  </span>
                  <span className="text-[11px] font-semibold text-[#b85d3b]">
                    {discountPercent}% off
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-4">
              <span className={`text-xs font-medium ${safeProduct.inStock ? 'text-[#2f6f4e]' : 'text-[#b85d3b]'}`}>
                {safeProduct.inStock ? 'In Stock' : 'Unavailable'}
              </span>
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!safeProduct.inStock}
                className="btn-primary px-5 py-2 text-xs tracking-wide inline-flex items-center gap-1.5"
              >
                {added ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Added
                  </>
                ) : (
                  'Add to Bag'
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#e8e3d9] rounded-sm overflow-hidden flex flex-col hover:border-[#1b3b4b]/45 transition-all duration-300 group">
      <Link
        to={`/product/${product.id}`}
        className="relative block bg-[#f2ede4] aspect-[4/3] overflow-hidden"
      >
        <img
          src={safeProduct.image}
          alt={safeProduct.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-[#faf8f4]/95 border border-[#e8e3d9] text-[#b85d3b] text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-sm">
            Save {discountPercent}%
          </span>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#635f57] font-semibold">
              {safeProduct.brand}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] text-[#635f57]">
              <Star className="h-3 w-3 text-[#b85d3b] fill-[#b85d3b]" />
              {Number(safeProduct.rating).toFixed(1)}
            </span>
          </div>

          <Link
            to={`/product/${product.id}`}
            className="font-display text-[17px] font-medium text-[#181816] hover:text-[#1b3b4b] leading-snug line-clamp-2 min-h-[2.8rem] block transition-colors"
          >
            {safeProduct.name}
          </Link>

          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-lg font-semibold text-[#181816] tabular-nums">
              ₹{price.toLocaleString('en-IN')}
            </span>
            {mrp > price && (
              <span className="text-xs text-[#8c867c] line-through tabular-nums">
                ₹{mrp.toLocaleString('en-IN')}
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!safeProduct.inStock}
          className="btn-primary w-full py-2.5 text-xs tracking-wide inline-flex items-center justify-center gap-1.5"
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5" /> Added to Bag
            </>
          ) : safeProduct.inStock ? (
            'Add to Bag'
          ) : (
            'Out of Stock'
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
