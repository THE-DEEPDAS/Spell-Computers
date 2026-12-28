import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, RotateCcw, Share2, ShieldCheck, Star, Truck } from 'lucide-react';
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
  const [added, setAdded] = useState(false);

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
      <div className="min-h-[60vh] bg-[#faf8f4] flex items-center justify-center text-sm text-[#635f57]">
        Loading product...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] bg-[#faf8f4] flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="font-display text-2xl font-medium text-[#181816] mb-2">Product Not Found</h2>
          <p className="text-sm text-[#635f57] mb-5">This item may have been removed or unlisted.</p>
          <Link to="/products" className="btn-primary px-6 py-2.5 text-xs uppercase tracking-wider inline-block">
            Explore Catalog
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
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  const handleBuyNow = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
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
    <div className="min-h-screen bg-[#faf8f4] pb-20">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Breadcrumb */}
        <nav className="text-xs text-[#635f57] mb-8 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-[#1b3b4b]">Home</Link>
          <span>/</span>
          <Link to={`/${product.category}`} className="capitalize hover:text-[#1b3b4b]">
            {product.category}
          </Link>
          <span>/</span>
          <span className="text-[#181816] font-medium truncate max-w-md">{product.name}</span>
        </nav>

        {/* Clean 2-Column Editorial Product View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] bg-[#f2ede4] border border-[#e8e3d9] rounded-sm overflow-hidden relative">
              <img
                src={galleryImages[selectedImage] || galleryImages[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={handleShare}
                title="Copy link"
                className="absolute top-3.5 right-3.5 bg-[#faf8f4]/90 hover:bg-white border border-[#e8e3d9] rounded-full p-2 text-[#181816] transition-colors"
              >
                {copied ? <Check className="h-4 w-4 text-[#2f6f4e]" /> : <Share2 className="h-4 w-4" />}
              </button>
            </div>

            {galleryImages.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`w-20 h-16 rounded-sm overflow-hidden border-2 flex-shrink-0 bg-[#f2ede4] transition-colors ${
                      selectedImage === idx ? 'border-[#1b3b4b]' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Story, Price & Purchase */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold">
                {product.brand} · {product.category}
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#181816] leading-tight mt-2">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.round(product.rating || 0) ? 'text-[#b85d3b] fill-[#b85d3b]' : 'text-[#d6cfc2]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-[#181816]">{Number(product.rating || 0).toFixed(1)}</span>
                <span className="text-xs text-[#635f57]">({product.reviews || 0} reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="py-5 border-y border-[#e8e3d9]">
              <div className="flex items-baseline gap-3 flex-wrap">
                <span className="text-3xl font-semibold text-[#181816] tabular-nums">
                  ₹{price.toLocaleString('en-IN')}
                </span>
                {mrp > price && (
                  <>
                    <span className="text-sm text-[#8c867c] line-through tabular-nums">
                      ₹{mrp.toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs font-semibold text-[#b85d3b]">
                      Save ₹{savings.toLocaleString('en-IN')} ({discountPercent}% off)
                    </span>
                  </>
                )}
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs">
                <span className={product.inStock ? 'text-[#2f6f4e] font-semibold' : 'text-[#b85d3b] font-semibold'}>
                  {product.inStock ? 'In stock — Ready for pickup or delivery' : 'Currently out of stock'}
                </span>
                <span className="text-[#635f57]">Inclusive of all taxes</span>
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <p className="text-sm text-[#3b3934] leading-relaxed">{product.description}</p>
            )}

            {/* Quantity & Actions */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                {product.inStock && (
                  <div className="flex items-center border border-[#d6cfc2] rounded-sm bg-white">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3.5 py-2.5 text-sm text-[#181816] hover:bg-[#f2ede4]"
                    >
                      −
                    </button>
                    <span className="px-4 text-sm font-semibold text-[#181816] tabular-nums">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3.5 py-2.5 text-sm text-[#181816] hover:bg-[#f2ede4]"
                    >
                      +
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="btn-primary flex-1 py-3 text-sm tracking-wide inline-flex items-center justify-center gap-2"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" /> Added to Bag
                    </>
                  ) : product.inStock ? (
                    'Add to Bag'
                  ) : (
                    'Out of Stock'
                  )}
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className="btn-outline w-full py-3 text-sm tracking-wide"
              >
                Buy Now
              </button>
            </div>

            {/* Features */}
            {features.length > 0 && (
              <div className="pt-2">
                <h2 className="text-[11px] uppercase tracking-[0.18em] text-[#b85d3b] font-semibold mb-3">
                  Highlights
                </h2>
                <ul className="grid sm:grid-cols-2 gap-2.5 text-sm text-[#3b3934]">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#b85d3b] flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Quiet Trust Notes */}
            <div className="grid sm:grid-cols-3 gap-4 pt-6 border-t border-[#e8e3d9] text-xs">
              <div className="flex items-start gap-2.5">
                <Truck className="h-4 w-4 text-[#1b3b4b] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#181816]">Free Delivery</div>
                  <div className="text-[#635f57]">Orders above ₹25,000</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#1b3b4b] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#181816]">Warranty</div>
                  <div className="text-[#635f57]">{product.warranty || '1 Year Official'}</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <RotateCcw className="h-4 w-4 text-[#1b3b4b] flex-shrink-0 mt-0.5" />
                <div>
                  <div className="font-semibold text-[#181816]">7-Day Returns</div>
                  <div className="text-[#635f57]">Bilimora store support</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Specifications Table */}
        {specEntries.length > 0 && (
          <section className="mt-20 pt-10 border-t border-[#e8e3d9]">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-2">
              Details
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#181816] mb-6">
              Technical Specifications
            </h2>
            <div className="max-w-3xl paper-card overflow-hidden">
              <table className="w-full text-sm">
                <tbody>
                  {specEntries.map(([key, value], idx) => (
                    <tr key={key} className={idx % 2 === 0 ? 'bg-[#f2ede4]/60' : 'bg-white'}>
                      <th className="w-2/5 text-left px-5 py-3.5 font-semibold text-[#3b3934] capitalize border-b border-[#e8e3d9]">
                        {key.replace(/([A-Z])/g, ' $1')}
                      </th>
                      <td className="px-5 py-3.5 text-[#181816] border-b border-[#e8e3d9]">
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
