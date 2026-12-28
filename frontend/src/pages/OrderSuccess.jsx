import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Download, Home, Package } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const orderData = location.state;

  if (!orderData) {
    return (
      <div className="min-h-[60vh] bg-[#faf8f4] flex items-center justify-center px-4">
        <div className="text-center space-y-3">
          <h2 className="font-display text-2xl font-medium text-[#181816]">Order Not Found</h2>
          <Link to="/" className="editorial-link text-sm font-medium">Return to Home</Link>
        </div>
      </div>
    );
  }

  const { paymentId, orderId, amount, items, customerInfo, paymentStatus } = orderData;

  return (
    <div className="min-h-screen bg-[#faf8f4] py-14 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="paper-card p-8 text-center">
          <CheckCircle2 className="h-11 w-11 text-[#2f6f4e] mx-auto mb-3 stroke-[1.5]" />
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold">Thank you</p>
          <h1 className="font-display text-3xl font-medium text-[#181816] mt-1">Order Confirmed</h1>
          <p className="text-sm text-[#635f57] mt-2">
            We have recorded your order at Spell Computers Bilimora and will be in touch shortly.
          </p>
          <div className="mt-4 text-xs text-[#635f57]">
            Reference: <strong className="text-[#181816]">{orderId}</strong>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="paper-card p-6 space-y-2 text-sm">
            <h2 className="font-display text-lg font-medium text-[#181816] mb-3 flex items-center gap-2">
              <Package className="h-4 w-4 text-[#1b3b4b]" /> Summary
            </h2>
            <div className="flex justify-between"><span className="text-[#635f57]">Order ID</span><span className="font-medium text-[#181816]">{orderId}</span></div>
            <div className="flex justify-between"><span className="text-[#635f57]">Payment</span><span className="text-[#181816]">{paymentId}</span></div>
            <div className="flex justify-between"><span className="text-[#635f57]">Date</span><span className="text-[#181816]">{new Date().toLocaleDateString('en-IN')}</span></div>
            <div className="flex justify-between"><span className="text-[#635f57]">Status</span><span className="text-[#2f6f4e] font-semibold capitalize">{paymentStatus || 'Confirmed'}</span></div>
            <div className="flex justify-between border-t border-[#e8e3d9] pt-2.5"><span className="font-semibold text-[#181816]">Total</span><span className="font-semibold text-[#181816]">₹{Number(amount || 0).toLocaleString('en-IN')}</span></div>
          </div>

          <div className="paper-card p-6 text-sm text-[#3b3934] space-y-1">
            <h2 className="font-display text-lg font-medium text-[#181816] mb-3">Delivery Address</h2>
            <div className="font-semibold text-[#181816]">{customerInfo.firstName} {customerInfo.lastName}</div>
            <div>{customerInfo.address}</div>
            <div>{customerInfo.city}, {customerInfo.state} – {customerInfo.pincode}</div>
            <div>{customerInfo.phone}</div>
            <div>{customerInfo.email}</div>
          </div>
        </div>

        <div className="paper-card p-6">
          <h2 className="font-display text-lg font-medium text-[#181816] mb-4">Items Ordered</h2>
          <div className="divide-y divide-[#e8e3d9]">
            {items.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center gap-4 text-sm">
                <img src={item.image} alt={item.name} className="w-16 h-14 rounded-sm object-cover border border-[#e8e3d9]" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-[#181816]">{item.name}</div>
                  <div className="text-xs text-[#635f57]">{item.brand} · Qty: {item.quantity}</div>
                </div>
                <div className="font-semibold text-[#181816] tabular-nums">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
          <button type="button" onClick={() => window.print()} className="btn-outline inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs uppercase tracking-wider">
            <Download className="h-4 w-4" /> Print Invoice
          </button>
          <Link to="/" className="btn-primary inline-flex items-center justify-center gap-2 px-6 py-2.5 text-xs uppercase tracking-wider">
            <Home className="h-4 w-4" /> Return Home
          </Link>
        </div>

        <div className="text-center text-xs text-[#635f57]">
          Questions? Call <a href="tel:+919825759660" className="editorial-link font-medium">+91 98257 59660</a> or email{' '}
          <a href="mailto:sphitesh@gmail.com" className="editorial-link font-medium">sphitesh@gmail.com</a>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
