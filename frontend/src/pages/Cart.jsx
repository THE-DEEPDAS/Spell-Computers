import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-[65vh] bg-[#eaeded] py-14 px-4">
        <div className="max-w-3xl mx-auto bg-white border border-[#e3e6e6] rounded-md p-10 text-center">
          <ShoppingBag className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-[#0f1111] mb-2">Your Spell Computers Cart is empty</h1>
          <p className="text-sm text-[#565959] mb-6">
            Explore laptops, desktops, printers, accessories &amp; repair services.
          </p>
          <Link to="/products" className="btn-cart px-8 py-2.5 text-sm inline-block">
            Shop Today's Electronics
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
    <div className="min-h-screen bg-[#eaeded] py-6 px-3 sm:px-5">
      <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12 gap-5 items-start">
        {/* Left: Shopping Cart Items */}
        <div className="lg:col-span-9 bg-white border border-[#e3e6e6] rounded-md p-5 sm:p-6">
          <div className="flex items-baseline justify-between border-b border-gray-200 pb-3 mb-4">
            <h1 className="text-2xl font-medium text-[#0f1111]">Shopping Cart</h1>
            <button
              type="button"
              onClick={clearCart}
              className="retail-link text-xs font-medium"
            >
              Clear all items
            </button>
          </div>

          <div className="hidden sm:block text-right text-xs text-[#565959] mb-2">Price</div>

          <div className="divide-y divide-gray-200">
            {items.map((item) => (
              <div key={item.id} className="py-5 flex flex-col sm:flex-row gap-4">
                <Link
                  to={item.category === 'services' ? '/services' : `/product/${item.id}`}
                  className="w-28 h-28 bg-[#f7f8f8] rounded border border-gray-200 overflow-hidden flex-shrink-0"
                >
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:justify-between gap-2">
                    <Link
                      to={item.category === 'services' ? '/services' : `/product/${item.id}`}
                      className="text-base font-medium text-[#0f1111] hover:text-[#c7511f] line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <div className="text-lg font-bold text-[#0f1111] whitespace-nowrap tabular-nums">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>

                  <div className="text-xs text-[#565959] mt-0.5">{item.brand}</div>
                  <div className="text-xs text-[#007600] font-medium mt-1">In stock</div>
                  {item.price >= 25000 && (
                    <div className="text-[11px] text-[#565959] mt-0.5">Eligible for FREE delivery</div>
                  )}

                  <div className="flex flex-wrap items-center gap-4 mt-3">
                    <div className="inline-flex items-center border border-[#d5d9d9] rounded-full bg-[#f0f2f2] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2.5 py-1 hover:bg-[#e3e6e6] text-[#0f1111]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#0f1111]">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2.5 py-1 hover:bg-[#e3e6e6] text-[#0f1111]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="text-gray-300">|</span>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="inline-flex items-center gap-1 retail-link text-xs"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-right pt-4 border-t border-gray-200 text-lg text-[#0f1111]">
            Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):{' '}
            <span className="font-bold tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Right: Checkout Box */}
        <div className="lg:col-span-3 lg:sticky lg:top-[120px] space-y-4">
          <div className="bg-white border border-[#e3e6e6] rounded-md p-5 space-y-4">
            {subtotal >= 25000 ? (
              <div className="flex items-start gap-2 text-xs text-[#007600]">
                <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
                <span>Your order qualifies for <strong>FREE Delivery</strong>.</span>
              </div>
            ) : (
              <div className="text-xs text-[#565959]">
                Add <strong className="text-[#0f1111]">₹{(25000 - subtotal).toLocaleString('en-IN')}</strong> more for{' '}
                <strong className="text-[#007600]">FREE Delivery</strong>.
              </div>
            )}

            <div className="text-lg text-[#0f1111]">
              Subtotal ({itemCount} {itemCount === 1 ? 'item' : 'items'}):{' '}
              <span className="font-bold tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            <div className="text-xs text-[#565959] flex justify-between border-t border-gray-200 pt-2">
              <span>Shipping</span>
              <span className={shipping === 0 ? 'text-[#007600] font-semibold' : ''}>
                {shipping === 0 ? 'FREE' : `₹${shipping}`}
              </span>
            </div>
            <div className="text-sm font-bold text-[#0f1111] flex justify-between">
              <span>Order Total</span>
              <span className="tabular-nums">₹{total.toLocaleString('en-IN')}</span>
            </div>

            <Link
              to="/checkout"
              className="btn-cart w-full py-2.5 text-sm font-medium block text-center"
            >
              Proceed to Buy
            </Link>
            <Link
              to="/products"
              className="block text-center retail-link text-xs font-medium"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
