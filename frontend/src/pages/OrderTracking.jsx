import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowLeft, Package, ClipboardCheck, Truck, Home, Star, Check } from 'lucide-react';

export const OrderTracking = () => {
  const {
    selectedOrderId,
    setActivePage,
    addToast,
    API_BASE_URL
  } = useApp();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrderDetails = async () => {
    if (!selectedOrderId) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/orders/${selectedOrderId}`);
      const data = await res.json();
      if (res.ok) {
        setOrder(data);
      } else {
        addToast(data.message || 'Failed to fetch order details', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetails();
  }, [selectedOrderId]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center animate-pulse space-y-6">
        <div className="bg-slate-205 dark:bg-zinc-800 h-8 w-40 rounded mx-auto"></div>
        <div className="bg-slate-205 dark:bg-zinc-800 h-48 rounded-3xl max-w-xl mx-auto"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2">Order not found</h3>
        <button
          onClick={() => setActivePage('orders')}
          className="text-indigo-650 dark:text-indigo-400 font-semibold flex items-center gap-1 mx-auto hover:underline"
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Orders
        </button>
      </div>
    );
  }

  // Define steps
  const steps = [
    { title: 'Processing', desc: 'We are preparing your package', status: 'Processing', icon: ClipboardCheck },
    { title: 'Shipped', desc: 'Package left AURA warehouse', status: 'Shipped', icon: Package },
    { title: 'Out for Delivery', desc: 'Courier is delivering today', status: 'Out for Delivery', icon: Truck },
    { title: 'Delivered', desc: 'Package dropped off safely', status: 'Delivered', icon: Home }
  ];

  // Helper to determine step status
  const getStepState = (stepIndex) => {
    const orderStatuses = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
    const currentStatusIdx = orderStatuses.indexOf(order.status);
    
    if (currentStatusIdx >= stepIndex) {
      return currentStatusIdx === stepIndex ? 'current' : 'completed';
    }
    return 'upcoming';
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 animate-fade-in">
      
      {/* Back Button */}
      <button
        onClick={() => setActivePage('orders')}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white mb-8 transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Back to My Orders
      </button>

      {/* Header Info */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-650 dark:text-indigo-400">
            Live Package Tracking
          </span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5">
            Order #{order.id}
          </h1>
          <p className="text-slate-450 dark:text-zinc-550 text-xs mt-1">
            Placed on: {new Date(order.createdAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Total Invoice</p>
          <span className="text-xl font-black text-slate-900 dark:text-white">${order.totalPrice.toFixed(2)}</span>
        </div>
      </div>

      {/* Visual Stepper Timeline */}
      <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-8 rounded-3xl shadow-sm mb-8">
        
        {/* Responsive horizontal (sm+) or vertical (xs) steps */}
        <div className="hidden sm:flex items-center justify-between relative">
          
          {/* Progress bar background line */}
          <div className="absolute top-6 left-0 right-0 h-1 bg-slate-100 dark:bg-zinc-800 z-0 rounded-full" />
          
          {/* Active progress bar highlight */}
          <div 
            className="absolute top-6 left-0 h-1 bg-indigo-650 dark:bg-indigo-500 z-0 rounded-full transition-all duration-500 ease-out" 
            style={{
              width: `${
                order.status === 'Processing' ? '12.5%' :
                order.status === 'Shipped' ? '45%' :
                order.status === 'Out for Delivery' ? '78%' : '100%'
              }`
            }}
          />

          {steps.map((step, idx) => {
            const state = getStepState(idx);
            const StepIcon = step.icon;

            return (
              <div key={idx} className="relative z-10 flex flex-col items-center w-1/4">
                
                {/* Step Circle Bubble */}
                <div 
                  className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    state === 'completed' 
                      ? 'bg-indigo-600 dark:bg-indigo-500 border-indigo-600 dark:border-indigo-500 text-white shadow-md'
                      : state === 'current'
                        ? 'bg-white dark:bg-zinc-900 border-indigo-600 dark:border-indigo-400 text-indigo-600 dark:text-indigo-450 scale-110 shadow-lg glow-indigo-dark'
                        : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-350 dark:text-zinc-700'
                  }`}
                >
                  {state === 'completed' ? <Check className="w-5 h-5" /> : <StepIcon className="w-5 h-5" />}
                </div>

                {/* Step metadata */}
                <div className="text-center mt-3 max-w-[120px]">
                  <h4 className={`text-xs font-bold ${
                    state !== 'upcoming' ? 'text-slate-805 dark:text-white' : 'text-slate-400'
                  }`}>
                    {step.title}
                  </h4>
                  <p className="text-[10px] text-slate-450 mt-0.5 leading-normal">
                    {step.desc}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

        {/* Vertical Steps for very small devices */}
        <div className="flex sm:hidden flex-col gap-6 relative pl-6">
          <div className="absolute top-2 bottom-2 left-[19px] w-0.5 bg-slate-100 dark:bg-zinc-800 z-0" />
          
          {steps.map((step, idx) => {
            const state = getStepState(idx);
            const StepIcon = step.icon;

            return (
              <div key={idx} className="relative z-10 flex items-start gap-4">
                <div 
                  className={`w-10 h-10 rounded-full border-2 shrink-0 flex items-center justify-center ${
                    state === 'completed' 
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : state === 'current'
                        ? 'bg-white dark:bg-zinc-900 border-indigo-650 text-indigo-600 scale-105'
                        : 'bg-white dark:bg-zinc-900 border-slate-200 dark:border-zinc-800 text-slate-300'
                  }`}
                >
                  {state === 'completed' ? <Check className="w-4 h-4" /> : <StepIcon className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className={`text-xs font-bold ${
                    state !== 'upcoming' ? 'text-slate-800 dark:text-white' : 'text-slate-400'
                  }`}>
                    {step.title}
                  </h4>
                  <p className="text-[10px] text-slate-455 mt-0.5">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Recipient Details & Items summary grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Recipient info & shipping summary */}
        <div className="md:col-span-1 space-y-6 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm">
          <div>
            <h3 className="text-xs font-bold text-slate-400 dark:text-zinc-550 uppercase tracking-widest mb-3">
              Shipping Destination
            </h3>
            <div className="text-xs space-y-1">
              <p className="font-bold text-slate-800 dark:text-white">{order.customerDetails.name}</p>
              <p className="text-slate-500 leading-relaxed">{order.customerDetails.address}</p>
              <p className="text-slate-500">Phone: {order.customerDetails.phone}</p>
              <p className="text-slate-500">Email: {order.customerDetails.email}</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 dark:border-zinc-850">
            <h3 className="text-xs font-bold text-slate-400 dark:text-zinc-550 uppercase tracking-widest mb-3">
              Billing Method
            </h3>
            <p className="text-xs font-semibold text-slate-850 dark:text-zinc-300">{order.paymentMethod}</p>
            <p className="text-[10px] text-slate-455 mt-1 leading-normal">
              Receipt summary logged internally for accounting reviews.
            </p>
          </div>

          {(order.trackingId || order.notes) && (
            <div className="pt-4 border-t border-slate-100 dark:border-zinc-850 space-y-3">
              <h3 className="text-xs font-bold text-slate-400 dark:text-zinc-550 uppercase tracking-widest flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-indigo-500" />
                Courier & Dispatch
              </h3>
              {order.trackingId && (
                <div className="bg-slate-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-slate-100 dark:border-zinc-850">
                  <span className="text-[9px] uppercase font-bold text-slate-400 dark:text-zinc-500 block">Tracking Number</span>
                  <span className="text-xs font-bold font-mono text-indigo-650 dark:text-indigo-400 tracking-wider">
                    {order.trackingId}
                  </span>
                </div>
              )}
              {order.notes && (
                <div className="bg-slate-50 dark:bg-zinc-950/60 p-3 rounded-xl border border-slate-100 dark:border-zinc-850">
                  <span className="text-[9px] uppercase font-bold text-slate-400 dark:text-zinc-550 block mb-1">Dispatch Notes</span>
                  <p className="text-xs font-medium text-slate-600 dark:text-zinc-300 italic leading-relaxed">
                    "{order.notes}"
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Invoice breakdown of items */}
        <div className="md:col-span-2 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm space-y-4">
          <h3 className="text-xs font-bold text-slate-400 dark:text-zinc-550 uppercase tracking-widest">
            Items Invoice
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-zinc-850">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-50 dark:bg-zinc-850 border border-slate-200/30 shrink-0">
                    <img 
                      src={item.image} 
                      alt={item.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-850 dark:text-white truncate">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-slate-450 mt-0.5">
                      ${item.price.toFixed(2)} x {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-bold text-slate-900 dark:text-white shrink-0">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-zinc-850 text-xs font-medium space-y-1.5 text-slate-500">
            <div className="flex justify-between">
              <span>Invoice Subtotal</span>
              <span className="text-slate-800 dark:text-zinc-200">
                ${order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Cost</span>
              <span className="text-slate-800 dark:text-zinc-200">
                {order.totalPrice >= 150 ? 'FREE' : '$15.00'}
              </span>
            </div>
            {order.totalPrice < (order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0)) && (
              <div className="flex justify-between text-emerald-600">
                <span>Discount applied</span>
                <span>
                  -${((order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) + (order.totalPrice >= 150 ? 0 : 15)) - order.totalPrice).toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center text-slate-900 dark:text-white pt-2 border-t border-dashed border-slate-200 dark:border-zinc-800">
              <span className="font-bold">Total Bill</span>
              <span className="text-sm font-black">${order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
