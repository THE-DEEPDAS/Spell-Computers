import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Banknote, CheckCircle2, CreditCard, Lock, ShieldCheck, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI, paymentAPI } from '../services/api';

const Checkout = () => {
  const { items, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [razorpayEnabled, setRazorpayEnabled] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: 'Bilimora',
    state: 'Gujarat',
    pincode: '396321',
    paymentMethod: 'cod',
  });

  useEffect(() => {
    if (user) {
      const parts = (user.name || '').trim().split(' ');
      setFormData((prev) => ({
        ...prev,
        firstName: prev.firstName || parts[0] || '',
        lastName: prev.lastName || parts.slice(1).join(' ') || '',
        email: prev.email || user.email || '',
        phone: prev.phone || user.phone || '',
        address: prev.address || user.address || '',
      }));
    }
  }, [user]);

  useEffect(() => {
    paymentAPI
      .getMethods()
      .then((res) => {
        const methods = Array.isArray(res?.data) ? res.data : [];
        const rzp = methods.find((m) => m.id === 'razorpay');
        setRazorpayEnabled(Boolean(rzp?.enabled));
      })
      .catch(() => {});
  }, []);

  const handleInputChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const finalizeOrder = async ({ paymentMethod, paymentId = '', razorpayOrderId = '' }) => {
    const orderRes = await orderAPI.create({
      customerInfo: {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
      },
      items: items.map((item) => ({
        id: item.id,
        productId: item.id,
        name: item.name,
        brand: item.brand,
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      paymentMethod,
      paymentId,
      razorpayOrderId,
    });

    const savedOrder = orderRes.data;
    clearCart();
    navigate('/order-success', {
      state: {
        orderId: savedOrder.orderId,
        paymentId: savedOrder.paymentId || (paymentMethod === 'cod' ? 'Pay on Delivery' : ''),
        paymentStatus: savedOrder.paymentStatus,
        paymentMethod: savedOrder.paymentMethod,
        amount: savedOrder.total,
        items: savedOrder.items,
        customerInfo: savedOrder.customerInfo,
      },
    });
  };

  const handleRazorpayPayment = async (totalAmount) => {
    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      setError('Razorpay SDK failed to load. Please check your internet connection or choose Cash on Delivery.');
      setIsProcessing(false);
      return;
    }

    const receipt = `rcpt_${Date.now()}`;
    const paymentOrderRes = await paymentAPI.createOrder({
      amount: totalAmount,
      currency: 'INR',
      receipt,
    });

    const { orderId, amount, currency, keyId } = paymentOrderRes.data;

    const options = {
      key: keyId || import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount,
      currency,
      name: 'Spell Computers Bilimora',
      description: 'Order from Spell Computers Bilimora',
      order_id: orderId,
      handler: async function (response) {
        try {
          await paymentAPI.verifyPayment({
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          await finalizeOrder({
            paymentMethod: 'razorpay',
            paymentId: response.razorpay_payment_id,
            razorpayOrderId: response.razorpay_order_id,
          });
        } catch (err) {
          setError(err.response?.data?.message || 'Payment verification failed. Please contact support.');
        } finally {
          setIsProcessing(false);
        }
      },
      prefill: {
        name: `${formData.firstName} ${formData.lastName}`,
        email: formData.email,
        contact: formData.phone,
      },
      theme: { color: '#232f3e' },
      modal: {
        ondismiss: function () {
          setIsProcessing(false);
        },
      },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];
    const missingFields = requiredFields.filter((field) => !String(formData[field] || '').trim());
    if (missingFields.length > 0) {
      setError('Please fill in all required shipping fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(formData.phone.trim())) {
      setError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      setError('Please enter a valid 6-digit pincode.');
      return;
    }

    const subtotal = getCartTotal();
    const totalAmount = subtotal + (subtotal >= 25000 ? 0 : 500);

    setIsProcessing(true);
    try {
      if (formData.paymentMethod === 'razorpay' && razorpayEnabled) {
        await handleRazorpayPayment(totalAmount);
      } else {
        await finalizeOrder({ paymentMethod: 'cod' });
        setIsProcessing(false);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to place your order. Please try again.');
      setIsProcessing(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] bg-[#eaeded] flex items-center justify-center px-4">
        <div className="bg-white border border-[#e3e6e6] rounded-md p-10 text-center space-y-4">
          <h2 className="text-xl font-bold text-[#0f1111]">Your cart is empty</h2>
          <Link to="/products" className="btn-cart px-6 py-2.5 text-sm inline-block">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 25000 ? 0 : 500;
  const total = subtotal + shipping;

  const inputClass =
    'w-full rounded-md border border-[#888c8c] bg-white px-3 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none';

  return (
    <div className="min-h-screen bg-[#eaeded] py-6 px-3 sm:px-5">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-5">
          <h1 className="text-2xl font-bold text-[#0f1111]">Checkout ({items.reduce((s, i) => s + i.quantity, 0)} items)</h1>
          <span className="inline-flex items-center gap-1 text-xs text-[#565959]">
            <Lock className="h-3.5 w-3.5" /> Secure checkout
          </span>
        </div>

        {error && (
          <div className="mb-5 rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm text-[#cc0c39]">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: Shipping + Payment */}
          <div className="lg:col-span-8 space-y-5">
            <div className="bg-white border border-[#e3e6e6] rounded-md p-6">
              <h2 className="text-lg font-bold text-[#0f1111] mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-[#007185]" />
                1. Delivery Address
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">First Name *</label>
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} className={inputClass} required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">Last Name *</label>
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} className={inputClass} required />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className={inputClass} required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">Mobile Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="10-digit mobile number" className={inputClass} required />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0f1111] mb-1">Street Address *</label>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} rows={2} className={inputClass} required />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">City *</label>
                    <input type="text" name="city" value={formData.city} onChange={handleInputChange} className={inputClass} required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">State *</label>
                    <input type="text" name="state" value={formData.state} onChange={handleInputChange} className={inputClass} required />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#0f1111] mb-1">Pincode *</label>
                    <input type="text" name="pincode" value={formData.pincode} onChange={handleInputChange} placeholder="6-digit pincode" className={inputClass} required />
                  </div>
                </div>
              </form>
            </div>

            <div className="bg-white border border-[#e3e6e6] rounded-md p-6">
              <h2 className="text-lg font-bold text-[#0f1111] mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#007185]" />
                2. Payment Method
              </h2>

              <div className="space-y-3">
                <label className={`flex items-center p-4 border rounded-md cursor-pointer ${formData.paymentMethod === 'cod' ? 'border-[#007185] bg-[#f0f8f9]' : 'border-gray-200'}`}>
                  <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleInputChange} className="mr-3 accent-[#007185]" />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-[#0f1111] flex items-center gap-2">
                      <Banknote className="h-4 w-4 text-[#007600]" />
                      Cash / UPI on Delivery or Store Pickup
                    </div>
                    <div className="text-xs text-[#565959]">Pay conveniently when you receive your order</div>
                  </div>
                </label>

                {razorpayEnabled && (
                  <label className={`flex items-center p-4 border rounded-md cursor-pointer ${formData.paymentMethod === 'razorpay' ? 'border-[#007185] bg-[#f0f8f9]' : 'border-gray-200'}`}>
                    <input type="radio" name="paymentMethod" value="razorpay" checked={formData.paymentMethod === 'razorpay'} onChange={handleInputChange} className="mr-3 accent-[#007185]" />
                    <div className="flex-1">
                      <div className="text-sm font-bold text-[#0f1111]">Razorpay Online Payment</div>
                      <div className="text-xs text-[#565959]">Credit/Debit Card, UPI, Net Banking</div>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Right: Order Summary Box */}
          <div className="lg:col-span-4 lg:sticky lg:top-[120px] space-y-4">
            <div className="bg-white border border-[#e3e6e6] rounded-md p-5 space-y-4">
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isProcessing}
                className="btn-buy w-full py-2.5 text-sm font-semibold"
              >
                {isProcessing ? 'Placing Order...' : 'Place Your Order'}
              </button>

              <p className="text-[11px] text-[#565959] text-center">
                By placing your order, you agree to Spell Computers store terms &amp; warranty policies.
              </p>

              <div className="border-t border-gray-200 pt-3 space-y-2 text-xs">
                <h3 className="font-bold text-sm text-[#0f1111]">Order Summary</h3>
                <div className="flex justify-between text-[#333]">
                  <span>Items:</span>
                  <span className="tabular-nums">₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#333]">
                  <span>Delivery:</span>
                  <span className={shipping === 0 ? 'text-[#007600] font-semibold' : ''}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#b12704] border-t border-gray-200 pt-2">
                  <span>Order Total:</span>
                  <span className="tabular-nums">₹{total.toLocaleString('en-IN')}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-3 space-y-2 max-h-56 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-xs">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded object-cover border border-gray-200" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#0f1111] truncate">{item.name}</div>
                      <div className="text-[#565959]">Qty: {item.quantity}</div>
                    </div>
                    <div className="font-semibold text-[#0f1111] tabular-nums">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#e3e6e6] rounded-md p-4 text-xs text-[#333] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#0f1111]">
                <ShieldCheck className="h-4 w-4 text-[#007185]" />
                Spell Computers Guarantee
              </div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[#007600]" /> Genuine products &amp; official warranty</div>
              <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[#007600]" /> Same-day support in Bilimora</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
