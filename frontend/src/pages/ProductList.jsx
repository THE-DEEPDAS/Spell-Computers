import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Filter, Grid, List, Star } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { productAPI } from '../services/api';

const DEPARTMENT_LINKS = [
  { label: 'All Products', to: '/products', value: '' },
  { label: 'Laptops', to: '/laptops', value: 'laptops' },
  { label: 'Desktops', to: '/desktops', value: 'desktops' },
  { label: 'Printers', to: '/printers', value: 'printers' },
  { label: 'Accessories', to: '/accessories', value: 'accessories' },
  { label: 'Gaming', to: '/gaming', value: 'gaming' },
  { label: 'Networking', to: '/networking', value: 'networking' },
];

const ProductList = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  const searchCategory = searchParams.get('category') || '';
  const effectiveCategory = category || searchCategory;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [minRating, setMinRating] = useState(0);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [maxPriceLimit, setMaxPriceLimit] = useState(300000);
  const [priceMax, setPriceMax] = useState(300000);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const params = { limit: 200 };
        if (searchQuery) params.search = searchQuery;
        if (effectiveCategory && effectiveCategory !== 'all') params.category = effectiveCategory;

        const response = searchQuery
          ? await productAPI.getAll(params)
          : effectiveCategory
          ? await productAPI.getByCategory(effectiveCategory, params)
          : await productAPI.getAll(params);

        const fetchedProducts = Array.isArray(response?.data) ? response.data : [];
        setProducts(fetchedProducts);

        const highest = fetchedProducts.reduce((max, p) => Math.max(max, Number(p.price) || 0), 0);
        const computedMax = Math.max(100000, Math.ceil(highest / 10000) * 10000);
        setMaxPriceLimit(computedMax);
        setPriceMax(computedMax);
        setSelectedBrand('');
        setMinRating(0);
        setOnlyInStock(false);
      } catch (error) {
        console.error('Failed to load products from API:', error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [effectiveCategory, searchQuery]);

  const brands = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort();
  }, [products]);

  const filteredAndSortedProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      if (selectedBrand && product.brand !== selectedBrand) return false;
      if (product.price > priceMax) return false;
      if (minRating > 0 && Number(product.rating || 0) < minRating) return false;
      if (onlyInStock && !product.inStock) return false;
      return true;
    });

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        case 'name':
          return a.name.localeCompare(b.name);
        case 'featured':
        default:
          return Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured));
      }
    });

    return filtered;
  }, [products, selectedBrand, priceMax, minRating, onlyInStock, sortBy]);

  const clearAllFilters = () => {
    setSelectedBrand('');
    setPriceMax(maxPriceLimit);
    setMinRating(0);
    setOnlyInStock(false);
  };

  const title = searchQuery
    ? `Results for "${searchQuery}"`
    : effectiveCategory
    ? effectiveCategory.charAt(0).toUpperCase() + effectiveCategory.slice(1)
    : 'All Electronics';

  const FilterSidebarContent = () => (
    <div className="space-y-5 text-sm">
      {/* Department */}
      <div>
        <h3 className="font-bold text-[#0f1111] mb-2">Department</h3>
        <ul className="space-y-1.5">
          {DEPARTMENT_LINKS.map((dept) => {
            const active = (effectiveCategory || '') === dept.value && !searchQuery;
            return (
              <li key={dept.to}>
                <Link
                  to={dept.to}
                  onClick={() => setMobileFiltersOpen(false)}
                  className={`block text-xs hover:text-[#c7511f] ${
                    active ? 'font-bold text-[#0f1111]' : 'text-[#333]'
                  }`}
                >
                  {dept.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Customer Review */}
      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-bold text-[#0f1111] mb-2">Customer Review</h3>
        <div className="space-y-1.5">
          {[4, 3].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() => setMinRating(minRating === stars ? 0 : stars)}
              className={`flex items-center gap-1.5 text-xs ${
                minRating === stars ? 'font-bold text-[#c7511f]' : 'text-[#333] hover:text-[#c7511f]'
              }`}
            >
              <span className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < stars ? 'text-[#ffa41c] fill-[#ffa41c]' : 'text-gray-300'
                    }`}
                  />
                ))}
              </span>
              <span>&amp; Up</span>
            </button>
          ))}
        </div>
      </div>

      {/* Brands */}
      {brands.length > 0 && (
        <div className="border-t border-gray-200 pt-4">
          <h3 className="font-bold text-[#0f1111] mb-2">Brand</h3>
          <div className="space-y-1.5 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2 text-xs text-[#333] cursor-pointer hover:text-[#c7511f]">
                <input
                  type="checkbox"
                  checked={selectedBrand === brand}
                  onChange={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                  className="rounded accent-[#007185]"
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price */}
      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-bold text-[#0f1111] mb-2">Max Price</h3>
        <input
          type="range"
          min="0"
          max={maxPriceLimit}
          step="1000"
          value={priceMax}
          onChange={(e) => setPriceMax(parseInt(e.target.value, 10))}
          className="w-full accent-[#007185]"
        />
        <div className="flex justify-between text-xs text-[#565959] mt-1">
          <span>₹0</span>
          <span className="font-semibold text-[#0f1111]">₹{priceMax.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-gray-200 pt-4">
        <h3 className="font-bold text-[#0f1111] mb-2">Availability</h3>
        <label className="flex items-center gap-2 text-xs text-[#333] cursor-pointer">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="accent-[#007185]"
          />
          <span>In Stock only</span>
        </label>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full text-xs font-medium py-2 rounded-md border border-[#d5d9d9] bg-white hover:bg-[#f7f8f8] text-[#0f1111]"
      >
        Clear all filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#eaeded] pb-10">
      {/* Top Results Bar */}
      <div className="bg-white border-b border-[#d5d9d9]">
        <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-[#0f1111]">
            <span className="font-semibold">{filteredAndSortedProducts.length}</span>{' '}
            {filteredAndSortedProducts.length === 1 ? 'result' : 'results'} for{' '}
            <span className="font-bold text-[#c7511f]">{title}</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-md border border-[#d5d9d9] bg-[#f0f2f2] text-[#0f1111]"
            >
              <Filter className="h-3.5 w-3.5" />
              Filters
            </button>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-medium px-3 py-1.5 rounded-md border border-[#d5d9d9] bg-[#f0f2f2] hover:bg-[#e3e6e6] text-[#0f1111] outline-none cursor-pointer"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Avg. Customer Review</option>
              <option value="name">Name: A to Z</option>
            </select>

            <div className="hidden sm:flex items-center border border-[#d5d9d9] rounded-md overflow-hidden bg-white">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode('grid')}
                className={`p-1.5 ${viewMode === 'grid' ? 'bg-[#e7f4f5] text-[#007185]' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode('list')}
                className={`p-1.5 ${viewMode === 'list' ? 'bg-[#e7f4f5] text-[#007185]' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 pt-4">
        {/* Mobile collapsible filters */}
        {mobileFiltersOpen && (
          <div className="lg:hidden bg-white border border-[#e3e6e6] rounded-md p-4 mb-4">
            <FilterSidebarContent />
          </div>
        )}

        <div className="flex gap-5 items-start">
          {/* Persistent Desktop Filter Sidebar */}
          <aside className="hidden lg:block w-56 xl:w-60 flex-shrink-0 bg-white border border-[#e3e6e6] rounded-md p-4 sticky top-[120px]">
            <FilterSidebarContent />
          </aside>

          {/* Results Grid / List */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="h-72 bg-white border border-[#e3e6e6] rounded-md animate-pulse" />
                ))}
              </div>
            ) : filteredAndSortedProducts.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4'
                    : 'space-y-3'
                }
              >
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} layout={viewMode} />
                ))}
              </div>
            ) : (
              <div className="bg-white border border-[#e3e6e6] rounded-md p-12 text-center">
                <h2 className="text-lg font-bold text-[#0f1111] mb-1">No matching products found</h2>
                <p className="text-sm text-[#565959] mb-4">
                  Try removing some filters or searching for a different keyword.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="btn-cart px-6 py-2 text-sm"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
