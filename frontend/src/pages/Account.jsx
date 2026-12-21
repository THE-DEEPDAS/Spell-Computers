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
    return <div className="min-h-[60vh] bg-[#eaeded] text-[#565959] flex items-center justify-center text-sm">Loading account...</div>;
  }

  const inputClass =
    'w-full rounded border border-[#a6a6a6] bg-white px-3 py-2 text-sm text-[#0f1111] focus:border-[#007185] focus:ring-1 focus:ring-[#007185] outline-none';

  return (
    <div className="min-h-screen bg-[#eaeded] py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white border border-[#e3e6e6] rounded-md p-6 mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0f1111]">Your Account</h1>
            <p className="text-xs text-[#565959] mt-0.5">{user.name} • {user.email}</p>
          </div>
          <div className="flex items-center gap-2.5">
            {isAdmin && (
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#232f3e] hover:bg-[#37475a] px-4 py-2 text-xs font-semibold text-white"
              >
                <Shield className="h-3.5 w-3.5 text-[#febd69]" />
                Admin Panel
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#d5d9d9] bg-white hover:bg-[#f7f8f8] px-4 py-2 text-xs font-medium text-[#0f1111]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>

        <div className="flex gap-1 border-b border-gray-300 mb-5">
          {[
            { id: 'profile', label: 'Login & Profile', icon: User },
            { id: 'orders', label: 'Your Orders', icon: Package },
            { id: 'security', label: 'Password & Security', icon: Lock },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTab(id);
                setNotice({ type: '', text: '' });
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
                tab === id
                  ? 'border-[#e47911] text-[#0f1111] bg-white rounded-t'
                  : 'border-transparent text-[#565959] hover:text-[#0f1111]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {notice.text && (
          <div
            className={`mb-5 rounded-md px-4 py-3 text-sm border ${
              notice.type === 'success'
                ? 'bg-green-50 border-green-300 text-[#007600]'
                : 'bg-red-50 border-red-300 text-[#cc0c39]'
            }`}
          >
            {notice.text}
          </div>
        )}

        {tab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="bg-white border border-[#e3e6e6] rounded-md p-6 space-y-4 max-w-2xl">
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Full Name</label>
              <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} required className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Phone Number</label>
              <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Default Shipping Address</label>
              <textarea rows={3} value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} className={inputClass} />
            </div>
            <button type="submit" disabled={saving} className="btn-cart inline-flex items-center gap-2 px-6 py-2 text-sm">
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}

        {tab === 'security' && (
          <form onSubmit={handleChangePassword} className="bg-white border border-[#e3e6e6] rounded-md p-6 space-y-4 max-w-xl">
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Current Password</label>
              <input type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} required className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">New Password</label>
              <input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} required minLength={8} className={inputClass} />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0f1111] mb-1">Confirm New Password</label>
              <input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} required minLength={8} className={inputClass} />
            </div>
            <div className="flex items-center justify-between pt-1">
              <button type="submit" disabled={saving} className="btn-cart inline-flex items-center gap-2 px-6 py-2 text-sm">
                <Lock className="h-4 w-4" />
                {saving ? 'Updating...' : 'Update Password'}
              </button>
              <Link to="/forgot-password" className="retail-link text-xs">
                Forgot password?
              </Link>
            </div>
          </form>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {ordersLoading ? (
              <div className="text-sm text-[#565959]">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="bg-white border border-[#e3e6e6] rounded-md p-10 text-center text-[#565959]">
                <Package className="h-10 w-10 mx-auto mb-2 text-gray-400" />
                <p className="text-sm">You haven't placed any orders yet.</p>
                <Link to="/products" className="inline-block mt-3 retail-link text-sm font-medium">
                  Start shopping
                </Link>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.orderId} className="bg-white border border-[#e3e6e6] rounded-md overflow-hidden">
                  <div className="bg-[#f0f2f2] border-b border-[#e3e6e6] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[#565959]">
                    <div className="flex flex-wrap gap-6">
                      <div>
                        <div className="uppercase font-medium">Order Placed</div>
                        <div className="text-[#0f1111] font-semibold">{new Date(order.createdAt).toLocaleDateString('en-IN')}</div>
                      </div>
                      <div>
                        <div className="uppercase font-medium">Total</div>
                        <div className="text-[#0f1111] font-semibold">₹{Number(order.total || 0).toLocaleString('en-IN')}</div>
                      </div>
                      <div>
                        <div className="uppercase font-medium">Order #</div>
                        <div className="text-[#0f1111] font-semibold">{order.orderId}</div>
                      </div>
                    </div>
                    <span className="rounded-full bg-[#e7f4f5] text-[#007185] px-3 py-1 font-bold capitalize">
                      {order.status}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm text-[#0f1111]">
                        <span>{item.name} × {item.quantity}</span>
                        <span className="font-semibold tabular-nums">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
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
