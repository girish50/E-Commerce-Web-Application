import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Sparkles, Truck, RefreshCw } from 'lucide-react';

export const Footer = () => {
  const { setActivePage, isAdminMode } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-400 dark:bg-zinc-950 dark:border-t dark:border-zinc-900 border-slate-800 transition-colors duration-300">
      
      {/* Brand value features banner */}
      {!isAdminMode && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 border-b border-slate-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-slate-800 text-indigo-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Free Delivery</h4>
                <p className="text-xs text-slate-500">On all orders over $150</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-slate-800 text-indigo-400">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Secure checkout</h4>
                <p className="text-xs text-slate-500">100% payment protection</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-slate-800 text-indigo-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Easy Returns</h4>
                <p className="text-xs text-slate-500">30-day money back guarantee</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-slate-800 text-indigo-400">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white">Premium Quality</h4>
                <p className="text-xs text-slate-500">Guaranteed authentic items</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main footer contents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: About */}
          <div className="space-y-4">
            <span className="text-2xl font-bold tracking-tight text-white flex items-center gap-1.5">
              AURA
              <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
            </span>
            <p className="text-xs leading-relaxed text-slate-500 max-w-sm">
              Crafting premium minimalist gadgets and smart-home accessories designed to enrich your lifestyle. Elevate your everyday workspace and home experience.
            </p>
          </div>

          {/* Col 2: Categories */}
          <div>
            <h5 className="text-sm font-bold text-white mb-4">Categories</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button 
                  onClick={() => setActivePage('shop')} 
                  className="hover:text-white transition-colors"
                >
                  Audio Gear
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActivePage('shop')} 
                  className="hover:text-white transition-colors"
                >
                  Home Decor
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActivePage('shop')} 
                  className="hover:text-white transition-colors"
                >
                  Wearables
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setActivePage('shop')} 
                  className="hover:text-white transition-colors"
                >
                  Power & Accessories
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h5 className="text-sm font-bold text-white mb-4">Support & Help</h5>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setActivePage('orders')} className="hover:text-white transition-colors">
                  Track Your Order
                </button>
              </li>
              <li>
                <button onClick={() => setActivePage('shop')} className="hover:text-white transition-colors">
                  Product Catalog
                </button>
              </li>
              <li>
                <span className="text-slate-500">Demo Customer Care: help@aura.design</span>
              </li>
              <li>
                <span className="text-slate-500">Contact Address: 72 Aura Ave, CA</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-4">
            <h5 className="text-sm font-bold text-white mb-4">Subscribe to AURA</h5>
            <p className="text-xs text-slate-500 leading-normal">
              Receive updates on new collections, limited edition product runs, and weekly workspace inspiration.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="w-full px-4 py-2 text-xs bg-slate-800 text-white rounded-lg border border-transparent focus:border-indigo-500/50 outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors duration-300"
              >
                Join
              </button>
            </form>
          </div>

        </div>

        {/* Copyright section */}
        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-650">
          <p>© {new Date().getFullYear()} AURA Premium Design. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Cookies Settings</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
