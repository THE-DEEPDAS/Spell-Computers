import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] bg-[#faf8f4] py-20 px-4">
        <div className="max-w-xl mx-auto text-center">
          <ShoppingBag className="h-12 w-12 text-[#8c867c] mx-auto mb-4 stroke-[1.3]" />
          <h1 className="font-display text-3xl font-medium text-[#181816] mb-2">Your bag is empty</h1>
          <p className="text-sm text-[#635f57] mb-6">
            Explore our collection of laptops, desktops, printers, and services.
          </p>
          <Link to="/products" className="btn-primary px-8 py-3 text-xs uppercase tracking-wider inline-block">
            Explore Catalog
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 25000 ? 0 : 500;
  const total = subtotal + shipping;
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#faf8f4] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-end justify-between border-b border-[#e8e3d9] pb-5 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1">
              Shopping Bag
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">
              Your Selection
            </h1>
          </div>
          <button type="button" onClick={clearCart} className="text-xs text-[#635f57] hover:text-[#b85d3b] transition-colors">
            Clear bag
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Items */}
          <div className="lg:col-span-8 divide-y divide-[#e8e3d9]">
            {items.map((item) => (
              <div key={item.id} className="py-6 flex flex-col sm:flex-row gap-5">
                <Link
                  to={item.category === 'services' ? '/services' : `/product/${item.id}`}
                  className="w-28 h-24 bg-[#f2ede4] rounded-sm border border-[#e8e3d9] overflow-hidden flex-shrink-0"
                >
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.18em] text-[#635f57] font-semibold">
                        {item.brand}
                      </div>
                      <Link
                        to={item.category === 'services' ? '/services' : `/product/${item.id}`}
                        className="font-display text-lg font-medium text-[#181816] hover:text-[#1b3b4b] block"
                      >
                        {item.name}
                      </Link>
                    </div>
                    <div className="text-base font-semibold text-[#181816] whitespace-nowrap tabular-nums">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-5 mt-4">
                    <div className="inline-flex items-center border border-[#d6cfc2] rounded-sm bg-white">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2.5 py-1.5 hover:bg-[#f2ede4] text-[#181816]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold text-[#181816] tabular-nums">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2.5 py-1.5 hover:bg-[#f2ede4] text-[#181816]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="inline-flex items-center gap-1 text-xs text-[#635f57] hover:text-[#b85d3b] transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="paper-card p-6 space-y-5">
              <h2 className="font-display text-xl font-medium text-[#181816]">Order Summary</h2>

              {subtotal >= 25000 ? (
                <div className="flex items-start gap-2 text-xs text-[#2f6f4e]">
                  <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
                  <span>Complimentary delivery unlocked.</span>
                </div>
              ) : (
                <p className="text-xs text-[#635f57]">
                  Add <strong className="text-[#181816]">₹{(25000 - subtotal).toLocaleString('en-IN')}</strong> more for complimentary delivery.
                </p>
              )}

              <div className="space-y-2.5 text-sm border-t border-[#e8e3d9] pt-4">
                <div className="flex justify-between text-[#635f57]">
                  <span>Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'})</span>
                  <span className="text-[#181816] tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#635f57]">
                  <span>Delivery</span>
                  <span className={shipping === 0 ? 'text-[#2f6f4e] font-medium' : 'text-[#181816]'}>
                    {shipping === 0 ? 'Free' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-semibold text-[#181816] border-t border-[#e8e3d9] pt-3">
                  <span>Total</span>
                  <span className="tabular-nums">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <Link to="/checkout" className="btn-primary w-full py-3 text-xs uppercase tracking-wider block text-center">
                Proceed to Checkout
              </Link>
              <Link to="/products" className="block text-center text-xs text-[#635f57] hover:text-[#1b3b4b]">
                Continue browsing
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
