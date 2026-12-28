import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageSquare,
  Package,
  Pencil,
  Plus,
  Save,
  Search,
  Shield,
  ShoppingBag,
  Trash2,
  UploadCloud,
  Users,
  X,
} from 'lucide-react';
import { contactAPI, orderAPI, productAPI, userAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ForgotPassword from './ForgotPassword';

const CATEGORIES = [
  { value: 'laptops', label: 'Laptops' },
  { value: 'desktops', label: 'Desktops' },
  { value: 'printers', label: 'Printers' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'networking', label: 'Networking' },
];

const emptyForm = {
  id: '',
  name: '',
  brand: '',
  category: 'laptops',
  price: '',
  originalPrice: '',
  image: '',
  imagesText: '',
  description: '',
  warranty: '1 Year',
  stockQuantity: 10,
  rating: 4.5,
  reviews: 0,
  features: '',
  inStock: true,
  isFeatured: false,
  isApproved: true,
  isListed: true,
};

const specsObjectToRows = (specs = {}) => {
  const entries = Object.entries(specs && typeof specs === 'object' ? specs : {});
  if (entries.length === 0) return [{ key: '', value: '' }];
  return entries.map(([key, value]) => ({ key, value: String(value ?? '') }));
};

const rowsToSpecsObject = (rows = []) => {
  const result = {};
  for (const row of rows) {
    const k = String(row.key || '').trim();
    if (k) result[k] = String(row.value ?? '').trim();
  }
  return result;
};

const sanitizeDraft = (product = {}) => {
  const primaryImage = product.image || '';
  const extraImages = Array.isArray(product.images)
    ? product.images.filter((url) => url && url !== primaryImage)
    : [];

  return {
    id: product.id || '',
    name: product.name || '',
    brand: product.brand || '',
    category: product.category || 'laptops',
    price: product.price ?? '',
    originalPrice: product.originalPrice ?? product.price ?? '',
    image: primaryImage,
    imagesText: extraImages.join('\n'),
    description: product.description || '',
    warranty: product.warranty || '1 Year',
    stockQuantity: product.stockQuantity ?? 0,
    rating: product.rating ?? 4.5,
    reviews: product.reviews ?? 0,
    features: Array.isArray(product.features) ? product.features.join(', ') : product.features || '',
    inStock: product.inStock !== undefined ? product.inStock : true,
    isFeatured: Boolean(product.isFeatured),
    isApproved: product.isApproved !== undefined ? product.isApproved : true,
    isListed: product.isListed !== undefined ? product.isListed : true,
  };
};

const inputCls =
  'w-full rounded border border-[#d6cfc2] bg-white px-3 py-2 text-sm text-[#181816] focus:border-[#1b3b4b] focus:ring-1 focus:ring-[#1b3b4b] outline-none';

const AdminLoginGate = () => {
  const { adminLogin, user, isAuthenticated, logout } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showForgot, setShowForgot] = useState(false);
  const [adminConfigured, setAdminConfigured] = useState(true);

  useEffect(() => {
    userAPI
      .adminStatus()
      .then((res) => {
        if (res?.data && res.data.adminConfigured === false) {
          setAdminConfigured(false);
        }
      })
      .catch(() => {});
  }, []);

  if (showForgot) {
    return (
      <div className="min-h-[75vh] bg-[#faf8f4] flex items-center justify-center px-4 py-12">
        <ForgotPassword isAdminContext onDone={() => setShowForgot(false)} />
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await adminLogin({ email: email.trim(), password });
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid admin credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[75vh] bg-[#faf8f4] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-[400px] bg-white border border-[#d6cfc2] rounded-sm p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-5 pb-4 border-b border-gray-200">
          <div className="w-10 h-10 rounded-sm bg-[#1b3b4b] text-[#e09d7f] flex items-center justify-center flex-shrink-0">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[#181816]">Store Admin Sign In</h1>
            <p className="text-xs text-[#635f57]">Spell Computers Bilimora Management</p>
          </div>
        </div>

        {!adminConfigured && (
          <div className="mb-4 rounded-sm border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900 space-y-1.5">
            <p className="font-bold">Admin account is not set up yet.</p>
            <p>Run this in the <code className="bg-amber-100 px-1 rounded">backend</code> folder:</p>
            <code className="block bg-white border border-amber-200 p-2 rounded text-[11px] break-all">
              node setup-admin.js admin@example.com YourStrongPassword
            </code>
          </div>
        )}

        {isAuthenticated && user?.role !== 'admin' && (
          <div className="mb-4 rounded-sm border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 flex items-center justify-between gap-2">
            <span>Signed in as customer ({user.email}).</span>
            <button type="button" onClick={logout} className="underline font-semibold">
              Sign out
            </button>
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-sm border border-red-300 bg-red-50 px-3 py-2 text-xs text-[#b85d3b]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#181816] mb-1">Admin Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className={inputCls}
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-[#181816]">Password</label>
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="editorial-link text-xs"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className={`${inputCls} pr-9`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-2.5 top-2.5 text-gray-500"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary w-full py-2.5 text-sm font-semibold"
          >
            {submitting ? 'Signing in...' : 'Sign In to Admin Portal'}
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminPanel = () => {
  const { user, isAdmin, loading: authLoading, logout, updateUser } = useAuth();

  const [activeTab, setActiveTab] = useState('products');
  const [notice, setNotice] = useState({ type: '', text: '' });

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState(emptyForm);
  const [specRows, setSpecRows] = useState([{ key: 'processor', value: '' }, { key: 'ram', value: '' }, { key: 'storage', value: '' }]);
  const [rawSpecsMode, setRawSpecsMode] = useState(false);
  const [rawSpecsText, setRawSpecsText] = useState('{}');
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [inventorySearch, setInventorySearch] = useState('');
  const [inventoryCategory, setInventoryCategory] = useState('all');
  const [inventoryVisibility, setInventoryVisibility] = useState('all');

  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  const [accountProfile, setAccountProfile] = useState({ name: '', phone: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const showNotice = (type, text) => setNotice({ type, text });

  const applyProductToEditor = (product) => {
    setSelectedId(product.id);
    setDraft(sanitizeDraft(product));
    setSpecRows(specsObjectToRows(product.specs));
    setRawSpecsText(JSON.stringify(product.specs || {}, null, 2));
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll({ includeUnlisted: true, limit: 500 });
      const productList = Array.isArray(response?.data) ? response.data : [];
      setProducts(productList);
      if (!selectedId && productList.length > 0) applyProductToEditor(productList[0]);
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await orderAPI.getAll();
      setOrders(Array.isArray(res?.data) ? res.data : []);
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to load orders.');
    }
  };

  const fetchInquiries = async () => {
    try {
      const [msgRes, subRes] = await Promise.all([contactAPI.getAll(), contactAPI.getSubscribers()]);
      setMessages(Array.isArray(msgRes?.data) ? msgRes.data : []);
      setSubscribers(Array.isArray(subRes?.data) ? subRes.data : []);
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to load inquiries.');
    }
  };

  useEffect(() => {
    if (!isAdmin) return;
    fetchProducts();
    setAccountProfile({ name: user?.name || '', phone: user?.phone || '' });
  }, [isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    if (activeTab === 'orders') fetchOrders();
    if (activeTab === 'inquiries') fetchInquiries();
  }, [activeTab, isAdmin]);

  const filteredProducts = useMemo(() => {
    const query = inventorySearch.trim().toLowerCase();
    return products.filter((product) => {
      if (inventoryCategory !== 'all' && product.category !== inventoryCategory) return false;
      if (inventoryVisibility === 'listed' && product.isListed === false) return false;
      if (inventoryVisibility === 'delisted' && product.isListed !== false) return false;
      if (query) {
        return (
          String(product.name || '').toLowerCase().includes(query) ||
          String(product.brand || '').toLowerCase().includes(query) ||
          String(product.category || '').toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [products, inventorySearch, inventoryCategory, inventoryVisibility]);

  const dashboardStats = useMemo(() => {
    const totalProducts = products.length;
    const listedProducts = products.filter((p) => p.isListed !== false).length;
    const delistedProducts = totalProducts - listedProducts;
    const featuredProducts = products.filter((p) => p.isFeatured).length;
    return { totalProducts, listedProducts, delistedProducts, featuredProducts };
  }, [products]);

  if (authLoading) {
    return (
      <div className="min-h-[60vh] bg-[#faf8f4] text-[#635f57] flex items-center justify-center text-sm">
        Checking admin session...
      </div>
    );
  }

  if (!isAdmin) return <AdminLoginGate />;

  const handleCreateNew = () => {
    setSelectedId('');
    setDraft({ ...emptyForm });
    const defaults = [
      { key: 'processor', value: '' },
      { key: 'ram', value: '' },
      { key: 'storage', value: '' },
    ];
    setSpecRows(defaults);
    setRawSpecsText(JSON.stringify(rowsToSpecsObject(defaults), null, 2));
    setNotice({ type: '', text: '' });
  };

  const handleToggleSpecsMode = () => {
    if (!rawSpecsMode) {
      setRawSpecsText(JSON.stringify(rowsToSpecsObject(specRows), null, 2));
      setRawSpecsMode(true);
    } else {
      try {
        const parsed = JSON.parse(rawSpecsText || '{}');
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          showNotice('error', 'Specs JSON must be a valid JSON object.');
          return;
        }
        setSpecRows(specsObjectToRows(parsed));
        setRawSpecsMode(false);
        setNotice({ type: '', text: '' });
      } catch {
        showNotice('error', 'Invalid JSON in specs editor. Fix it before switching modes.');
      }
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      setUploadingImage(true);
      setNotice({ type: '', text: '' });
      const res = await productAPI.uploadImage(file);
      if (res?.data?.url) {
        setDraft((prev) => ({ ...prev, image: res.data.url }));
        showNotice('success', 'Image uploaded successfully. Click Save Changes to apply.');
      }
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Unable to upload image.');
    } finally {
      setUploadingImage(false);
      event.target.value = '';
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setDraft((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSave = async () => {
    setNotice({ type: '', text: '' });
    if (!draft.name.trim() || !draft.brand.trim()) {
      showNotice('error', 'Product Name and Brand are required.');
      return;
    }

    const priceValue = Number(draft.price);
    const originalPriceValue = draft.originalPrice === '' ? priceValue : Number(draft.originalPrice);
    if (Number.isNaN(priceValue) || priceValue < 0 || Number.isNaN(originalPriceValue) || originalPriceValue < 0) {
      showNotice('error', 'Please enter valid non-negative prices.');
      return;
    }

    let specsObj = {};
    if (rawSpecsMode) {
      try {
        const parsed = JSON.parse(rawSpecsText || '{}');
        if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
          showNotice('error', 'Specs JSON must be a key-value object.');
          return;
        }
        specsObj = parsed;
      } catch {
        showNotice('error', 'Invalid Specs JSON syntax.');
        return;
      }
    } else {
      specsObj = rowsToSpecsObject(specRows);
    }

    const primaryImage = draft.image.trim() || 'https://images.pexels.com/photos/18105/pexels-photo.jpg';
    const extraImages = draft.imagesText.split(/\r?\n/).map((u) => u.trim()).filter(Boolean);

    const payload = {
      id: draft.id || undefined,
      name: draft.name.trim(),
      brand: draft.brand.trim(),
      category: draft.category,
      price: priceValue,
      originalPrice: Math.max(priceValue, originalPriceValue),
      image: primaryImage,
      images: Array.from(new Set([primaryImage, ...extraImages])),
      specs: specsObj,
      features: draft.features.split(',').map((item) => item.trim()).filter(Boolean),
      description: draft.description.trim(),
      warranty: draft.warranty.trim() || '1 Year',
      stockQuantity: Math.max(0, parseInt(draft.stockQuantity, 10) || 0),
      rating: Math.min(5, Math.max(0, Number(draft.rating) || 0)),
      reviews: Math.max(0, parseInt(draft.reviews, 10) || 0),
      inStock: Boolean(draft.inStock),
      isFeatured: Boolean(draft.isFeatured),
      isApproved: Boolean(draft.isApproved),
      isListed: Boolean(draft.isListed),
    };

    try {
      setSaving(true);
      if (selectedId) {
        const response = await productAPI.update(selectedId, payload);
        const updatedProduct = response?.data || payload;
        setProducts((prev) => prev.map((p) => (p.id === selectedId ? updatedProduct : p)));
        applyProductToEditor(updatedProduct);
        showNotice('success', `"${updatedProduct.name}" updated successfully.`);
      } else {
        const response = await productAPI.create(payload);
        const createdProduct = response?.data || payload;
        setProducts((prev) => [createdProduct, ...prev]);
        applyProductToEditor(createdProduct);
        showNotice('success', `"${createdProduct.name}" created successfully.`);
      }
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Unable to save product.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleListing = async (productId, currentValue) => {
    try {
      const updated = await productAPI.toggleListing(productId, !currentValue);
      const nextProduct = updated?.data;
      if (nextProduct) {
        setProducts((prev) => prev.map((p) => (p.id === productId ? nextProduct : p)));
        if (selectedId === productId) setDraft((prev) => ({ ...prev, isListed: nextProduct.isListed }));
        showNotice('success', nextProduct.isListed ? 'Product listed on storefront.' : 'Product delisted.');
      }
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to update listing state.');
    }
  };

  const handleDelete = async (productId, name) => {
    if (!window.confirm(`Permanently delete "${name}" from inventory?`)) return;
    try {
      await productAPI.remove(productId);
      const remaining = products.filter((p) => p.id !== productId);
      setProducts(remaining);
      if (selectedId === productId) {
        if (remaining[0]) applyProductToEditor(remaining[0]);
        else handleCreateNew();
      }
      showNotice('success', `"${name}" deleted.`);
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to delete product.');
    }
  };

  const handleUpdateOrder = async (orderId, updates) => {
    try {
      const res = await orderAPI.updateStatus(orderId, updates);
      if (res?.data) {
        setOrders((prev) => prev.map((o) => (o.orderId === orderId ? res.data : o)));
        showNotice('success', `Order ${orderId} updated.`);
      }
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to update order.');
    }
  };

  const handleUpdateMessageStatus = async (id, status) => {
    try {
      const res = await contactAPI.updateStatus(id, status);
      if (res?.data) {
        setMessages((prev) => prev.map((m) => (m._id === id ? res.data : m)));
        showNotice('success', 'Inquiry status updated.');
      }
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to update inquiry.');
    }
  };

  const handleSaveAdminProfile = async (e) => {
    e.preventDefault();
    try {
      const res = await userAPI.updateProfile(accountProfile);
      updateUser(res.data);
      showNotice('success', 'Admin profile updated.');
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to update profile.');
    }
  };

  const handleChangeAdminPassword = async (e) => {
    e.preventDefault();
    if (passwords.newPassword.length < 8) {
      showNotice('error', 'New password must be at least 8 characters.');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      showNotice('error', 'New passwords do not match.');
      return;
    }
    try {
      await userAPI.changePassword({
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showNotice('success', 'Admin password updated successfully.');
    } catch (error) {
      showNotice('error', error.response?.data?.message || 'Failed to change password.');
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] py-6 px-3 sm:px-5">
      <div className="max-w-[1440px] mx-auto">
        {/* Top Bar */}
        <div className="bg-white border border-[#e8e3d9] rounded-sm px-5 py-4 mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1b3b4b]">Spell Computers • Management</p>
            <h1 className="text-2xl font-bold text-[#181816]">Store Management Dashboard</h1>
          </div>
          <div className="flex items-center gap-2.5">
            {activeTab === 'products' && (
              <button
                type="button"
                onClick={handleCreateNew}
                className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#d6cfc2] bg-white hover:bg-[#f2ede4]/60 px-4 py-2 text-xs font-medium text-[#181816]"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-1 border-b border-gray-300 mb-5">
          {[
            { id: 'products', label: 'Manage Inventory', icon: Package },
            { id: 'orders', label: 'Orders', icon: ShoppingBag },
            { id: 'inquiries', label: 'Inquiries & Newsletter', icon: MessageSquare },
            { id: 'account', label: 'Admin Account', icon: Shield },
          ].map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setActiveTab(id);
                setNotice({ type: '', text: '' });
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition ${
                activeTab === id
                  ? 'border-[#b85d3b] bg-white text-[#181816] rounded-t'
                  : 'border-transparent text-[#635f57] hover:text-[#181816]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Notice */}
        {notice.text && (
          <div
            className={`mb-5 flex items-center justify-between gap-3 rounded-sm px-4 py-3 text-sm border ${
              notice.type === 'success'
                ? 'bg-green-50 border-green-300 text-[#2f6f4e]'
                : 'bg-red-50 border-red-300 text-[#b85d3b]'
            }`}
          >
            <div className="flex items-center gap-2">
              {notice.type === 'success' && <CheckCircle2 className="h-4 w-4 flex-shrink-0" />}
              <span>{notice.text}</span>
            </div>
            <button type="button" onClick={() => setNotice({ type: '', text: '' })}>
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-5">
              <div className="bg-white border border-[#e8e3d9] rounded-sm p-4">
                <div className="text-xs text-[#635f57]">Total Products</div>
                <div className="text-2xl font-bold text-[#181816] mt-1">{dashboardStats.totalProducts}</div>
              </div>
              <div className="bg-white border border-[#e8e3d9] rounded-sm p-4">
                <div className="text-xs text-[#635f57]">Active / Listed</div>
                <div className="text-2xl font-bold text-[#2f6f4e] mt-1">{dashboardStats.listedProducts}</div>
              </div>
              <div className="bg-white border border-[#e8e3d9] rounded-sm p-4">
                <div className="text-xs text-[#635f57]">Delisted</div>
                <div className="text-2xl font-bold text-[#b85d3b] mt-1">{dashboardStats.delistedProducts}</div>
              </div>
              <div className="bg-white border border-[#e8e3d9] rounded-sm p-4">
                <div className="text-xs text-[#635f57]">Featured</div>
                <div className="text-2xl font-bold text-[#1b3b4b] mt-1">{dashboardStats.featuredProducts}</div>
              </div>
            </div>

            {loading ? (
              <div className="text-sm text-[#635f57]">Loading inventory...</div>
            ) : (
              <div className="grid gap-5 xl:grid-cols-[380px_minmax(0,1fr)] items-start">
                {/* Inventory Sidebar */}
                <aside className="bg-white border border-[#e8e3d9] rounded-sm overflow-hidden">
                  <div className="p-4 border-b border-gray-200 space-y-2.5 bg-[#f2ede4]/60">
                    <h2 className="text-sm font-bold text-[#181816]">Inventory ({filteredProducts.length})</h2>
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        value={inventorySearch}
                        onChange={(e) => setInventorySearch(e.target.value)}
                        placeholder="Search products..."
                        className="w-full rounded border border-[#d6cfc2] bg-white pl-8 pr-3 py-1.5 text-xs text-[#181816] outline-none focus:border-[#1b3b4b]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={inventoryCategory}
                        onChange={(e) => setInventoryCategory(e.target.value)}
                        className="rounded border border-[#d6cfc2] bg-white px-2 py-1.5 text-xs text-[#181816] outline-none"
                      >
                        <option value="all">All Categories</option>
                        {CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                      <select
                        value={inventoryVisibility}
                        onChange={(e) => setInventoryVisibility(e.target.value)}
                        className="rounded border border-[#d6cfc2] bg-white px-2 py-1.5 text-xs text-[#181816] outline-none"
                      >
                        <option value="all">All Status</option>
                        <option value="listed">Listed</option>
                        <option value="delisted">Delisted</option>
                      </select>
                    </div>
                  </div>

                  <div className="max-h-[780px] overflow-y-auto divide-y divide-gray-200">
                    {filteredProducts.length === 0 ? (
                      <div className="p-6 text-center text-xs text-[#635f57]">No matching products.</div>
                    ) : (
                      filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          className={`p-3.5 transition ${
                            selectedId === product.id ? 'bg-[#f2ede4] border-l-4 border-l-[#1b3b4b]' : 'hover:bg-[#fafafa]'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={product.image || 'https://images.pexels.com/photos/18105/pexels-photo.jpg'}
                              alt={product.name}
                              className="w-14 h-14 object-cover rounded border border-gray-200 flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => applyProductToEditor(product)}
                                  className="text-left text-sm font-semibold text-[#181816] truncate hover:text-[#b85d3b]"
                                >
                                  {product.name}
                                </button>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold flex-shrink-0 ${
                                    product.isListed === false
                                      ? 'bg-red-100 text-[#b85d3b]'
                                      : 'bg-green-100 text-[#2f6f4e]'
                                  }`}
                                >
                                  {product.isListed === false ? 'Delisted' : 'Listed'}
                                </span>
                              </div>
                              <p className="text-[11px] text-[#635f57] capitalize mt-0.5">
                                {product.brand} • {product.category}
                              </p>
                              <p className="text-sm font-bold text-[#181816] mt-1 tabular-nums">
                                ₹{Number(product.price || 0).toLocaleString('en-IN')}
                              </p>
                              <div className="flex items-center gap-1.5 mt-2">
                                <button
                                  type="button"
                                  onClick={() => handleToggleListing(product.id, product.isListed !== false)}
                                  className="inline-flex items-center gap-1 rounded border border-[#d6cfc2] bg-white px-2 py-0.5 text-[11px] text-[#181816] hover:bg-gray-50"
                                >
                                  {product.isListed === false ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                                  {product.isListed === false ? 'List' : 'Delist'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => applyProductToEditor(product)}
                                  className="inline-flex items-center gap-1 rounded border border-[#d6cfc2] bg-white px-2 py-0.5 text-[11px] text-[#181816] hover:bg-gray-50"
                                >
                                  <Pencil className="h-3 w-3" /> Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(product.id, product.name)}
                                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-red-50 px-2 py-0.5 text-[11px] text-[#b85d3b] hover:bg-red-100"
                                >
                                  <Trash2 className="h-3 w-3" /> Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </aside>

                {/* Editor */}
                <section className="bg-white border border-[#e8e3d9] rounded-sm p-6">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-5">
                    <div>
                      <h2 className="text-xl font-bold text-[#181816]">{selectedId ? 'Edit Listing' : 'Add New Product'}</h2>
                      {selectedId && <p className="text-xs text-[#635f57]">Product ID: {selectedId}</p>}
                    </div>
                    {selectedId && (
                      <button type="button" onClick={handleCreateNew} className="editorial-link text-xs font-medium inline-flex items-center gap-1">
                        <Plus className="h-3.5 w-3.5" /> New Product
                      </button>
                    )}
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    <label className="space-y-1">
                      <span className="text-xs font-bold text-[#181816]">Product Name *</span>
                      <input name="name" value={draft.name} onChange={handleChange} className={inputCls} />
                    </label>

                    <label className="space-y-1">
                      <span className="text-xs font-bold text-[#181816]">Brand *</span>
                      <input name="brand" value={draft.brand} onChange={handleChange} className={inputCls} />
                    </label>

                    <label className="space-y-1">
                      <span className="text-xs font-bold text-[#181816]">Category</span>
                      <select name="category" value={draft.category} onChange={handleChange} className={inputCls}>
                        {CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1">
                      <span className="text-xs font-bold text-[#181816]">Warranty</span>
                      <input name="warranty" value={draft.warranty} onChange={handleChange} className={inputCls} />
                    </label>

                    <label className="space-y-1">
                      <span className="text-xs font-bold text-[#181816]">Selling Price (₹) *</span>
                      <input name="price" type="number" min="0" value={draft.price} onChange={handleChange} className={inputCls} />
                    </label>

                    <label className="space-y-1">
                      <span className="text-xs font-bold text-[#181816]">Original / M.R.P. (₹)</span>
                      <input name="originalPrice" type="number" min="0" value={draft.originalPrice} onChange={handleChange} className={inputCls} />
                    </label>

                    <div className="grid grid-cols-3 gap-3 md:col-span-2">
                      <label className="space-y-1">
                        <span className="text-xs font-bold text-[#181816]">Stock Qty</span>
                        <input name="stockQuantity" type="number" min="0" value={draft.stockQuantity} onChange={handleChange} className={inputCls} />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-bold text-[#181816]">Rating (0–5)</span>
                        <input name="rating" type="number" min="0" max="5" step="0.1" value={draft.rating} onChange={handleChange} className={inputCls} />
                      </label>
                      <label className="space-y-1">
                        <span className="text-xs font-bold text-[#181816]">Reviews Count</span>
                        <input name="reviews" type="number" min="0" value={draft.reviews} onChange={handleChange} className={inputCls} />
                      </label>
                    </div>

                    <div className="space-y-1 md:col-span-2">
                      <span className="text-xs font-bold text-[#181816]">Primary Image URL / Upload</span>
                      <div className="flex flex-col sm:flex-row gap-3 items-start">
                        {draft.image && (
                          <img src={draft.image} alt="Preview" className="w-16 h-16 rounded object-cover border border-gray-300 flex-shrink-0" />
                        )}
                        <div className="flex-1 flex gap-2 w-full">
                          <input name="image" value={draft.image} onChange={handleChange} placeholder="https://..." className={inputCls} />
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-[#d6cfc2] bg-[#f2ede4] hover:bg-[#e8e3d9] px-4 py-2 text-xs font-semibold text-[#181816] whitespace-nowrap">
                            <UploadCloud className="h-4 w-4" />
                            {uploadingImage ? 'Uploading...' : 'Upload'}
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                          </label>
                        </div>
                      </div>
                    </div>

                    <label className="space-y-1 md:col-span-2">
                      <span className="text-xs font-bold text-[#181816]">Additional Gallery Image URLs (one per line)</span>
                      <textarea name="imagesText" value={draft.imagesText} onChange={handleChange} rows={2} className={inputCls} />
                    </label>

                    <label className="space-y-1 md:col-span-2">
                      <span className="text-xs font-bold text-[#181816]">Description</span>
                      <textarea name="description" value={draft.description} onChange={handleChange} rows={2} className={inputCls} />
                    </label>

                    <label className="space-y-1 md:col-span-2">
                      <span className="text-xs font-bold text-[#181816]">Key Features (comma separated)</span>
                      <input name="features" value={draft.features} onChange={handleChange} className={inputCls} />
                    </label>

                    {/* Specs Editor */}
                    <div className="space-y-1.5 md:col-span-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#181816]">Specifications</span>
                        <button type="button" onClick={handleToggleSpecsMode} className="editorial-link text-xs">
                          {rawSpecsMode ? 'Switch to Key-Value Editor' : 'Switch to Raw JSON'}
                        </button>
                      </div>

                      {rawSpecsMode ? (
                        <textarea value={rawSpecsText} onChange={(e) => setRawSpecsText(e.target.value)} rows={6} className={`${inputCls} font-mono text-xs`} />
                      ) : (
                        <div className="space-y-2 bg-[#f2ede4]/60 border border-gray-200 rounded-sm p-3">
                          {specRows.map((row, idx) => (
                            <div key={idx} className="flex gap-2">
                              <input
                                value={row.key}
                                onChange={(e) => setSpecRows((prev) => prev.map((r, i) => (i === idx ? { ...r, key: e.target.value } : r)))}
                                placeholder="e.g. processor"
                                className="w-1/3 rounded border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#1b3b4b]"
                              />
                              <input
                                value={row.value}
                                onChange={(e) => setSpecRows((prev) => prev.map((r, i) => (i === idx ? { ...r, value: e.target.value } : r)))}
                                placeholder="e.g. Intel Core i7"
                                className="flex-1 rounded border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#1b3b4b]"
                              />
                              <button
                                type="button"
                                onClick={() => setSpecRows((prev) => prev.filter((_, i) => i !== idx))}
                                className="px-2 rounded border border-red-200 bg-white text-[#b85d3b] hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => setSpecRows((prev) => [...prev, { key: '', value: '' }])}
                            className="inline-flex items-center gap-1 editorial-link text-xs font-medium pt-1"
                          >
                            <Plus className="h-3.5 w-3.5" /> Add Spec Row
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2 flex flex-wrap gap-6 pt-2 text-xs font-medium text-[#181816]">
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="inStock" checked={draft.inStock} onChange={handleChange} className="accent-[#1b3b4b]" />
                        In Stock
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="isFeatured" checked={draft.isFeatured} onChange={handleChange} className="accent-[#1b3b4b]" />
                        Featured on Home
                      </label>
                      <label className="inline-flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" name="isListed" checked={draft.isListed} onChange={handleChange} className="accent-[#1b3b4b]" />
                        Visible in Storefront
                      </label>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end border-t border-gray-200 pt-4">
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving || !draft.name.trim() || !draft.brand.trim()}
                      className="btn-primary inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold"
                    >
                      <Save className="h-4 w-4" />
                      {saving ? 'Saving...' : selectedId ? 'Save Changes' : 'Create Product'}
                    </button>
                  </div>
                </section>
              </div>
            )}
          </>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="bg-white border border-[#e8e3d9] rounded-sm p-10 text-center text-sm text-[#635f57]">
                No orders yet.
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.orderId} className="bg-white border border-[#e8e3d9] rounded-sm overflow-hidden">
                  <div className="bg-[#f2ede4] border-b border-[#e8e3d9] px-5 py-3 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-sm text-[#181816]">{order.orderId}</div>
                      <div className="text-xs text-[#635f57]">
                        {order.customerInfo?.firstName} {order.customerInfo?.lastName} • {order.customerInfo?.phone} • {order.customerInfo?.email}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrder(order.orderId, { status: e.target.value })}
                        className="rounded border border-[#d6cfc2] bg-white px-2.5 py-1 text-xs"
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                      <select
                        value={order.paymentStatus}
                        onChange={(e) => handleUpdateOrder(order.orderId, { paymentStatus: e.target.value })}
                        className="rounded border border-[#d6cfc2] bg-white px-2.5 py-1 text-xs"
                      >
                        <option value="pending">Payment Pending</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                      </select>
                      <span className="font-bold text-sm text-[#181816] ml-2">
                        ₹{Number(order.total || 0).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-1.5 text-sm">
                    {order.items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-[#333]">
                        <span>{item.name} × {item.quantity}</span>
                        <span className="font-medium tabular-nums">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* INQUIRIES TAB */}
        {activeTab === 'inquiries' && (
          <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#181816]">Contact Inquiries ({messages.length})</h2>
              {messages.length === 0 ? (
                <div className="bg-white border border-[#e8e3d9] rounded-sm p-8 text-center text-sm text-[#635f57]">
                  No contact messages yet.
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg._id} className="bg-white border border-[#e8e3d9] rounded-sm p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[#181816]">{msg.name}</div>
                        <div className="text-xs text-[#635f57]">{msg.email} {msg.phone ? `• ${msg.phone}` : ''}</div>
                      </div>
                      <select
                        value={msg.status}
                        onChange={(e) => handleUpdateMessageStatus(msg._id, e.target.value)}
                        className="rounded border border-[#d6cfc2] bg-white px-2.5 py-1 text-xs"
                      >
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                    <p className="text-sm text-[#333]">{msg.message}</p>
                    <div className="text-[11px] text-[#635f57]">{new Date(msg.createdAt).toLocaleString('en-IN')}</div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-3">
              <h2 className="text-lg font-bold text-[#181816] flex items-center gap-2">
                <Users className="h-4 w-4 text-[#1b3b4b]" />
                Newsletter ({subscribers.length})
              </h2>
              <div className="bg-white border border-[#e8e3d9] rounded-sm p-4 max-h-[520px] overflow-y-auto divide-y divide-gray-200">
                {subscribers.length === 0 ? (
                  <div className="text-xs text-[#635f57] text-center py-4">No subscribers yet.</div>
                ) : (
                  subscribers.map((sub) => (
                    <div key={sub._id} className="py-2 text-xs">
                      <div className="font-medium text-[#181816]">{sub.email}</div>
                      <div className="text-[#635f57]">{new Date(sub.createdAt).toLocaleDateString('en-IN')}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ADMIN ACCOUNT TAB */}
        {activeTab === 'account' && (
          <div className="grid gap-5 md:grid-cols-2">
            <form onSubmit={handleSaveAdminProfile} className="bg-white border border-[#e8e3d9] rounded-sm p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#181816]">Admin Profile</h2>
              <p className="text-xs text-[#635f57]">Single admin login: {user?.email}</p>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#181816]">Display Name</span>
                <input value={accountProfile.name} onChange={(e) => setAccountProfile({ ...accountProfile, name: e.target.value })} required className={inputCls} />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#181816]">Phone</span>
                <input value={accountProfile.phone} onChange={(e) => setAccountProfile({ ...accountProfile, phone: e.target.value })} className={inputCls} />
              </label>
              <button type="submit" className="btn-primary inline-flex items-center gap-2 px-5 py-2 text-sm">
                <Save className="h-4 w-4" /> Save Profile
              </button>
            </form>

            <form onSubmit={handleChangeAdminPassword} className="bg-white border border-[#e8e3d9] rounded-sm p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#181816]">Change Admin Password</h2>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#181816]">Current Password</span>
                <input type="password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} required className={inputCls} />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#181816]">New Password (min 8 chars)</span>
                <input type="password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} required minLength={8} className={inputCls} />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#181816]">Confirm New Password</span>
                <input type="password" value={passwords.confirmPassword} onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })} required minLength={8} className={inputCls} />
              </label>
              <button type="submit" className="btn-primary inline-flex items-center gap-2 px-5 py-2 text-sm">
                <Lock className="h-4 w-4" /> Update Password
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
