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
    if (user) setProfile({ name: user.name || '', phone: user.phone || '', address: user.address || '' });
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
    if (passwords.newPassword.length < 8) return setNotice({ type: 'error', text: 'New password must be at least 8 characters.' });
    if (passwords.newPassword !== passwords.confirmPassword) return setNotice({ type: 'error', text: 'New passwords do not match.' });
    setSaving(true);
    try {
      await userAPI.changePassword({ currentPassword: passwords.currentPassword, newPassword: passwords.newPassword });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      setNotice({ type: 'success', text: 'Password updated successfully.' });
    } catch (err) {
      setNotice({ type: 'error', text: err.response?.data?.message || 'Failed to change password.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) {
    return <div className="min-h-[60vh] bg-[#faf8f4] text-[#635f57] flex items-center justify-center text-sm">Loading account...</div>;
  }

  return (
    <div className="min-h-screen bg-[#faf8f4] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e8e3d9] pb-5 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1">Account</p>
            <h1 className="font-display text-3xl font-medium text-[#181816]">{user.name}</h1>
            <p className="text-xs text-[#635f57] mt-0.5">{user.email}</p>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link to="/admin" className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider">
                <Shield className="h-3.5 w-3.5" /> Admin
              </Link>
            )}
            <button type="button" onClick={() => { logout(); navigate('/'); }} className="btn-outline inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-wider">
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
          </div>
        </div>

        <div className="flex gap-6 border-b border-[#e8e3d9] mb-8">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'orders', label: 'Orders', icon: Package },
            { id: 'security', label: 'Password', icon: Lock },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => { setTab(id); setNotice({ type: '', text: '' }); }}
              className={`inline-flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors ${
                tab === id ? 'border-[#b85d3b] text-[#181816]' : 'border-transparent text-[#635f57] hover:text-[#181816]'
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        {notice.text && (
          <div className={`mb-6 rounded-sm px-4 py-3 text-sm border ${notice.type === 'success' ? 'bg-[#2f6f4e]/10 border-[#2f6f4e]/30 text-[#2f6f4e]' : 'bg-[#b85d3b]/10 border-[#b85d3b]/40 text-[#7f361b]'}`}>
            {notice.text}
          </div>
        )}

        {tab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="paper-card p-6 space-y-4 max-w-xl">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Full Name</span>
              <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} required className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Phone Number</span>
              <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Default Delivery Address</span>
              <textarea rows={3} value={profile.address} onChange={(e) => setProfile({ ...profile, address: e.target.value })} className="field-input" />
            </label>
            <button type="submit" disabled={saving} className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-xs uppercase tracking-wider">
              <Save className="h-3.5 w-3.5" /> {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        )}

        {tab === 'security' && (
          <form onSubmit={handleChangePassword} className="paper-card p-6 space-y-4 max-w-xl">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Current Password</span>
              <input type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} required className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">New Password</span>
              <input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} required minLength={8} className="field-input" />
            </label>
            <label className="block space-y-1">
              <span className="text-xs font-medium text-[#3b3934]">Confirm New Password</span>
              <input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} required minLength={8} className="field-input" />
            </label>
            <div className="flex items-center justify-between pt-1">
              <button type="submit" disabled={saving} className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-xs uppercase tracking-wider">
                <Lock className="h-3.5 w-3.5" /> {saving ? 'Updating...' : 'Update Password'}
              </button>
              <Link to="/forgot-password" className="text-xs editorial-link">Forgot password?</Link>
            </div>
          </form>
        )}

        {tab === 'orders' && (
          <div className="space-y-4">
            {ordersLoading ? (
              <div className="text-sm text-[#635f57]">Loading orders...</div>
            ) : orders.length === 0 ? (
              <div className="paper-card p-10 text-center text-[#635f57]">
                <Package className="h-10 w-10 mx-auto mb-3 text-[#8c867c] stroke-[1.3]" />
                <p className="text-sm">You haven't placed any orders yet.</p>
                <Link to="/products" className="inline-block mt-3 text-sm editorial-link font-medium">Explore catalog</Link>
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.orderId} className="paper-card overflow-hidden">
                  <div className="bg-[#f2ede4]/70 border-b border-[#e8e3d9] px-5 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                    <div className="flex flex-wrap gap-6 text-[#635f57]">
                      <div>
                        <div className="uppercase tracking-wider text-[10px]">Placed</div>
                        <div className="text-[#181816] font-semibold">{new Date(order.createdAt).toLocaleDateString('en-IN')}</div>
                      </div>
                      <div>
                        <div className="uppercase tracking-wider text-[10px]">Total</div>
                        <div className="text-[#181816] font-semibold">₹{Number(order.total || 0).toLocaleString('en-IN')}</div>
                      </div>
                      <div>
                        <div className="uppercase tracking-wider text-[10px]">Reference</div>
                        <div className="text-[#181816] font-semibold">{order.orderId}</div>
                      </div>
                    </div>
                    <span className="text-[#1b3b4b] font-semibold capitalize">{order.status}</span>
                  </div>
                  <div className="p-5 space-y-2 text-sm">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-[#181816]">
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
