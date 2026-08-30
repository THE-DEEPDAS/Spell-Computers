import React, { useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Save, Trash2, UploadCloud, X } from 'lucide-react';
import { productAPI } from '../services/api';

const emptyForm = {
  id: '',
  name: '',
  brand: '',
  category: 'laptops',
  price: '',
  originalPrice: '',
  image: '',
  specs: '{\n  "processor": "",\n  "ram": "",\n  "storage": ""\n}',
  features: '',
  inStock: true,
  isFeatured: false,
  isApproved: true,
  isListed: true,
};

const parseSpecs = (value) => {
  if (!value || !value.trim()) return {};

  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch (error) {
    return {}; 
  }
};

const sanitizeDraft = (product = {}) => ({
  id: product.id || '',
  name: product.name || '',
  brand: product.brand || '',
  category: product.category || 'laptops',
  price: product.price ?? '',
  originalPrice: product.originalPrice ?? product.price ?? '',
  image: product.image || '',
  specs: JSON.stringify(product.specs || {}, null, 2),
  features: Array.isArray(product.features) ? product.features.join(', ') : (product.features || ''),
  inStock: product.inStock !== undefined ? product.inStock : true,
  isFeatured: Boolean(product.isFeatured),
  isApproved: product.isApproved !== undefined ? product.isApproved : true,
  isListed: product.isListed !== undefined ? product.isListed : true,
});

const uploadToCloudinary = async (file) => {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (!cloudName || !uploadPreset) {
    throw new Error('Cloudinary is not configured. Add VITE_CLOUDINARY_CLOUD_NAME and VITE_CLOUDINARY_UPLOAD_PRESET in your frontend .env file.');
  }

  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', uploadPreset);
  formData.append('cloud_name', cloudName);

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  if (!response.ok || !data.secure_url) {
    throw new Error(data?.error?.message || 'Image upload failed');
  }

  return data.secure_url;
};

