import React, { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Trash2, Plus, Minus, ShoppingCart, ArrowRight } from 'lucide-react';

export const CartDrawer = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    setActivePage
  } = useApp();

  // Prevent scroll when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm transition-opacity animate-fade-in cursor-pointer"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Sliding Panel */}
        <div className="w-screen max-w-md bg-white dark:bg-zinc-900 border-l border-slate-200/50 dark:border-zinc-800/50 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out animate-slide-in">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-slate-200/50 dark:border-zinc-800/50 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              Your Cart
              <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 dark:bg-zinc-850 text-slate-650 dark:text-zinc-400">
                {cart.reduce((sum, item) => sum + item.quantity, 0)} items
              </span>
            </h2>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Contents */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-indigo-50 dark:bg-indigo-950/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 animate-pulse">
                  <ShoppingCart className="w-10 h-10" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-zinc-200 mb-1">Your cart is empty</h3>
                <p className="text-sm text-slate-450 dark:text-zinc-450 max-w-xs mb-6">
                  Add items to your cart to start your modern shopping experience.
                </p>
                <button
                  onClick={() => {
                    setActivePage('shop');
                    setIsCartOpen(false);
                  }}
                  className="px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-semibold transition-all duration-300 hover:scale-105"
                >
                  Browse Catalog
                </button>
              </div>
            ) : (
              <div className="space-y-4 divide-y divide-slate-100 dark:divide-zinc-850">
                {cart.map((item, idx) => (
                  <div key={item.productId} className={`flex items-center gap-4 ${idx > 0 ? 'pt-4' : ''}`}>
                    
                    {/* Thumbnail Image */}
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-slate-50 dark:bg-zinc-850 shrink-0 border border-slate-200/30 dark:border-zinc-800/40">
                      <img 
                        src={item.product.image} 
                        alt={item.product.title} 
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Metadata */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                        {item.product.title}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-zinc-450 mb-2 truncate">
                        {item.product.category}
                      </p>
                      
                      {/* Quantity Selector widgets */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center bg-slate-100 dark:bg-zinc-800 rounded-lg p-1 border border-slate-200/20 dark:border-zinc-700/30">
                          <button
                            onClick={() => updateCartQuantity(item.productId, item.quantity - 1, item.product.stock)}
                            className="p-1 rounded-md hover:bg-white dark:hover:bg-zinc-700 text-slate-500 dark:text-zinc-450 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold text-slate-800 dark:text-zinc-200">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateCartQuantity(item.productId, item.quantity + 1, item.product.stock)}
                            className="p-1 rounded-md hover:bg-white dark:hover:bg-zinc-700 text-slate-500 dark:text-zinc-450 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Delete Button */}
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="p-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-400 hover:text-rose-500 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Price total */}
                    <div className="text-right shrink-0">
                      <span className="text-sm font-bold text-slate-900 dark:text-white">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                      <p className="text-[10px] text-slate-400 dark:text-zinc-450">
                        ${item.product.price} each
                      </p>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Billing Section */}
          {cart.length > 0 && (
            <div className="px-6 py-6 border-t border-slate-200/50 dark:border-zinc-800/50 bg-slate-50/50 dark:bg-zinc-900/50">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-slate-500 dark:text-zinc-400 font-medium">Subtotal</span>
                <span className="text-2xl font-bold text-slate-900 dark:text-white">${cartSubtotal.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-slate-450 dark:text-zinc-450 mb-5 leading-normal">
                Shipping options and custom discounts calculated during checkout page placement.
              </p>
              
              <div className="flex flex-col gap-3">
                <button
                  onClick={() => {
                    setActivePage('checkout');
                    setIsCartOpen(false);
                  }}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold text-sm transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2 shadow-lg glow-indigo-dark"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-2.5 rounded-xl bg-transparent text-slate-650 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white text-xs font-semibold transition-colors"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
