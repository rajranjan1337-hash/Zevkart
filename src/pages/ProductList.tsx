import React, { useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';

export const ProductList: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products, categories, brands } = useStore();

  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('relevance');

  // Find active category
  const activeCategoryObj = categories.find(c => c.slug === slug);
  const categoryName = activeCategoryObj ? activeCategoryObj.name : slug ? decodeURIComponent(slug) : 'All';

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      // Category filter
      if (slug && slug !== 'all' && p.category.toLowerCase() !== categoryName.toLowerCase()) {
        // also check if subcategory matches
        if (!p.category.toLowerCase().includes(categoryName.toLowerCase())) return false;
      }
      // Search query filter
      if (query) {
        const q = query.toLowerCase();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesBrand = p.brand.toLowerCase().includes(q);
        const matchesCat = p.category.toLowerCase().includes(q);
        const matchesTag = p.tags.some(t => t.toLowerCase().includes(q));
        if (!matchesName && !matchesBrand && !matchesCat && !matchesTag) return false;
      }
      // Brand filter
      if (selectedBrand !== 'All' && p.brand !== selectedBrand) return false;
      // Price filter
      if (p.price > maxPrice) return false;
      // Rating filter
      if (p.rating < minRating) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return 0; // relevance
    });
  }, [products, slug, categoryName, query, selectedBrand, maxPrice, minRating, sortBy]);

  const uniqueBrands = Array.from(new Set(products.map(p => p.brand)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Header breadcrumb & title */}
      <div className="mb-8">
        <p className="text-xs text-slate-400 mb-1">Home / {query ? `Search: "${query}"` : categoryName}</p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white capitalize">
          {query ? `Results for "${query}"` : categoryName}
        </h1>
        <p className="text-xs text-slate-500 mt-1">Showing {filteredProducts.length} products available</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Filters Sidebar */}
        <div className="space-y-6 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 h-fit shadow-xs">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-sky-600" />
              <span>Filters</span>
            </h3>
            <button
              onClick={() => {
                setSelectedBrand('All');
                setMaxPrice(100000);
                setMinRating(0);
              }}
              className="text-xs text-sky-600 font-semibold hover:underline"
            >
              Reset All
            </button>
          </div>

          {/* Brand Filter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Brand</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
              <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                <input
                  type="radio"
                  name="brand"
                  checked={selectedBrand === 'All'}
                  onChange={() => setSelectedBrand('All')}
                  className="text-sky-600 focus:ring-sky-500"
                />
                <span>All Brands</span>
              </label>
              {uniqueBrands.map(b => (
                <label key={b} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === b}
                    onChange={() => setSelectedBrand(b)}
                    className="text-sky-600 focus:ring-sky-500"
                  />
                  <span>{b}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-3">
            <div className="flex justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
              <span>Max Price</span>
              <span className="text-sky-600">₹{maxPrice.toLocaleString('en-IN')}</span>
            </div>
            <input
              type="range"
              min="500"
              max="100000"
              step="1000"
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          {/* Minimum Rating */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">Minimum Rating</h4>
            <div className="space-y-2">
              {[4, 3, 2, 0].map(r => (
                <label key={r} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    checked={minRating === r}
                    onChange={() => setMinRating(r)}
                    className="text-sky-600 focus:ring-sky-500"
                  />
                  <span>{r === 0 ? 'All Ratings' : `${r} Stars & Above`}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Product Grid Area */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Sorting Bar */}
          <div className="bg-white dark:bg-slate-900 px-6 py-4 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center justify-between shadow-xs">
            <span className="text-xs font-medium text-slate-500">
              Showing <strong className="text-slate-900 dark:text-white">{filteredProducts.length}</strong> products
            </span>

            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                className="text-xs font-semibold bg-slate-100 dark:bg-slate-800 border-0 rounded-xl px-3 py-2 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                <option value="relevance">Sort by: Relevance</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="newest">Newest Arrivals</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 p-12 rounded-2xl border border-slate-200 dark:border-slate-800 text-center space-y-4">
              <p className="text-lg font-bold text-slate-700 dark:text-slate-300">No products found matching your criteria.</p>
              <button
                onClick={() => {
                  setSelectedBrand('All');
                  setMaxPrice(100000);
                  setMinRating(0);
                }}
                className="px-6 py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-md hover:bg-sky-700 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
