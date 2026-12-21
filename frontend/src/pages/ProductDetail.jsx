import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Lock, MapPin, RotateCcw, Share2, ShieldCheck, Star, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { productAPI } from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await productAPI.getById(id);
        setProduct(response?.data || null);
        setSelectedImage(0);
        setQuantity(1);
      } catch (error) {
        console.error('Failed to load product detail from API:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-sm text-[#565959]">
        Loading product details...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] bg-white flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-[#0f1111] mb-2">Product Not Found</h2>
          <p className="text-sm text-[#565959] mb-4">This item may have been removed or unlisted.</p>
          <Link to="/products" className="btn-cart px-6 py-2 text-sm inline-block">
            Browse All Products
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages =
    Array.isArray(product.images) && product.images.length > 0
      ? product.images
      : [product.image || 'https://images.pexels.com/photos/18105/pexels-photo.jpg'];
  const features = Array.isArray(product.features) ? product.features : [];
  const specEntries = product.specs && typeof product.specs === 'object' ? Object.entries(product.specs) : [];

  const price = Number(product.price) || 0;
  const mrp = Number(product.originalPrice) || price;
  const discountPercent = mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0;
  const savings = Math.max(0, mrp - price);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-4">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#565959] mb-5 flex flex-wrap items-center gap-1.5">
          <Link to="/" className="hover:underline hover:text-[#c7511f]">Home</Link>
          <span>›</span>
          <Link to={`/${product.category}`} className="capitalize hover:underline hover:text-[#c7511f]">
            {product.category}
          </Link>
          <span>›</span>
          <span className="text-[#0f1111] font-medium truncate max-w-md">{product.name}</span>
        </nav>

        {/* 3-Column Amazon-Style Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Gallery */}
          <div className="lg:col-span-5 flex flex-col-reverse sm:flex-row gap-3 lg:sticky lg:top-[120px]">
            {galleryImages.length > 1 && (
              <div className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    onMouseEnter={() => setSelectedImage(idx)}
                    className={`w-14 h-14 rounded-md overflow-hidden border-2 flex-shrink-0 bg-[#f7f8f8] ${
                      selectedImage === idx ? 'border-[#007185] shadow' : 'border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="flex-1 aspect-square bg-[#f7f8f8] border border-gray-200 rounded-lg overflow-hidden relative">
              <img
                src={galleryImages[selectedImage] || galleryImages[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={handleShare}
                title="Copy product link"
                className="absolute top-3 right-3 bg-white/90 hover:bg-white border border-gray-200 rounded-full p-2 text-gray-700 shadow-sm"
              >
                {copied ? <Check className="h-4 w-4 text-[#007600]" /> : <Share2 className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {/* Column 2: Product Information */}
          <div className="lg:col-span-4 space-y-4">
            <div className="border-b border-gray-200 pb-3">
              <Link
                to={`/${product.category}`}
                className="retail-link text-xs font-medium"
              >
                Visit the {product.brand} Store
              </Link>
              <h1 className="text-2xl font-medium text-[#0f1111] leading-snug mt-1">
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm font-medium text-[#0f1111]">{Number(product.rating || 0).toFixed(1)}</span>
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(product.rating || 0) ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs text-[#007185]">{product.reviews || 0} ratings</span>
              </div>
            </div>

            {/* Price Block */}
            <div className="border-b border-gray-200 pb-4 space-y-1">
              <div className="flex items-baseline gap-2.5 flex-wrap">
                {discountPercent > 0 && (
                  <span className="text-2xl font-light text-[#cc0c39]">-{discountPercent}%</span>
                )}
                <span className="text-3xl font-medium text-[#0f1111] tabular-nums">
                  <span className="text-sm align-top mr-0.5">₹</span>
                  {price.toLocaleString('en-IN')}
                </span>
              </div>
              {mrp > price && (
                <div className="text-xs text-[#565959]">
                  M.R.P.: <span className="line-through">₹{mrp.toLocaleString('en-IN')}</span>{' '}
                  <span className="text-[#007600] font-medium ml-1">
                    (You save ₹{savings.toLocaleString('en-IN')})
                  </span>
                </div>
              )}
              <div className="text-xs text-[#0f1111]">Inclusive of all taxes</div>
            </div>

            {/* Service Badges */}
            <div className="grid grid-cols-3 gap-2 border-b border-gray-200 pb-4 text-center">
              <div className="p-2 rounded bg-[#f7f8f8]">
                <Truck className="h-5 w-5 mx-auto text-[#007185] mb-1" />
                <div className="text-[11px] text-[#007185] leading-tight">
                  {price >= 25000 ? 'Free Delivery' : 'Fast Delivery'}
                </div>
              </div>
              <div className="p-2 rounded bg-[#f7f8f8]">
                <RotateCcw className="h-5 w-5 mx-auto text-[#007185] mb-1" />
                <div className="text-[11px] text-[#007185] leading-tight">7-Day Replacement</div>
              </div>
              <div className="p-2 rounded bg-[#f7f8f8]">
                <ShieldCheck className="h-5 w-5 mx-auto text-[#007185] mb-1" />
                <div className="text-[11px] text-[#007185] leading-tight truncate" title={product.warranty || '1 Year Warranty'}>
                  {product.warranty || '1 Year Warranty'}
                </div>
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h2 className="text-sm font-bold text-[#0f1111] mb-1.5">Overview</h2>
                <p className="text-sm text-[#333] leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Key Features */}
            {features.length > 0 && (
              <div>
                <h2 className="text-sm font-bold text-[#0f1111] mb-2">About this item</h2>
                <ul className="list-disc pl-5 space-y-1.5 text-sm text-[#0f1111]">
                  {features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Column 3: Sticky Buy Box */}
          <div className="lg:col-span-3 lg:sticky lg:top-[120px]">
            <div className="border border-[#d5d9d9] rounded-lg p-5 space-y-3.5 shadow-sm bg-white">
              <div className="text-2xl font-medium text-[#0f1111] tabular-nums">
                <span className="text-xs align-top mr-0.5">₹</span>
                {price.toLocaleString('en-IN')}
              </div>

              <div className="text-xs text-[#333] space-y-1">
                <p>
                  <span className="text-[#007185] font-medium">
                    {price >= 25000 ? 'FREE delivery' : 'Delivery ₹500'}
                  </span>{' '}
                  or <span className="font-semibold">same-day pickup</span> at Bilimora store.
                </p>
                <div className="flex items-center gap-1 text-[#007185] pt-0.5">
                  <MapPin className="h-3.5 w-3.5 flex-shrink-0" />
                  <span>Delivering to Bilimora 396321</span>
                </div>
              </div>

              <div className={`text-lg font-medium ${product.inStock ? 'text-[#007600]' : 'text-[#cc0c39]'}`}>
                {product.inStock ? 'In stock' : 'Currently unavailable'}
              </div>

              {product.inStock && (
                <div className="flex items-center gap-2 text-xs">
                  <label htmlFor="qty-select" className="text-[#0f1111] font-medium">Quantity:</label>
                  <select
                    id="qty-select"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                    className="rounded-md border border-[#d5d9d9] bg-[#f0f2f2] px-2.5 py-1 text-xs font-medium text-[#0f1111] outline-none shadow-sm"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-cart w-full py-2.5 text-sm font-medium"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="btn-buy w-full py-2.5 text-sm font-medium"
                >
                  Buy Now
                </button>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#007185] pt-1">
                <Lock className="h-3.5 w-3.5" />
                <span>Secure transaction</span>
              </div>

              <div className="border-t border-gray-200 pt-3 text-xs space-y-1.5">
                <div className="flex justify-between gap-2">
                  <span className="text-[#565959]">Sold by</span>
                  <span className="text-[#007185] font-medium text-right">Spell Computers Bilimora</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#565959]">Warranty</span>
                  <span className="text-[#0f1111] text-right">{product.warranty || '1 Year'}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#565959]">Support</span>
                  <span className="text-[#0f1111] text-right">Same-day local</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        {specEntries.length > 0 && (
          <section className="mt-14 border-t border-gray-200 pt-8">
            <h2 className="text-xl font-bold text-[#0f1111] mb-4">Technical Specifications</h2>
            <div className="max-w-3xl border border-gray-200 rounded-md overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {specEntries.map(([key, value], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-[#f7f8f8]' : 'bg-white'}>
                      <th className="w-2/5 text-left px-4 py-3 font-semibold text-[#333] capitalize border-b border-gray-200">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </th>
                      <td className="px-4 py-3 text-[#0f1111] border-b border-gray-200">
                        {String(value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
