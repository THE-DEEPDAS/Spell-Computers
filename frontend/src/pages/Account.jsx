import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, LogOut, Package, Save, Shield, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { orderAPI, userAPI } from '../services/api';

const Account = () => {
  const { user, isAuthenticated, isAdmin, loading, logout, updateUser } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState('profile');
  const [profile, setProfile] = useState({ name: '', phone: '', address: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [notice, setNotice] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate('/login', { state: { from: '/account' }, replace: true });
    }
  }, [loading, isAuthenticated, navigate]);

  useEffect(() => {
    if (user) {
      setProfile({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
      });
    }
  }, [user]);

  useEffect(() => {
    if (tab === 'orders' && isAuthenticated) {
      setOrdersLoading(true);
      orderAPI
        .getMyOrders()
        .then((res) => setOrders(Array.isArray(res?.data) ? res.data : []))
        .catch(() => setOrders([]))
        .finally(() => setOrdersLoading(false));
    }
  }, [tab, isAuthenticated]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setNotice({ type: '', text: '' });
    setSaving(true);
    try {
      const res = await userAPI.updateProfile(profile);
      updateUser(res.data);
      setNotice({ type: 'success', text: 'Profile updated successfully.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setNotice({ type: '', text: '' });
    if (passwords.newPassword.length < 8) {
      setNotice({ type: 'error', text: 'New password must be at least 8 characters.' });
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      setNotice({ type: 'error', text: 'New passwords do not match.' });
      return;
    }
    setSaving(true);
    try {
      await userAPI.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setNotice({ type: 'success', text: 'Password updated successfully.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.response?.data?.message || 'Failed to change password.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) {
    return <div className="min-h-screen bg-gray-900 text-gray-300 flex items-center justify-center">Loading account...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold">My Account</h1>
            <p className="text-gray-400 mt-1">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-medium"
              >
                <Shield className="h-4 w-4" />
                Admin Panel
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-gray-800 border border-gray-700 hover:bg-gray-700 px-4 py-2 text-sm font-medium"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        <div className="flex gap-2 border-b border-gray-700 mb-8">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'orders', label: 'My Orders', icon: Package },
            { id: 'security', label: 'Password', icon: Lock },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setNotice({ type: '', text: '' });
              }}
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition ${
                tab === id ? 'border-blue-500 text-blue-400' : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {notice.text && (
          <div
            className={`mb-6 rounded-lg px-4 py-3 text-sm border ${
              notice.type === 'success'
                ? 'bg-green-500/10 border-green-500/40 text-green-200'
                : 'bg-red-500/10 border-red-500/40 text-red-200'
            }`}
          >
            {notice.text}
          </div>
        )}

        {tab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 space-y-5 max-w-2xl">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                required
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Phone Number</label>
              <input
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Default Shipping Address</label>
              <textarea
                rows={3}
                value={profile.address}
                onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-5 py-2.5 font-semibold"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}

        {tab === 'security' && (
          <form onSubmit={handleChangePassword} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 space-y-5 max-w-xl">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Current Password</label>
              <input
                type="password"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                required
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">New Password</label>
              <input
                type="password"
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                required
                minLength={8}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={passwords.confirmPassword}
                onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                required
                minLength={8}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 px-4 py-2.5 text-white focus:border-blue-500 outline-none"
              />
            </div>
            <div className="flex items-center justify-between pt-1">
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-5 py-2.5 font-semibold"
              >
                <Lock className="h-4 w-4" />
                {saving ? 'Updating...' : 'Update Password'}
              </button>
              <Link to="/forgot-password" className="text-sm text-blue-400 hover:text-blue-300">
                Forgot password?
              </Link>
            </div>
          </form>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {ordersLoading ? (
              <div className="text-gray-400">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-10 text-center text-gray-400">
                <Package className="h-10 w-10 mx-auto mb-3 text-gray-500" />
                <p>You haven't placed any orders yet.</p>
                <Link to="/laptops" className="inline-block mt-4 text-blue-400 hover:text-blue-300">
                  Browse products
                </Link>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.orderId} className="bg-gray-800 border border-gray-700 rounded-2xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <div className="font-semibold text-white">{order.orderId}</div>
                      <div className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-blue-500/20 text-blue-300 px-3 py-1 text-xs font-semibold capitalize">
                        {order.status}
                      </span>
                      <span className="rounded-full bg-gray-700 text-gray-200 px-3 py-1 text-xs font-semibold">
                        ₹{Number(order.total || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 border-t border-gray-700 pt-3">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-gray-300">
                        <span>{item.name} × {item.quantity}</span>
                        <span>₹{(item.price * item.quantity).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Account;
