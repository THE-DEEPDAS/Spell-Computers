import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Eye, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  // safe defaults for product shape when using lightweight featured data
  const safeProduct = {
    specs: {},
    rating: 0,
    reviews: 0,
    inStock: false,
    originalPrice: product?.originalPrice ?? product?.price ?? 0,
    ...product
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="group bg-gray-800 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 block">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img 
          src={safeProduct.image} 
          alt={safeProduct.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Discount Badge */}
    {safeProduct.originalPrice > safeProduct.price && (
          <div className="absolute top-4 left-4 bg-gradient-to-r from-red-600 to-pink-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
      Save ₹{(safeProduct.originalPrice - safeProduct.price).toLocaleString()}
          </div>
        )}
        
        {/* Hover Actions */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="flex space-x-3">
            <button className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors">
              <Eye className="h-5 w-5" />
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-full hover:bg-white/30 transition-colors">
              <Heart className="h-5 w-5" />
            </button>
            <button 
              onClick={handleAddToCart}
              className="bg-blue-600 text-white p-3 rounded-full hover:bg-blue-500 transition-colors"
            >
              <ShoppingCart className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-6 space-y-4">
        <div>
          <div className="text-blue-300 text-sm font-medium mb-1">{product.brand}</div>
          <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>

        {/* Key Specs */}
        <div className="space-y-1">
          {Object.entries(product?.specs ?? {}).slice(0, 3).map(([key, value], index) => (
            <div key={index} className="text-gray-400 text-sm flex items-center">
              <div className="w-1 h-1 bg-blue-400 rounded-full mr-2"></div>
              <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}: {value}</span>
            </div>
          ))}
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-4 w-4 ${i < Math.floor(safeProduct.rating) ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} 
              />
            ))}
          </div>
          <span className="text-gray-300 text-sm">{safeProduct.rating}</span>
          <span className="text-gray-500 text-sm">({safeProduct.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-white">₹{safeProduct.price.toLocaleString()}</span>
            {safeProduct.originalPrice > safeProduct.price && (
              <span className="text-gray-500 text-sm line-through ml-2">₹{safeProduct.originalPrice.toLocaleString()}</span>
            )}
          </div>
          {safeProduct.originalPrice > safeProduct.price && (
            <div className="text-green-400 text-sm font-semibold">
              {Math.round(((safeProduct.originalPrice - safeProduct.price) / safeProduct.originalPrice) * 100)}% OFF
            </div>
          )}
        </div>

        {/* Stock Status */}
        <div className="flex items-center justify-between">
          <div className={`text-sm font-semibold ${safeProduct.inStock ? 'text-green-400' : 'text-red-400'}`}>
            {safeProduct.inStock ? 'In Stock' : 'Out of Stock'}
          </div>
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={handleAddToCart}
          disabled={!safeProduct.inStock}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 disabled:transform-none"
        >
          {safeProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;