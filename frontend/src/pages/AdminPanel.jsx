import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  Mail,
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
    if (k) {
      result[k] = String(row.value ?? '').trim();
    }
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
      <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 py-16">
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
    <div className="min-h-screen bg-gray-900 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md bg-gray-800 border border-gray-700 rounded-2xl p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="mx-auto mb-3 w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
            <Shield className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">Admin Portal</h1>
          <p className="text-gray-400 text-sm mt-1">Sign in with the Spell Computers admin account</p>
        </div>

        {!adminConfigured && (
          <div className="mb-5 rounded-lg border border-yellow-500/40 bg-yellow-500/10 p-4 text-xs text-yellow-200 space-y-2">
            <p className="font-semibold">Admin account is not set up yet.</p>
            <p>Run this command inside the <code className="bg-black/40 px-1 rounded">backend</code> folder:</p>
            <code className="block bg-black/50 p-2 rounded text-[11px] break-all">
              node setup-admin.js admin@example.com YourStrongPassword
            </code>
          </div>
        )}

        {isAuthenticated && user?.role !== 'admin' && (
          <div className="mb-5 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-3 text-sm text-orange-200 flex items-center justify-between gap-2">
            <span>Signed in as customer ({user.email}).</span>
            <button type="button" onClick={logout} className="underline text-xs font-medium">
              Sign out
            </button>
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Admin Email</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="admin@spellcomputers.com"
                className="w-full rounded-lg bg-gray-900 border border-gray-700 pl-10 pr-4 py-3 text-white focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-300">Password</label>
              <button
                type="button"
                onClick={() => setShowForgot(true)}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter admin password"
                className="w-full rounded-lg bg-gray-900 border border-gray-700 pl-10 pr-11 py-3 text-white focus:border-blue-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-400 hover:text-gray-200"
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 py-3 font-semibold text-white transition"
          >
            {submitting ? 'Signing in...' : 'Sign In to Admin Panel'}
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

  // Products state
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

  // Orders & Inquiries state
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [subscribers, setSubscribers] = useState([]);

  // Admin account state
  const [accountProfile, setAccountProfile] = useState({ name: '', phone: '' });
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });

  const showNotice = (type, text) => {
    setNotice({ type, text });
  };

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
      if (!selectedId && productList.length > 0) {
        applyProductToEditor(productList[0]);
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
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
      <div className="min-h-screen bg-gray-900 text-gray-300 flex items-center justify-center">
        Checking admin session...
      </div>
    );
  }

  if (!isAdmin) {
    return <AdminLoginGate />;
  }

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
        showNotice('success', 'Image uploaded successfully! Click Save to apply.');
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
    setDraft((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async () => {
    setNotice({ type: '', text: '' });

    if (!draft.name.trim() || !draft.brand.trim()) {
      showNotice('error', 'Product Name and Brand are required.');
      return;
    }

    const priceValue = Number(draft.price);
    const originalPriceValue = draft.originalPrice === '' ? priceValue : Number(draft.originalPrice);
    if (Number.isNaN(priceValue) || priceValue < 0) {
      showNotice('error', 'Please enter a valid non-negative price.');
      return;
    }
    if (Number.isNaN(originalPriceValue) || originalPriceValue < 0) {
      showNotice('error', 'Please enter a valid non-negative original price.');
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
        showNotice('error', 'Invalid Specs JSON syntax. Please fix it before saving.');
        return;
      }
    } else {
      specsObj = rowsToSpecsObject(specRows);
    }

    const primaryImage = draft.image.trim() || 'https://images.pexels.com/photos/18105/pexels-photo.jpg';
    const extraImages = draft.imagesText
      .split(/\r?\n/)
      .map((u) => u.trim())
      .filter(Boolean);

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
      features: draft.features
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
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
        showNotice('success', `"${updatedProduct.name}" updated successfully!`);
      } else {
        const response = await productAPI.create(payload);
        const createdProduct = response?.data || payload;
        setProducts((prev) => [createdProduct, ...prev]);
        applyProductToEditor(createdProduct);
        showNotice('success', `"${createdProduct.name}" created successfully!`);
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
        if (selectedId === productId) {
          setDraft((prev) => ({ ...prev, isListed: nextProduct.isListed }));
        }
        showNotice('success', nextProduct.isListed ? 'Product is now listed on the storefront.' : 'Product delisted from the storefront.');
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
        if (remaining[0]) {
          applyProductToEditor(remaining[0]);
        } else {
          handleCreateNew();
        }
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
    <div className="min-h-screen bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-400">Spell Computers Admin</p>
            <h1 className="text-3xl md:text-4xl font-bold mt-1">Management Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            {activeTab === 'products' && (
              <button
                type="button"
                onClick={handleCreateNew}
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 rounded-lg px-4 py-2.5 text-sm font-medium"
              >
                <Plus className="h-4 w-4" />
                New Product
              </button>
            )}
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-2 bg-gray-800 border border-gray-700 hover:bg-gray-700 rounded-lg px-4 py-2.5 text-sm font-medium text-gray-200"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-gray-700 mb-6">
          {[
            { id: 'products', label: 'Products', icon: Package },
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
              className={`inline-flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition ${
                activeTab === id ? 'border-blue-500 text-blue-400' : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>

        {/* Notice Banner */}
        {notice.text && (
          <div
            className={`mb-6 flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-sm border ${
              notice.type === 'success'
                ? 'bg-green-500/10 border-green-500/40 text-green-200'
                : 'bg-red-500/10 border-red-500/40 text-red-200'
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
            <div className="grid gap-4 md:grid-cols-4 mb-8">
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5">
                <div className="text-sm text-gray-400">Total Products</div>
                <div className="text-3xl font-bold mt-2">{dashboardStats.totalProducts}</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5">
                <div className="text-sm text-gray-400">Listed</div>
                <div className="text-3xl font-bold mt-2 text-green-400">{dashboardStats.listedProducts}</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5">
                <div className="text-sm text-gray-400">Delisted</div>
                <div className="text-3xl font-bold mt-2 text-red-400">{dashboardStats.delistedProducts}</div>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5">
                <div className="text-sm text-gray-400">Featured</div>
                <div className="text-3xl font-bold mt-2 text-blue-400">{dashboardStats.featuredProducts}</div>
              </div>
            </div>

            {loading ? (
              <div className="text-gray-300">Loading products...</div>
            ) : (
              <div className="grid gap-8 xl:grid-cols-[400px_minmax(0,1fr)]">
                {/* Inventory List */}
                <aside className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden flex flex-col">
                  <div className="p-4 border-b border-gray-700 space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-semibold">Inventory ({filteredProducts.length})</h2>
                    </div>
                    <div className="relative">
                      <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        value={inventorySearch}
                        onChange={(e) => setInventorySearch(e.target.value)}
                        placeholder="Search products..."
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 pl-9 pr-3 py-2 text-sm text-white focus:border-blue-500 outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <select
                        value={inventoryCategory}
                        onChange={(e) => setInventoryCategory(e.target.value)}
                        className="rounded-lg bg-gray-900 border border-gray-700 px-2.5 py-2 text-xs text-white outline-none"
                      >
                        <option value="all">All Categories</option>
                        {CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                      <select
                        value={inventoryVisibility}
                        onChange={(e) => setInventoryVisibility(e.target.value)}
                        className="rounded-lg bg-gray-900 border border-gray-700 px-2.5 py-2 text-xs text-white outline-none"
                      >
                        <option value="all">All Status</option>
                        <option value="listed">Listed</option>
                        <option value="delisted">Delisted</option>
                      </select>
                    </div>
                  </div>

                  <div className="max-h-[820px] overflow-y-auto">
                    {filteredProducts.length === 0 ? (
                      <div className="p-6 text-center text-sm text-gray-400">No matching products.</div>
                    ) : (
                      filteredProducts.map((product) => (
                        <div
                          key={product.id}
                          className={`border-b border-gray-700 p-4 transition ${
                            selectedId === product.id ? 'bg-gray-700/80' : 'bg-gray-800 hover:bg-gray-700/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <img
                              src={product.image || 'https://images.pexels.com/photos/18105/pexels-photo.jpg'}
                              alt={product.name}
                              className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <button
                                  type="button"
                                  onClick={() => applyProductToEditor(product)}
                                  className="text-left font-semibold text-white truncate hover:text-blue-300"
                                >
                                  {product.name}
                                </button>
                                <span
                                  className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold flex-shrink-0 ${
                                    product.isListed === false
                                      ? 'bg-red-500/20 text-red-300'
                                      : 'bg-green-500/20 text-green-300'
                                  }`}
                                >
                                  {product.isListed === false ? 'Delisted' : 'Listed'}
                                </span>
                              </div>
                              <p className="text-xs text-gray-400 mt-1 capitalize">
                                {product.brand} • {product.category}
                              </p>
                              <p className="text-base font-bold text-blue-300 mt-1">
                                ₹{Number(product.price || 0).toLocaleString()}
                              </p>
                              <div className="flex items-center gap-2 mt-2.5">
                                <button
                                  type="button"
                                  onClick={() => handleToggleListing(product.id, product.isListed !== false)}
                                  className="inline-flex items-center gap-1 rounded-md bg-gray-700 px-2 py-1 text-xs text-gray-200 hover:bg-gray-600"
                                >
                                  {product.isListed === false ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                                  {product.isListed === false ? 'List' : 'Delist'}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => applyProductToEditor(product)}
                                  className="inline-flex items-center gap-1 rounded-md bg-gray-700 px-2 py-1 text-xs text-gray-200 hover:bg-gray-600"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDelete(product.id, product.name)}
                                  className="inline-flex items-center gap-1 rounded-md bg-red-500/20 px-2 py-1 text-xs text-red-200 hover:bg-red-500/30"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </aside>

                {/* Product Editor */}
                <section className="bg-gray-800 rounded-2xl border border-gray-700 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-semibold">{selectedId ? 'Edit Product' : 'Add New Product'}</h2>
                      {selectedId && <p className="text-xs text-gray-400 mt-1">ID: {selectedId}</p>}
                    </div>
                    {selectedId && (
                      <button
                        type="button"
                        onClick={handleCreateNew}
                        className="inline-flex items-center gap-1.5 text-sm text-gray-300 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                        New Product
                      </button>
                    )}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="space-y-1.5">
                      <span className="text-sm text-gray-300">Product Name *</span>
                      <input
                        name="name"
                        value={draft.name}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <label className="space-y-1.5">
                      <span className="text-sm text-gray-300">Brand *</span>
                      <input
                        name="brand"
                        value={draft.brand}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <label className="space-y-1.5">
                      <span className="text-sm text-gray-300">Category</span>
                      <select
                        name="category"
                        value={draft.category}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c.value} value={c.value}>{c.label}</option>
                        ))}
                      </select>
                    </label>

                    <label className="space-y-1.5">
                      <span className="text-sm text-gray-300">Warranty</span>
                      <input
                        name="warranty"
                        value={draft.warranty}
                        onChange={handleChange}
                        placeholder="e.g. 1 Year Brand Warranty"
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <label className="space-y-1.5">
                      <span className="text-sm text-gray-300">Selling Price (₹) *</span>
                      <input
                        name="price"
                        type="number"
                        min="0"
                        value={draft.price}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <label className="space-y-1.5">
                      <span className="text-sm text-gray-300">Original / MRP Price (₹)</span>
                      <input
                        name="originalPrice"
                        type="number"
                        min="0"
                        value={draft.originalPrice}
                        onChange={handleChange}
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <div className="grid grid-cols-3 gap-3 md:col-span-2">
                      <label className="space-y-1.5">
                        <span className="text-sm text-gray-300">Stock Qty</span>
                        <input
                          name="stockQuantity"
                          type="number"
                          min="0"
                          value={draft.stockQuantity}
                          onChange={handleChange}
                          className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                        />
                      </label>
                      <label className="space-y-1.5">
                        <span className="text-sm text-gray-300">Rating (0–5)</span>
                        <input
                          name="rating"
                          type="number"
                          min="0"
                          max="5"
                          step="0.1"
                          value={draft.rating}
                          onChange={handleChange}
                          className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                        />
                      </label>
                      <label className="space-y-1.5">
                        <span className="text-sm text-gray-300">Reviews Count</span>
                        <input
                          name="reviews"
                          type="number"
                          min="0"
                          value={draft.reviews}
                          onChange={handleChange}
                          className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                        />
                      </label>
                    </div>

                    <div className="space-y-2 md:col-span-2">
                      <span className="text-sm text-gray-300">Primary Image URL / Upload</span>
                      <div className="flex flex-col sm:flex-row gap-3 items-start">
                        {draft.image && (
                          <img
                            src={draft.image}
                            alt="Preview"
                            className="w-16 h-16 rounded-lg object-cover border border-gray-700 flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 flex gap-2 w-full">
                          <input
                            name="image"
                            value={draft.image}
                            onChange={handleChange}
                            placeholder="https://..."
                            className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                          />
                          <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-gray-700 hover:bg-gray-600 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap">
                            <UploadCloud className="h-4 w-4" />
                            {uploadingImage ? 'Uploading...' : 'Upload'}
                            <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                          </label>
                        </div>
                      </div>
                    </div>

                    <label className="space-y-1.5 md:col-span-2">
                      <span className="text-sm text-gray-300">Additional Gallery Image URLs (one per line)</span>
                      <textarea
                        name="imagesText"
                        value={draft.imagesText}
                        onChange={handleChange}
                        rows={2}
                        placeholder="https://..."
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-sm text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <label className="space-y-1.5 md:col-span-2">
                      <span className="text-sm text-gray-300">Description</span>
                      <textarea
                        name="description"
                        value={draft.description}
                        onChange={handleChange}
                        rows={2}
                        placeholder="Short overview shown on product detail page"
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-sm text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    <label className="space-y-1.5 md:col-span-2">
                      <span className="text-sm text-gray-300">Key Features (comma separated)</span>
                      <input
                        name="features"
                        value={draft.features}
                        onChange={handleChange}
                        placeholder="Touch ID, Backlit Keyboard, Fast Charging"
                        className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none"
                      />
                    </label>

                    {/* Structured Specs Editor */}
                    <div className="space-y-2 md:col-span-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-300">Specifications</span>
                        <button
                          type="button"
                          onClick={handleToggleSpecsMode}
                          className="text-xs text-blue-400 hover:text-blue-300"
                        >
                          {rawSpecsMode ? 'Switch to Key-Value Editor' : 'Switch to Raw JSON'}
                        </button>
                      </div>

                      {rawSpecsMode ? (
                        <textarea
                          value={rawSpecsText}
                          onChange={(e) => setRawSpecsText(e.target.value)}
                          rows={7}
                          className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white font-mono text-sm focus:border-blue-500 outline-none"
                        />
                      ) : (
                        <div className="space-y-2 bg-gray-900/60 border border-gray-700 rounded-xl p-3">
                          {specRows.map((row, idx) => (
                            <div key={idx} className="flex gap-2">
                              <input
                                value={row.key}
                                onChange={(e) =>
                                  setSpecRows((prev) =>
                                    prev.map((r, i) => (i === idx ? { ...r, key: e.target.value } : r))
                                  )
                                }
                                placeholder="e.g. processor"
                                className="w-1/3 rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
                              />
                              <input
                                value={row.value}
                                onChange={(e) =>
                                  setSpecRows((prev) =>
                                    prev.map((r, i) => (i === idx ? { ...r, value: e.target.value } : r))
                                  )
                                }
                                placeholder="e.g. Intel Core i7"
                                className="flex-1 rounded-lg bg-gray-900 border border-gray-700 px-3 py-2 text-sm text-white outline-none focus:border-blue-500"
                              />
                              <button
                                type="button"
                                onClick={() => setSpecRows((prev) => prev.filter((_, i) => i !== idx))}
                                className="px-2.5 rounded-lg bg-gray-800 hover:bg-red-500/20 text-gray-400 hover:text-red-300"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                          <button
                            type="button"
                            onClick={() => setSpecRows((prev) => [...prev, { key: '', value: '' }])}
                            className="inline-flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 pt-1"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            Add Spec Row
                          </button>
                        </div>
                      )}
                    </div>

                    <div className="md:col-span-2 flex flex-wrap gap-6 pt-2">
                      <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                        <input type="checkbox" name="inStock" checked={draft.inStock} onChange={handleChange} className="h-4 w-4 accent-blue-500" />
                        In Stock
                      </label>
                      <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                        <input type="checkbox" name="isFeatured" checked={draft.isFeatured} onChange={handleChange} className="h-4 w-4 accent-blue-500" />
                        Featured on Home
                      </label>
                      <label className="inline-flex items-center gap-2 text-sm text-gray-300 cursor-pointer">
                        <input type="checkbox" name="isListed" checked={draft.isListed} onChange={handleChange} className="h-4 w-4 accent-blue-500" />
                        Visible in Storefront
                      </label>
                    </div>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button
                      type="button"
                      onClick={handleSave}
                      disabled={saving || !draft.name.trim() || !draft.brand.trim()}
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-6 py-3 font-semibold"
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
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-10 text-center text-gray-400">
                No orders yet.
              </div>
            ) : (
              orders.map((order) => (
                <div key={order.orderId} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="text-lg font-bold text-white">{order.orderId}</div>
                      <div className="text-sm text-gray-300">
                        {order.customerInfo?.firstName} {order.customerInfo?.lastName} • {order.customerInfo?.phone} • {order.customerInfo?.email}
                      </div>
                      <div className="text-xs text-gray-400 mt-1">
                        {order.customerInfo?.address}, {order.customerInfo?.city}, {order.customerInfo?.state} - {order.customerInfo?.pincode}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={order.status}
                        onChange={(e) => handleUpdateOrder(order.orderId, { status: e.target.value })}
                        className="rounded-lg bg-gray-900 border border-gray-700 px-3 py-1.5 text-xs text-white"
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
                        className="rounded-lg bg-gray-900 border border-gray-700 px-3 py-1.5 text-xs text-white"
                      >
                        <option value="pending">Payment Pending</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                      </select>
                      <span className="text-base font-bold text-blue-300 ml-2">
                        ₹{Number(order.total || 0).toLocaleString()}
                      </span>
                    </div>
                  </div>
                  <div className="border-t border-gray-700 pt-3 space-y-1">
                    {order.items?.map((item, idx) => (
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

        {/* INQUIRIES & NEWSLETTER TAB */}
        {activeTab === 'inquiries' && (
          <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Contact Inquiries ({messages.length})</h2>
              {messages.length === 0 ? (
                <div className="bg-gray-800 border border-gray-700 rounded-2xl p-8 text-center text-gray-400">
                  No contact messages yet.
                </div>
              ) : (
                messages.map((msg) => (
                  <div key={msg._id} className="bg-gray-800 border border-gray-700 rounded-2xl p-5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="font-semibold text-white">{msg.name}</div>
                        <div className="text-xs text-gray-400">{msg.email} {msg.phone ? `• ${msg.phone}` : ''}</div>
                      </div>
                      <select
                        value={msg.status}
                        onChange={(e) => handleUpdateMessageStatus(msg._id, e.target.value)}
                        className="rounded-lg bg-gray-900 border border-gray-700 px-2.5 py-1 text-xs text-white"
                      >
                        <option value="new">New</option>
                        <option value="read">Read</option>
                        <option value="resolved">Resolved</option>
                      </select>
                    </div>
                    <p className="text-sm text-gray-300 pt-1">{msg.message}</p>
                    <div className="text-[11px] text-gray-500">{new Date(msg.createdAt).toLocaleString()}</div>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-semibold flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-400" />
                Newsletter ({subscribers.length})
              </h2>
              <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 max-h-[520px] overflow-y-auto space-y-2">
                {subscribers.length === 0 ? (
                  <div className="text-sm text-gray-400 text-center py-4">No subscribers yet.</div>
                ) : (
                  subscribers.map((sub) => (
                    <div key={sub._id} className="text-sm text-gray-300 border-b border-gray-700 pb-2 last:border-b-0">
                      <div>{sub.email}</div>
                      <div className="text-[11px] text-gray-500">{new Date(sub.createdAt).toLocaleDateString()}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ADMIN ACCOUNT TAB */}
        {activeTab === 'account' && (
          <div className="grid gap-8 md:grid-cols-2">
            <form onSubmit={handleSaveAdminProfile} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Admin Profile</h2>
              <p className="text-xs text-gray-400">Single admin email: {user?.email}</p>
              <label className="block space-y-1.5">
                <span className="text-sm text-gray-300">Display Name</span>
                <input
                  value={accountProfile.name}
                  onChange={(e) => setAccountProfile({ ...accountProfile, name: e.target.value })}
                  required
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm text-gray-300">Phone</span>
                <input
                  value={accountProfile.phone}
                  onChange={(e) => setAccountProfile({ ...accountProfile, phone: e.target.value })}
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </label>
              <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 font-semibold">
                <Save className="h-4 w-4" />
                Save Profile
              </button>
            </form>

            <form onSubmit={handleChangeAdminPassword} className="bg-gray-800 border border-gray-700 rounded-2xl p-6 space-y-4">
              <h2 className="text-xl font-semibold">Change Admin Password</h2>
              <label className="block space-y-1.5">
                <span className="text-sm text-gray-300">Current Password</span>
                <input
                  type="password"
                  value={passwords.currentPassword}
                  onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                  required
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm text-gray-300">New Password (min 8 chars)</span>
                <input
                  type="password"
                  value={passwords.newPassword}
                  onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                  required
                  minLength={8}
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </label>
              <label className="block space-y-1.5">
                <span className="text-sm text-gray-300">Confirm New Password</span>
                <input
                  type="password"
                  value={passwords.confirmPassword}
                  onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                  required
                  minLength={8}
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white outline-none focus:border-blue-500"
                />
              </label>
              <button type="submit" className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-5 py-2.5 font-semibold">
                <Lock className="h-4 w-4" />
                Update Password
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
