import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/SkeletonLoader';
import { SlidersHorizontal, Search, RefreshCw, X } from 'lucide-react';

export const Shop = () => {
  const { 
    products, 
    loadingProducts, 
    fetchProducts 
  } = useApp();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSort, setSelectedSort] = useState('rating_desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const categories = ['All', 'Audio', 'Home Decor', 'Wearables', 'Accessories', 'Power & Chargers'];

  const sorts = [
    { label: 'Featured & Rated', value: 'rating_desc' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' }
  ];

  // Trigger search and filters
  useEffect(() => {
    fetchProducts({
      category: selectedCategory,
      search: searchQuery,
      sort: selectedSort
    });
  }, [selectedCategory, selectedSort]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts({
      category: selectedCategory,
      search: searchQuery,
      sort: selectedSort
    });
  };

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setSelectedSort('rating_desc');
    setSearchQuery('');
    fetchProducts({
      category: 'All',
      search: '',
      sort: 'rating_desc'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in">
      
      {/* Title Header */}
      <div className="border-b border-slate-200/50 dark:border-zinc-800/50 pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Shop Catalog
          </h1>
          <p className="text-slate-450 dark:text-zinc-500 text-sm mt-1">
            Browse through our premium design-led workspace tools.
          </p>
        </div>
        
        {/* Toggle Filters Mobile */}
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="lg:hidden w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-250 flex items-center justify-center gap-2 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-zinc-850 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters & Sorting
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Sidebar Filters (Desktop & Drawer Mobile) */}
        <aside 
          className={`lg:w-64 w-full flex-shrink-0 space-y-6 lg:block ${
            showMobileFilters ? 'block' : 'hidden'
          }`}
        >
          {/* Search form */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/50 dark:border-zinc-800/40 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Search</h3>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Type keywords..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-10 py-2.5 text-xs bg-slate-100 dark:bg-zinc-950 rounded-xl outline-none text-slate-850 dark:text-zinc-200 border border-transparent focus:border-indigo-500/50"
              />
              <button
                type="submit"
                className="absolute right-2.5 top-2.5 text-slate-400 hover:text-indigo-600 transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Category Filter */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/50 dark:border-zinc-800/40 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Categories</h3>
            <div className="flex flex-col gap-1.5">
              {categories.map((cat, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedCategory(cat);
                    if (showMobileFilters) setShowMobileFilters(false);
                  }}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    selectedCategory === cat
                      ? 'bg-indigo-550 text-white shadow-md shadow-indigo-500/20'
                      : 'text-slate-600 dark:text-zinc-450 hover:bg-slate-50 dark:hover:bg-zinc-850 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sorting */}
          <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/50 dark:border-zinc-800/40 shadow-sm space-y-3">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Sort By</h3>
            <div className="flex flex-col gap-1.5">
              {sorts.map((srt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedSort(srt.value);
                    if (showMobileFilters) setShowMobileFilters(false);
                  }}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                    selectedSort === srt.value
                      ? 'bg-indigo-555 text-white shadow-md'
                      : 'text-slate-655 dark:text-zinc-450 hover:bg-slate-50 dark:hover:bg-zinc-850 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  {srt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters */}
          <button
            onClick={handleClearFilters}
            className="w-full py-2.5 rounded-xl border border-slate-205 dark:border-zinc-800/80 hover:bg-slate-50 dark:hover:bg-zinc-850 text-xs font-bold text-slate-600 dark:text-zinc-350 flex items-center justify-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Reset All Filters
          </button>
        </aside>

        {/* Catalog Items Grid */}
        <div className="flex-1 w-full">
          {/* Active filter tags */}
          {(selectedCategory !== 'All' || searchQuery !== '') && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              <span className="text-xs font-bold text-slate-400 dark:text-zinc-500 mr-1 uppercase">Active Filters:</span>
              
              {selectedCategory !== 'All' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-650 dark:text-indigo-400 text-xs font-semibold">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory('All')}>
                    <X className="w-3 h-3 hover:text-rose-500" />
                  </button>
                </span>
              )}

              {searchQuery !== '' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/20 text-indigo-650 dark:text-indigo-400 text-xs font-semibold">
                  "{searchQuery}"
                  <button onClick={() => {
                    setSearchQuery('');
                    fetchProducts({ category: selectedCategory, search: '', sort: selectedSort });
                  }}>
                    <X className="w-3 h-3 hover:text-rose-500" />
                  </button>
                </span>
              )}
            </div>
          )}

          {/* Render Products */}
          {loadingProducts ? (
            <ProductGridSkeleton count={6} />
          ) : products.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/50 dark:border-zinc-800/40 p-12 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-400 dark:text-zinc-500 flex items-center justify-center mb-4">
                <SlidersHorizontal className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-805 dark:text-white mb-1">No products found</h3>
              <p className="text-slate-450 dark:text-zinc-450 text-sm max-w-sm mb-6">
                Try widening your search queries or filtering through a different category.
              </p>
              <button
                onClick={handleClearFilters}
                className="px-5 py-2.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-xs font-bold transition-all duration-300 hover:scale-105"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
