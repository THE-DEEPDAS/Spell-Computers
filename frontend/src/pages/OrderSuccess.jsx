import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Download, Home, Package } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const orderData = location.state;

  if (!orderData) {
    return (
      <div className="min-h-[60vh] bg-[#eaeded] flex items-center justify-center px-4">
        <div className="bg-white border border-[#e3e6e6] rounded-md p-10 text-center">
          <h2 className="text-xl font-bold text-[#0f1111] mb-3">Order Not Found</h2>
          <Link to="/" className="retail-link text-sm font-medium">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const { paymentId, orderId, amount, items, customerInfo, paymentStatus } = orderData;

  return (
    <div className="min-h-screen bg-[#eaeded] py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="bg-white border border-[#e3e6e6] rounded-md p-8">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="h-10 w-10 text-[#007600] flex-shrink-0 mt-0.5" />
            <div>
              <h1 className="text-2xl font-bold text-[#007600]">Order placed, thank you!</h1>
              <p className="text-sm text-[#333] mt-1">
                Confirmation has been recorded at Spell Computers Bilimora. Our team will process your order shortly.
              </p>
              <div className="mt-3 text-xs text-[#565959]">
                Order ID: <strong className="text-[#0f1111]">{orderId}</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="bg-white border border-[#e3e6e6] rounded-md p-6">
            <h2 className="text-base font-bold text-[#0f1111] mb-3 flex items-center gap-2">
              <Package className="h-4 w-4 text-[#007185]" />
              Order Details
            </h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-[#565959]">Order ID</span><span className="font-semibold text-[#0f1111]">{orderId}</span></div>
              <div className="flex justify-between"><span className="text-[#565959]">Payment</span><span className="font-semibold text-[#0f1111]">{paymentId}</span></div>
              <div className="flex justify-between"><span className="text-[#565959]">Date</span><span className="text-[#0f1111]">{new Date().toLocaleDateString('en-IN')}</span></div>
              <div className="flex justify-between"><span className="text-[#565959]">Status</span><span className="text-[#007600] font-semibold capitalize">{paymentStatus || 'Confirmed'}</span></div>
              <div className="flex justify-between border-t border-gray-200 pt-2"><span className="font-bold text-[#0f1111]">Total</span><span className="font-bold text-[#b12704]">₹{Number(amount || 0).toLocaleString('en-IN')}</span></div>
            </div>
          </div>

          <div className="bg-white border border-[#e3e6e6] rounded-md p-6">
            <h2 className="text-base font-bold text-[#0f1111] mb-3">Delivery Address</h2>
            <div className="text-sm text-[#333] space-y-1">
              <div className="font-semibold text-[#0f1111]">{customerInfo.firstName} {customerInfo.lastName}</div>
              <div>{customerInfo.address}</div>
              <div>{customerInfo.city}, {customerInfo.state} - {customerInfo.pincode}</div>
              <div>{customerInfo.phone}</div>
              <div>{customerInfo.email}</div>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#e3e6e6] rounded-md p-6">
          <h2 className="text-base font-bold text-[#0f1111] mb-4">Items Ordered</h2>
          <div className="divide-y divide-gray-200">
            {items.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded object-cover border border-gray-200" />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm text-[#0f1111]">{item.name}</div>
                  <div className="text-xs text-[#565959]">{item.brand} • Qty: {item.quantity}</div>
                </div>
                <div className="font-bold text-sm text-[#0f1111] tabular-nums">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#d5d9d9] bg-white hover:bg-[#f7f8f8] px-6 py-2.5 text-sm font-medium text-[#0f1111]"
          >
            <Download className="h-4 w-4" />
            Print / Save Invoice
          </button>
          <Link to="/" className="btn-cart inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm">
            <Home className="h-4 w-4" />
            Continue Shopping
          </Link>
        </div>

        <div className="text-center text-xs text-[#565959] pt-2">
          Need help? Call <a href="tel:+919825759660" className="retail-link">+91 98257 59660</a> or email{' '}
          <a href="mailto:sphitesh@gmail.com" className="retail-link">sphitesh@gmail.com</a>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
