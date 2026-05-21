import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { Package, Clock, Eye, AlertCircle, ShoppingBag, Search } from 'lucide-react';

export const OrderHistory = () => {
  const {
    orders,
    loadingOrders,
    fetchOrders,
    setActivePage,
    setSelectedOrderId,
    API_BASE_URL,
    isLoggedIn,
    currentUser
  } = useApp();

  const [searchOrderId, setSearchOrderId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  useEffect(() => {
    if (isLoggedIn) {
      fetchOrders();
    }
  }, [isLoggedIn]);

  const handleTrackClick = (orderId) => {
    setSelectedOrderId(orderId);
    setActivePage('order-tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchLookup = async (e) => {
    e.preventDefault();
    const cleanId = searchOrderId.trim();
    if (!cleanId) return;

    setIsSearching(true);
    setSearchError('');
    try {
      const res = await fetch(`${API_BASE_URL}/orders/${cleanId}`);
      if (res.ok) {
        const orderData = await res.json();
        setSelectedOrderId(orderData.id);
        setActivePage('order-tracking');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const errData = await res.json();
        setSearchError(errData.message || 'Order not found. Please verify the ID.');
      }
    } catch (err) {
      console.error(err);
      setSearchError('Failed to connect to the server. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  if (loadingOrders) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center animate-pulse">
        <div className="bg-slate-200 dark:bg-zinc-800 h-10 w-48 rounded mx-auto mb-8"></div>
        <div className="space-y-4 max-w-3xl mx-auto">
          <div className="bg-slate-200 dark:bg-zinc-800 h-32 rounded-2xl"></div>
          <div className="bg-slate-200 dark:bg-zinc-800 h-32 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 animate-fade-in">
      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">Order Tracking</h1>
      <p className="text-slate-450 dark:text-zinc-550 text-sm mb-8 leading-normal">
        Review your delivery status and track current orders.
      </p>

      {/* Guest View: Prompt to sign in */}
      {!isLoggedIn && (
        <div className="bg-gradient-to-tr from-indigo-500/10 to-violet-500/10 dark:from-indigo-500/5 dark:to-violet-500/5 border border-indigo-200/40 dark:border-indigo-900/30 rounded-3xl p-8 text-center flex flex-col items-center justify-center mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
          <ShoppingBag className="w-10 h-10 text-indigo-550 mb-4 animate-bounce" />
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-2">Track Your Purchases</h2>
          <p className="text-slate-500 dark:text-zinc-400 text-sm max-w-md mb-6 leading-relaxed">
            Sign in to view your complete order history, track deliveries, and manage returns automatically.
          </p>
          <button
            onClick={() => setActivePage('login')}
            className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-md shadow-indigo-500/15"
          >
            Sign In to Your Account
          </button>
        </div>
      )}

      {/* Order Search Lookup Card (Manual lookup fallback) */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-3xl p-6 sm:p-8 shadow-sm mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
          <Search className="w-5 h-5 text-indigo-650 dark:text-indigo-400" />
          Track Specific Order
        </h2>
        <p className="text-xs text-slate-500 dark:text-zinc-400 mb-4 max-w-lg leading-normal">
          Enter your Order ID (e.g. <span className="font-mono text-indigo-600 dark:text-indigo-400">ord-123456</span>) to retrieve your real-time delivery status, items list, and tracking timeline.
        </p>
        <form onSubmit={handleSearchLookup} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            required
            placeholder="Enter Order ID..."
            value={searchOrderId}
            onChange={(e) => setSearchOrderId(e.target.value)}
            className="flex-grow px-4 py-3 text-sm bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-850 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 transition-all bg-white"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-semibold transition-all flex items-center justify-center gap-2 hover:scale-[1.02] shadow-sm disabled:opacity-50"
          >
            {isSearching ? 'Checking...' : 'Track Status'}
          </button>
        </form>
        {searchError && (
          <p className="text-rose-500 text-xs mt-2.5 flex items-center gap-1 animate-pulse">
            <AlertCircle className="w-3.5 h-3.5" />
            {searchError}
          </p>
        )}
      </div>

      {isLoggedIn && (
        <>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Your Purchase History</h2>
          
          {orders.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-3xl p-10 text-center flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-zinc-850 text-slate-400 dark:text-zinc-550 flex items-center justify-center mb-4">
                <Package className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1">No orders found</h3>
              <p className="text-slate-455 dark:text-zinc-455 text-sm max-w-sm mb-6 leading-normal">
                We couldn't find any orders bound to your account. Go ahead and make a purchase!
              </p>
              <button
                onClick={() => setActivePage('shop')}
                className="px-5 py-2.5 rounded-xl bg-indigo-650 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-xs font-bold transition-all duration-350"
              >
                Go to Shop
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map(order => {
                let statusColor = 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400 border-blue-100 dark:border-blue-900/30';
                if (order.status === 'Shipped') {
                  statusColor = 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/20 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/30';
                } else if (order.status === 'Out for Delivery') {
                  statusColor = 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400 border-amber-100 dark:border-amber-900/30';
                } else if (order.status === 'Delivered') {
                  statusColor = 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30';
                }

                return (
                  <div 
                    key={order.id}
                    className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-2xl shadow-sm overflow-hidden flex flex-col justify-between"
                  >
                    <div className="bg-slate-50/50 dark:bg-zinc-900/50 border-b border-slate-100 dark:border-zinc-850 px-6 py-4 flex flex-wrap justify-between items-center gap-4">
                      <div className="flex items-center gap-6 text-xs text-slate-550 dark:text-zinc-400">
                        <div>
                          <p className="uppercase tracking-wider font-bold text-[10px] text-slate-400">Date Ordered</p>
                          <span className="font-semibold text-slate-800 dark:text-zinc-200">
                            {new Date(order.createdAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
                          </span>
                        </div>
                        <div>
                          <p className="uppercase tracking-wider font-bold text-[10px] text-slate-400">Total Price</p>
                          <span className="font-bold text-slate-800 dark:text-zinc-200">${order.totalPrice.toFixed(2)}</span>
                        </div>
                        <div>
                          <p className="uppercase tracking-wider font-bold text-[10px] text-slate-400">Recipient</p>
                          <span className="font-semibold text-slate-800 dark:text-zinc-250 truncate block max-w-[120px]">
                            {order.customerDetails.name}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 text-[11px] font-bold border rounded-full uppercase tracking-wider ${statusColor}`}>
                          {order.status}
                        </span>
                        <span className="text-xs font-mono text-slate-400 dark:text-zinc-550">#{order.id}</span>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                      <div className="flex flex-wrap gap-3 items-center">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="relative group select-none">
                            <div className="w-14 h-14 rounded-lg overflow-hidden bg-slate-50 dark:bg-zinc-850 border border-slate-205 dark:border-zinc-800/40 shrink-0">
                              <img 
                                src={item.image} 
                                alt={item.title} 
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <span className="absolute -bottom-1.5 -right-1.5 w-5 h-5 rounded-full bg-slate-900 border border-white dark:border-zinc-900 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                              {item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      <button
                        onClick={() => handleTrackClick(order.id)}
                        className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-slate-55 dark:hover:bg-zinc-850 text-xs font-bold text-slate-750 dark:text-zinc-250 flex items-center justify-center gap-1.5 transition-all duration-350 shadow-sm"
                      >
                        <Eye className="w-4 h-4 text-slate-400" />
                        Track Order Status
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
};