const AdminPanel = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState('');
  const [draft, setDraft] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const selectedProduct = useMemo(
    () => products.find(product => product.id === selectedId) || null,
    [products, selectedId]
  );

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll({ includeUnlisted: true, limit: 200 });
      const productList = Array.isArray(response?.data) ? response.data : [];
      setProducts(productList);
      if (!selectedId && productList.length > 0) {
        setSelectedId(productList[0].id);
        setDraft(sanitizeDraft(productList[0]));
      }
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSelect = (product) => {
    setSelectedId(product.id);
    setDraft(sanitizeDraft(product));
  };

  const handleCreateNew = () => {
    setSelectedId('');
    setDraft({ ...emptyForm, id: '' });
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      const uploadedUrl = await uploadToCloudinary(file);
      setDraft(prev => ({ ...prev, image: uploadedUrl }));
    } catch (error) {
      console.error('Image upload error:', error);
      window.alert(error.message || 'Unable to upload image.');
    } finally {
      setUploadingImage(false);
      event.target.value = '';
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setDraft(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const buildPayload = () => {
    const priceValue = Number(draft.price || 0);
    const originalPriceValue = Number(draft.originalPrice || draft.price || 0);

    return {
      id: draft.id || undefined,
      name: draft.name,
      brand: draft.brand,
      category: draft.category,
      price: priceValue,
      originalPrice: originalPriceValue,
      image: draft.image || 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      images: draft.image ? [draft.image] : ['https://images.pexels.com/photos/18105/pexels-photo.jpg'],
      specs: parseSpecs(draft.specs),
      features: draft.features
        .split(',')
        .map(item => item.trim())
        .filter(Boolean),
      inStock: Boolean(draft.inStock),
      isFeatured: Boolean(draft.isFeatured),
      isApproved: Boolean(draft.isApproved),
      isListed: Boolean(draft.isListed),
      rating: selectedProduct?.rating || 4.5,
      reviews: selectedProduct?.reviews || 0,
    };
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const payload = buildPayload();

      if (selectedId) {
        const response = await productAPI.update(selectedId, payload);
        const updatedProduct = response?.data || payload;
        setProducts(prev => prev.map(product => product.id === selectedId ? updatedProduct : product));
        setDraft(sanitizeDraft(updatedProduct));
        setSelectedId(updatedProduct.id || selectedId);
      } else {
        const response = await productAPI.create(payload);
        const createdProduct = response?.data || payload;
        setProducts(prev => [createdProduct, ...prev]);
        setSelectedId(createdProduct.id || '');
        setDraft(sanitizeDraft(createdProduct));
      }
    } catch (error) {
      console.error('Failed to save product:', error);
      window.alert('Unable to save product. Please check the values and try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleListing = async (productId, currentValue) => {
    try {
      const updated = await productAPI.toggleListing(productId, !currentValue);
      const nextProduct = updated?.data || { ...selectedProduct, isListed: !currentValue };
      setProducts(prev => prev.map(product => product.id === productId ? nextProduct : product));
      if (selectedId === productId) {
        setDraft(prev => ({ ...prev, isListed: nextProduct.isListed }));
      }
    } catch (error) {
      console.error('Failed to update listing state:', error);
    }
  };

  const handleDelete = async (productId) => {
    if (!window.confirm('Delete this product from inventory?')) return;

    try {
      await productAPI.remove(productId);
      const remaining = products.filter(product => product.id !== productId);
      setProducts(remaining);
      if (selectedId === productId) {
        setSelectedId(remaining[0]?.id || '');
        setDraft(remaining[0] ? sanitizeDraft(remaining[0]) : { ...emptyForm });
      }
    } catch (error) {
      console.error('Failed to delete product:', error);
    }
  };

  const dashboardStats = useMemo(() => {
    const totalProducts = products.length;
    const listedProducts = products.filter(product => product.isListed !== false).length;
    const delistedProducts = totalProducts - listedProducts;
    const featuredProducts = products.filter(product => product.isFeatured).length;

    return { totalProducts, listedProducts, delistedProducts, featuredProducts };
  }, [products]);

  return (
    <div className="min-h-screen bg-gray-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-blue-300">Admin dashboard</p>
            <h1 className="text-4xl font-bold mt-2">Product Management</h1>
          </div>
          <button
            type="button"
            onClick={handleCreateNew}
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 rounded-lg px-4 py-3 font-medium"
          >
            <Plus className="h-4 w-4" />
            New Product
          </button>
        </div>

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
          <div className="grid gap-8 xl:grid-cols-[420px_minmax(0,1fr)]">
            <aside className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
              <div className="px-5 py-4 border-b border-gray-700">
                <h2 className="text-xl font-semibold">Inventory</h2>
              </div>

              <div className="max-h-[760px] overflow-y-auto">
                {products.map(product => (
                  <div
                    key={product.id}
                    className={`border-b border-gray-700 p-4 transition ${selectedId === product.id ? 'bg-gray-700/80' : 'bg-gray-800 hover:bg-gray-700/50'}`}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={product.image || 'https://images.pexels.com/photos/18105/pexels-photo.jpg'}
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => handleSelect(product)}
                            className="text-left font-semibold text-white truncate hover:text-blue-300"
                          >
                            {product.name}
                          </button>
                          <span className={`inline-flex rounded-full px-2 py-1 text-[10px] font-semibold ${product.isListed === false ? 'bg-red-500/20 text-red-300' : 'bg-green-500/20 text-green-300'}`}>
                            {product.isListed === false ? 'Delisted' : 'Listed'}
                          </span>
                        </div>

                        <p className="text-sm text-gray-400 mt-1">{product.brand} • {product.category}</p>
                        <p className="text-lg font-bold text-blue-300 mt-2">₹{Number(product.price || 0).toLocaleString()}</p>

                        <div className="flex items-center gap-2 mt-3">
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
                            onClick={() => handleSelect(product)}
                            className="inline-flex items-center gap-1 rounded-md bg-gray-700 px-2 py-1 text-xs text-gray-200 hover:bg-gray-600"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product.id)}
                            className="inline-flex items-center gap-1 rounded-md bg-red-500/20 px-2 py-1 text-xs text-red-200 hover:bg-red-500/30"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </aside>

            <section className="bg-gray-800 rounded-2xl border border-gray-700 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold">{selectedId ? 'Edit Product' : 'Add Product'}</h2>
                {selectedId && (
                  <button
                    type="button"
                    onClick={() => handleCreateNew()}
                    className="inline-flex items-center gap-2 text-gray-300 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                    Clear
                  </button>
                )}
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm text-gray-300">Product Name</span>
                  <input name="name" value={draft.name} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none" />
                </label>

                <label className="space-y-2">
                  <span className="text-sm text-gray-300">Brand</span>
                  <input name="brand" value={draft.brand} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none" />
                </label>

                <label className="space-y-2">
                  <span className="text-sm text-gray-300">Category</span>
                  <select name="category" value={draft.category} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none">
                    <option value="laptops">Laptops</option>
                    <option value="printers">Printers</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </label>

                <div className="space-y-2">
                  <span className="text-sm text-gray-300">Image URL / Upload</span>
                  <div className="flex gap-2">
                    <input name="image" value={draft.image} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none" />
                    <label className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-gray-700 hover:bg-gray-600 px-4 py-2.5 text-sm font-medium text-white">
                      <UploadCloud className="h-4 w-4" />
                      {uploadingImage ? 'Uploading...' : 'Upload'}
                      <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    </label>
                  </div>
                </div>

                <label className="space-y-2">
                  <span className="text-sm text-gray-300">Price</span>
                  <input name="price" type="number" value={draft.price} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none" />
                </label>

                <label className="space-y-2">
                  <span className="text-sm text-gray-300">Original Price</span>
                  <input name="originalPrice" type="number" value={draft.originalPrice} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none" />
                </label>

                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm text-gray-300">Features (comma separated)</span>
                  <input name="features" value={draft.features} onChange={handleChange} className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none" />
                </label>

                <label className="space-y-2 md:col-span-2">
                  <span className="text-sm text-gray-300">Specs JSON</span>
                  <textarea name="specs" value={draft.specs} onChange={handleChange} rows="8" className="w-full rounded-lg bg-gray-900 border border-gray-700 px-3 py-2.5 text-white focus:border-blue-500 outline-none font-mono text-sm" />
                </label>

                <div className="md:col-span-2 flex flex-wrap gap-4">
                  <label className="inline-flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" name="inStock" checked={draft.inStock} onChange={handleChange} className="h-4 w-4 accent-blue-500" />
                    In Stock
                  </label>

                  <label className="inline-flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" name="isFeatured" checked={draft.isFeatured} onChange={handleChange} className="h-4 w-4 accent-blue-500" />
                    Featured
                  </label>

                  <label className="inline-flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" name="isListed" checked={draft.isListed} onChange={handleChange} className="h-4 w-4 accent-blue-500" />
                    Visible in storefront
                  </label>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving || !draft.name || !draft.brand}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-5 py-3 font-semibold"
                >
                  <Save className="h-4 w-4" />
                  {saving ? 'Saving...' : selectedId ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
