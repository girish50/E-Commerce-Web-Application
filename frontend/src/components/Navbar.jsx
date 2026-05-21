import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Sun, Moon, Search, Menu, X, Shield, User, ChevronDown } from 'lucide-react';

export const Navbar = () => {
  const {
    activePage,
    setActivePage,
    isAdminMode,
    currentUser,
    isLoggedIn,
    logout,
    theme,
    setTheme,
    cartTotalItems,
    isCartOpen,
    setIsCartOpen,
    fetchProducts,
    setAdminActiveTab
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchVal, setSearchVal] = useState('');

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchVal.trim()) {
      fetchProducts({ search: searchVal });
      setActivePage('shop');
      if (mobileMenuOpen) setMobileMenuOpen(false);
    }
  };

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const navLinks = isAdminMode 
    ? [
        { label: 'Admin Dashboard', page: 'admin' },
        { label: 'Shop Catalog', page: 'shop' }
      ]
    : [
        { label: 'Home', page: 'home' },
        { label: 'Shop Catalog', page: 'shop' },
        { label: 'Track Orders', page: 'orders' }
      ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-200/50 dark:border-zinc-800/50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => setActivePage('home')}>
            <span className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white font-sans flex items-center gap-1.5">
              AURA
              <span className="h-2 w-2 rounded-full bg-indigo-600 dark:bg-indigo-500 animate-pulse"></span>
            </span>
          </div>

          {/* Search bar (Desktop) */}
          {!isAdminMode && (
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-sm mx-8 relative">
              <input
                type="text"
                placeholder="Search premium products..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 hover:bg-slate-200/70 focus:bg-white dark:bg-zinc-900 dark:hover:bg-zinc-850 dark:focus:bg-zinc-900 border border-transparent focus:border-indigo-500/50 rounded-full outline-none text-slate-800 dark:text-zinc-200 transition-all duration-300"
              />
              <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-slate-450 dark:text-zinc-400" />
            </form>
          )}

          {/* Links (Desktop) */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={link.action || (() => setActivePage(link.page))}
                className={`text-sm font-medium transition-all duration-300 ${
                  activePage === link.page 
                    ? 'text-indigo-600 dark:text-indigo-400' 
                    : 'text-slate-650 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            
            {/* User Session Action Profile or Login */}
            {isLoggedIn ? (
              <div className="relative group">
                <button
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200/80 dark:bg-zinc-900 dark:hover:bg-zinc-850 rounded-full border border-slate-200/30 dark:border-zinc-800/40 text-slate-800 dark:text-zinc-200 transition-all text-xs font-semibold cursor-pointer"
                >
                  <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white flex items-center justify-center font-bold text-[10px]">
                    {currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="hidden sm:inline max-w-[80px] truncate">{currentUser.name}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-450 dark:text-zinc-500" />
                </button>
                
                {/* Dropdown Card */}
                <div className="absolute right-0 top-full mt-2 w-48 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl rounded-2xl border border-slate-200/50 dark:border-zinc-800/50 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform scale-95 group-hover:scale-100 z-50 p-1.5 space-y-1">
                  <div className="px-3 py-1.5 border-b border-slate-100 dark:border-zinc-850/60 text-[9px] text-slate-400 dark:text-zinc-550 uppercase tracking-wider font-bold">
                    Role: {currentUser.role}
                  </div>
                  {currentUser.role === 'admin' && (
                    <button
                      onClick={() => setActivePage('admin')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
                    >
                      <Shield className="w-3.5 h-3.5 text-indigo-500" />
                      Dashboard
                    </button>
                  )}
                  {currentUser.role === 'admin' ? (
                    <button
                      onClick={() => {
                        setAdminActiveTab('orders');
                        setActivePage('admin');
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-indigo-500" />
                      Manage Orders
                    </button>
                  ) : (
                    <button
                      onClick={() => setActivePage('orders')}
                      className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800/50 rounded-lg transition-colors"
                    >
                      <ShoppingBag className="w-3.5 h-3.5 text-emerald-500" />
                      My Orders
                    </button>
                  )}
                  <button
                    onClick={() => logout()}
                    className="w-full flex items-center gap-2 px-3 py-2 text-left text-xs font-semibold text-rose-600 dark:text-rose-450 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-colors"
                  >
                    <X className="w-3.5 h-3.5 text-rose-500" />
                    Logout
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setActivePage('login')}
                className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                Sign In
              </button>
            )}

            {/* Dark Mode Switcher */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-900 transition-all duration-300"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Cart Button */}
            {!isAdminMode && (
              <button
                onClick={() => setIsCartOpen(!isCartOpen)}
                className="relative p-2 text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-900 transition-all duration-300"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartTotalItems > 0 && (
                  <span className="absolute top-0.5 right-0.5 bg-indigo-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center animate-bounce">
                    {cartTotalItems}
                  </span>
                )}
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-900 transition-all"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200/50 dark:border-zinc-800/50 bg-white dark:bg-zinc-950 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-fade-in">
          
          {/* Mobile Search */}
          {!isAdminMode && (
            <form onSubmit={handleSearchSubmit} className="relative w-full my-3">
              <input
                type="text"
                placeholder="Search products..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-100 dark:bg-zinc-900 border border-transparent rounded-lg outline-none text-slate-800 dark:text-zinc-250 focus:border-indigo-500/50"
              />
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            </form>
          )}

          {/* Links list */}
          <div className="flex flex-col space-y-2">
            {navLinks.map((link, idx) => (
              <button
                key={idx}
                onClick={() => {
                  if (link.action) {
                    link.action();
                  } else {
                    setActivePage(link.page);
                  }
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-base font-medium transition-all ${
                  activePage === link.page
                    ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400'
                    : 'text-slate-600 dark:text-zinc-450 hover:bg-slate-50 dark:hover:bg-zinc-900 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

        </div>
      )}
    </nav>
  );
};
