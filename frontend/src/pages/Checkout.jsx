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
    const paymentOrderRes = await paymentAPI.createOrder({ amount: totalAmount, currency: 'INR', receipt });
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
      theme: { color: '#1b3b4b' },
      modal: { ondismiss: () => setIsProcessing(false) },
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
      <div className="min-h-[60vh] bg-[#faf8f4] flex items-center justify-center px-4">
        <div className="text-center space-y-4">
          <h2 className="font-display text-2xl font-medium text-[#181816]">Your bag is empty</h2>
          <Link to="/products" className="btn-primary px-6 py-2.5 text-xs uppercase tracking-wider inline-block">
            Explore Catalog
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const shipping = subtotal >= 25000 ? 0 : 500;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#faf8f4] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e8e3d9] pb-5 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1">
              Checkout
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">
              Complete Your Order
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#635f57]">
            <Lock className="h-3.5 w-3.5" /> Secure order confirmation
          </span>
        </div>

        {error && (
          <div className="mb-6 rounded-sm border border-[#b85d3b]/40 bg-[#b85d3b]/10 px-4 py-3 text-sm text-[#7f361b]">
            {error}
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="paper-card p-6">
              <h2 className="font-display text-xl font-medium text-[#181816] mb-5 flex items-center gap-2">
                <Truck className="h-5 w-5 text-[#1b3b4b]" />
                Delivery Details
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">First Name *</span>
                    <input name="firstName" value={formData.firstName} onChange={handleInputChange} className="field-input" required />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">Last Name *</span>
                    <input name="lastName" value={formData.lastName} onChange={handleInputChange} className="field-input" required />
                  </label>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">Email *</span>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="field-input" required />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">Mobile Number *</span>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="10-digit mobile" className="field-input" required />
                  </label>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-medium text-[#3b3934]">Street Address *</span>
                  <textarea name="address" value={formData.address} onChange={handleInputChange} rows={2} className="field-input" required />
                </label>

                <div className="grid sm:grid-cols-3 gap-4">
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">City *</span>
                    <input name="city" value={formData.city} onChange={handleInputChange} className="field-input" required />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">State *</span>
                    <input name="state" value={formData.state} onChange={handleInputChange} className="field-input" required />
                  </label>
                  <label className="block space-y-1">
                    <span className="text-xs font-medium text-[#3b3934]">Pincode *</span>
                    <input name="pincode" value={formData.pincode} onChange={handleInputChange} className="field-input" required />
                  </label>
                </div>
              </form>
            </div>

            <div className="paper-card p-6">
              <h2 className="font-display text-xl font-medium text-[#181816] mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[#1b3b4b]" />
                Payment
              </h2>

              <div className="space-y-3">
                <label className={`flex items-center p-4 border rounded-sm cursor-pointer transition-colors ${formData.paymentMethod === 'cod' ? 'border-[#1b3b4b] bg-[#f2ede4]/60' : 'border-[#e8e3d9]'}`}>
                  <input type="radio" name="paymentMethod" value="cod" checked={formData.paymentMethod === 'cod'} onChange={handleInputChange} className="mr-3 accent-[#1b3b4b]" />
                  <div>
                    <div className="text-sm font-semibold text-[#181816] flex items-center gap-2">
                      <Banknote className="h-4 w-4 text-[#2f6f4e]" />
                      Cash / UPI on Delivery or Store Pickup
                    </div>
                    <div className="text-xs text-[#635f57]">Pay when you receive your order</div>
                  </div>
                </label>

                {razorpayEnabled && (
                  <label className={`flex items-center p-4 border rounded-sm cursor-pointer transition-colors ${formData.paymentMethod === 'razorpay' ? 'border-[#1b3b4b] bg-[#f2ede4]/60' : 'border-[#e8e3d9]'}`}>
                    <input type="radio" name="paymentMethod" value="razorpay" checked={formData.paymentMethod === 'razorpay'} onChange={handleInputChange} className="mr-3 accent-[#1b3b4b]" />
                    <div>
                      <div className="text-sm font-semibold text-[#181816]">Razorpay Online Payment</div>
                      <div className="text-xs text-[#635f57]">Cards, UPI &amp; Net Banking</div>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
            <div className="paper-card p-6 space-y-5">
              <h2 className="font-display text-xl font-medium text-[#181816]">Order Summary</h2>

              <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 text-sm">
                    <img src={item.image} alt={item.name} className="w-14 h-12 rounded-sm object-cover border border-[#e8e3d9]" />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-[#181816] truncate">{item.name}</div>
                      <div className="text-xs text-[#635f57]">Qty: {item.quantity}</div>
                    </div>
                    <div className="font-semibold text-[#181816] tabular-nums">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm border-t border-[#e8e3d9] pt-4">
                <div className="flex justify-between text-[#635f57]">
                  <span>Subtotal</span>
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

              <button
                type="button"
                onClick={handleSubmit}
                disabled={isProcessing}
                className="btn-primary w-full py-3.5 text-xs uppercase tracking-wider"
              >
                {isProcessing ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString('en-IN')}`}
              </button>

              <div className="pt-2 space-y-1.5 text-xs text-[#635f57]">
                <div className="flex items-center gap-2"><ShieldCheck className="h-3.5 w-3.5 text-[#1b3b4b]" /> Official brand warranty on all hardware</div>
                <div className="flex items-center gap-2"><CheckCircle2 className="h-3.5 w-3.5 text-[#2f6f4e]" /> Direct support from our Bilimora store</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
