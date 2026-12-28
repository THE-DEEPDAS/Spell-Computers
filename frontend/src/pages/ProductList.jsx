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
    ? `Search: “${searchQuery}”`
    : effectiveCategory
    ? effectiveCategory.charAt(0).toUpperCase() + effectiveCategory.slice(1)
    : 'All Electronics';

  const FilterSidebarContent = () => (
    <div className="space-y-6 text-sm">
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#b85d3b] font-semibold mb-3">
          Department
        </h3>
        <ul className="space-y-2">
          {DEPARTMENT_LINKS.map((dept) => {
            const active = (effectiveCategory || '') === dept.value && !searchQuery;
            return (
              <li key={dept.to}>
                <Link
                  to={dept.to}
                  onClick={() => setMobileFiltersOpen(false)}
                  className={`block text-sm transition-colors ${
                    active ? 'font-semibold text-[#1b3b4b]' : 'text-[#635f57] hover:text-[#181816]'
                  }`}
                >
                  {dept.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {brands.length > 0 && (
        <div className="border-t border-[#e8e3d9] pt-5">
          <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#b85d3b] font-semibold mb-3">
            Brand
          </h3>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map((brand) => (
              <label key={brand} className="flex items-center gap-2.5 text-sm text-[#3b3934] cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedBrand === brand}
                  onChange={() => setSelectedBrand(selectedBrand === brand ? '' : brand)}
                  className="accent-[#1b3b4b]"
                />
                <span>{brand}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="border-t border-[#e8e3d9] pt-5">
        <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#b85d3b] font-semibold mb-3">
          Rating
        </h3>
        <div className="space-y-2">
          {[4, 3].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() => setMinRating(minRating === stars ? 0 : stars)}
              className={`flex items-center gap-1.5 text-xs ${
                minRating === stars ? 'font-semibold text-[#1b3b4b]' : 'text-[#635f57] hover:text-[#181816]'
              }`}
            >
              <span className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 ${
                      i < stars ? 'text-[#b85d3b] fill-[#b85d3b]' : 'text-[#d6cfc2]'
                    }`}
                  />
                ))}
              </span>
              <span>&amp; above</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-[#e8e3d9] pt-5">
        <h3 className="text-[11px] uppercase tracking-[0.18em] text-[#b85d3b] font-semibold mb-3">
          Max Price
        </h3>
        <input
          type="range"
          min="0"
          max={maxPriceLimit}
          step="1000"
          value={priceMax}
          onChange={(e) => setPriceMax(parseInt(e.target.value, 10))}
          className="w-full accent-[#1b3b4b]"
        />
        <div className="flex justify-between text-xs text-[#635f57] mt-1.5 tabular-nums">
          <span>₹0</span>
          <span className="font-semibold text-[#181816]">₹{priceMax.toLocaleString('en-IN')}</span>
        </div>
      </div>

      <div className="border-t border-[#e8e3d9] pt-5">
        <label className="flex items-center gap-2.5 text-sm text-[#3b3934] cursor-pointer">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => setOnlyInStock(e.target.checked)}
            className="accent-[#1b3b4b]"
          />
          <span>In stock only</span>
        </label>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full text-xs font-medium py-2 rounded-sm border border-[#d6cfc2] text-[#1b3b4b] hover:border-[#1b3b4b] transition-colors"
      >
        Reset filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#faf8f4] pb-16">
      {/* Editorial Page Header */}
      <div className="border-b border-[#e8e3d9] bg-white/50">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#b85d3b] font-semibold mb-1.5">
              Catalog
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-medium text-[#181816]">{title}</h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#635f57]">
              {filteredAndSortedProducts.length}{' '}
              {filteredAndSortedProducts.length === 1 ? 'item' : 'items'}
            </span>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs font-medium px-3 py-2 rounded-sm border border-[#d6cfc2] bg-white text-[#181816]"
            >
              <Filter className="h-3.5 w-3.5" /> Filters
            </button>

            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs font-medium px-3 py-2 rounded-sm border border-[#d6cfc2] bg-white text-[#181816] outline-none cursor-pointer focus:border-[#1b3b4b]"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="name">Name: A to Z</option>
            </select>

            <div className="hidden sm:flex items-center border border-[#d6cfc2] rounded-sm overflow-hidden bg-white">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-[#1b3b4b] text-white' : 'text-[#635f57] hover:text-[#181816]'}`}
              >
                <Grid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-[#1b3b4b] text-white' : 'text-[#635f57] hover:text-[#181816]'}`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {mobileFiltersOpen && (
          <div className="lg:hidden paper-card p-5 mb-6">
            <FilterSidebarContent />
          </div>
        )}

        <div className="flex gap-10 items-start">
          <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-24">
            <FilterSidebarContent />
          </aside>

          <div className="flex-1 min-w-0">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-80 bg-[#f2ede4] rounded-sm animate-pulse" />
                ))}
              </div>
            ) : filteredAndSortedProducts.length > 0 ? (
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'space-y-4'
                }
              >
                {filteredAndSortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} layout={viewMode} />
                ))}
              </div>
            ) : (
              <div className="paper-card p-12 text-center">
                <h2 className="font-display text-xl font-medium text-[#181816] mb-2">
                  No matching items found
                </h2>
                <p className="text-sm text-[#635f57] mb-5">
                  Try widening your price range or clearing your selected filters.
                </p>
                <button type="button" onClick={clearAllFilters} className="btn-primary px-6 py-2.5 text-xs uppercase tracking-wider">
                  Clear Filters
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
