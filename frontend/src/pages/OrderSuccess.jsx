import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle, Download, Home, Package } from 'lucide-react';

const OrderSuccess = () => {
  const location = useLocation();
  const orderData = location.state;

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Order Not Found</h2>
          <Link to="/" className="text-blue-400 hover:text-blue-300">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const { paymentId, orderId, amount, items, customerInfo } = orderData;

  return (
    <div className="min-h-screen bg-gray-900 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-green-500 rounded-full p-4">
              <CheckCircle className="h-16 w-16 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Order Placed Successfully!</h1>
          <p className="text-xl text-gray-300">
            Thank you for your purchase. Your order has been confirmed and will be processed shortly.
          </p>
        </div>

        {/* Order Details */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Order Information */}
          <div className="bg-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6 flex items-center">
              <Package className="h-6 w-6 mr-2" />
              Order Information
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-300">Order ID:</span>
                <span className="text-white font-semibold">{orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Payment ID:</span>
                <span className="text-white font-semibold">{paymentId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Order Date:</span>
                <span className="text-white font-semibold">{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Total Amount:</span>
                <span className="text-white font-semibold">₹{amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Payment Status:</span>
                <span className="text-green-400 font-semibold">Paid</span>
              </div>
            </div>
          </div>

          {/* Shipping Information */}
          <div className="bg-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Shipping Address</h2>
            
            <div className="text-gray-300 space-y-2">
              <div className="text-white font-semibold">
                {customerInfo.firstName} {customerInfo.lastName}
              </div>
              <div>{customerInfo.address}</div>
              <div>{customerInfo.city}, {customerInfo.state} - {customerInfo.pincode}</div>
              <div>{customerInfo.phone}</div>
              <div>{customerInfo.email}</div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="bg-gray-800 rounded-2xl p-6 mb-12">
          <h2 className="text-xl font-bold text-white mb-6">Order Items</h2>
          
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-4 p-4 bg-gray-700 rounded-lg">
                <div className="w-16 h-16 bg-gray-600 rounded-lg overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-white font-semibold">{item.name}</div>
                  <div className="text-gray-400 text-sm">{item.brand}</div>
                  <div className="text-blue-400 font-semibold">₹{item.price.toLocaleString()}</div>
                </div>
                <div className="text-right">
                  <div className="text-gray-300">Qty: {item.quantity}</div>
                  <div className="text-white font-semibold">
                    ₹{(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-8 mb-12">
          <h2 className="text-xl font-bold text-white mb-6">What's Next?</h2>
          
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="bg-blue-500 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">1</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Order Processing</h3>
              <p className="text-gray-300 text-sm">We'll process your order within 24 hours</p>
            </div>
            <div>
              <div className="bg-purple-500 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">2</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Shipping</h3>
              <p className="text-gray-300 text-sm">Your order will be shipped within 2-3 business days</p>
            </div>
            <div>
              <div className="bg-green-500 rounded-full p-3 w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                <span className="text-white font-bold">3</span>
              </div>
              <h3 className="text-white font-semibold mb-2">Delivery</h3>
              <p className="text-gray-300 text-sm">Expect delivery within 5-7 business days</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center justify-center space-x-2 bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
          >
            <Download className="h-5 w-5" />
            <span>Print / Save Invoice</span>
          </button>
          
          <Link
            to="/"
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105"
          >
            <Home className="h-5 w-5" />
            <span>Continue Shopping</span>
          </Link>
        </div>

        {/* Support Information */}
        <div className="text-center mt-12 p-6 bg-gray-800 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-2">Need Help?</h3>
          <p className="text-gray-300 mb-4">
            If you have any questions about your order, feel free to contact our support team.
          </p>
          <div className="flex justify-center space-x-6 text-sm">
            <a href="tel:+919825759660" className="text-blue-400 hover:underline">📞 +91 98257 59660</a>
            <a href="mailto:sphitesh@gmail.com" className="text-blue-400 hover:underline">✉️ sphitesh@gmail.com</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;