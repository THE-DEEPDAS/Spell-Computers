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
      <div className="bg-white border border-[#e3e6e6] rounded-md p-4 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-shadow">
        <Link
          to={`/product/${product.id}`}
          className="w-full sm:w-52 h-44 bg-[#f7f8f8] rounded overflow-hidden flex-shrink-0 flex items-center justify-center"
        >
          <img
            src={safeProduct.image}
            alt={safeProduct.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <div className="text-xs font-medium text-[#565959] uppercase tracking-wide">{safeProduct.brand}</div>
            <Link
              to={`/product/${product.id}`}
              className="text-lg font-medium text-[#0f1111] hover:text-[#c7511f] leading-snug line-clamp-2"
            >
              {safeProduct.name}
            </Link>

            <div className="flex items-center gap-1.5 mt-1.5">
              <span className="text-xs font-semibold text-[#0f1111]">{Number(safeProduct.rating).toFixed(1)}</span>
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < Math.round(safeProduct.rating) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-[#007185]">({safeProduct.reviews})</span>
            </div>

            <div className="mt-2.5 flex items-baseline gap-2 flex-wrap">
              {discountPercent > 0 && (
                <span className="bg-[#cc0c39] text-white text-[11px] font-bold px-1.5 py-0.5 rounded-sm">
                  -{discountPercent}%
                </span>
              )}
              <span className="text-2xl font-bold text-[#0f1111]">
                <span className="text-sm align-top font-medium mr-0.5">₹</span>
                {price.toLocaleString('en-IN')}
              </span>
              {mrp > price && (
                <span className="text-xs text-[#565959]">
                  M.R.P.: <span className="line-through">₹{mrp.toLocaleString('en-IN')}</span>
                </span>
              )}
            </div>

            {specPreview.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {specPreview.map(([key, value]) => (
                  <span
                    key={key}
                    className="text-[11px] bg-[#f0f2f2] text-[#333] px-2 py-0.5 rounded capitalize"
                  >
                    {key.replace(/([A-Z])/g, ' $1')}: {String(value)}
                  </span>
                ))}
              </div>
            )}

            <div className={`mt-2 text-xs font-semibold ${safeProduct.inStock ? 'text-[#007600]' : 'text-[#cc0c39]'}`}>
              {safeProduct.inStock ? 'In Stock • Same-day pickup in Bilimora' : 'Out of Stock'}
            </div>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={handleAddToCart}
              disabled={!safeProduct.inStock}
              className="btn-cart px-5 py-2 text-xs font-medium inline-flex items-center gap-1.5"
            >
              {added ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Added to Cart
                </>
              ) : safeProduct.inStock ? (
                'Add to Cart'
              ) : (
                'Out of Stock'
              )}
            </button>
            <Link to={`/product/${product.id}`} className="retail-link text-xs font-medium">
              View details
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#e3e6e6] rounded-md overflow-hidden flex flex-col hover:shadow-md transition-shadow group">
      {/* Image Container */}
      <Link
        to={`/product/${product.id}`}
        className="relative block bg-[#f7f8f8] aspect-[4/3] overflow-hidden"
      >
        <img
          src={safeProduct.image}
          alt={safeProduct.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-[#cc0c39] text-white text-[11px] font-bold px-2 py-0.5 rounded-sm">
            {discountPercent}% off
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="text-[11px] font-medium text-[#565959] uppercase tracking-wide mb-0.5">
            {safeProduct.brand}
          </div>
          <Link
            to={`/product/${product.id}`}
            className="text-sm font-medium text-[#0f1111] hover:text-[#c7511f] leading-snug line-clamp-2 min-h-[2.5rem]"
          >
            {safeProduct.name}
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < Math.round(safeProduct.rating) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-[#007185] font-medium">{safeProduct.reviews}</span>
          </div>

          {/* Price */}
          <div className="mt-2">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xl font-bold text-[#0f1111] tabular-nums">
                <span className="text-xs font-medium align-top mr-0.5">₹</span>
                {price.toLocaleString('en-IN')}
              </span>
              {mrp > price && (
                <span className="text-xs text-[#565959] line-through tabular-nums">
                  ₹{mrp.toLocaleString('en-IN')}
                </span>
              )}
            </div>
            {price >= 25000 && (
              <div className="text-[11px] text-[#565959] mt-0.5">
                <span className="font-semibold text-[#0f1111]">FREE Delivery</span> by Spell Computers
              </div>
            )}
          </div>

          <div className={`mt-1.5 text-[11px] font-semibold ${safeProduct.inStock ? 'text-[#007600]' : 'text-[#cc0c39]'}`}>
            {safeProduct.inStock ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!safeProduct.inStock}
          className="btn-cart w-full py-2 text-xs font-medium inline-flex items-center justify-center gap-1.5"
        >
          {added ? (
            <>
              <Check className="h-3.5 w-3.5" /> Added to Cart
            </>
          ) : safeProduct.inStock ? (
            'Add to Cart'
          ) : (
            'Out of Stock'
          )}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
