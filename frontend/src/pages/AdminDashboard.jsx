import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { 
  BarChart3, PackageOpen, ClipboardList, AlertOctagon, 
  Plus, Edit3, Trash2, ArrowUpRight, Check, X, Tag, DollarSign, Archive, UploadCloud,
  Users, Truck, CreditCard, MapPin, Calendar, ClipboardCheck
} from 'lucide-react';

export const AdminDashboard = () => {
  const {
    products,
    orders,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    addToast,
    customers,
    loadingCustomers,
    fetchCustomers,
    adminActiveTab: activeTab,
    setAdminActiveTab: setActiveTab
  } = useApp();
  const [customerSearch, setCustomerSearch] = useState('');
  const [selectedAdminOrder, setSelectedAdminOrder] = useState(null);
  const [fulfillmentChecklist, setFulfillmentChecklist] = useState({
    verified: false,
    qc: false,
    packaging: false,
    label: false
  });
  const [carrierTrackingId, setCarrierTrackingId] = useState('');
  const [adminNotes, setAdminNotes] = useState('');
  const [inspectorStatus, setInspectorStatus] = useState('Processing');
  const [isSavingInspector, setIsSavingInspector] = useState(false);

  useEffect(() => {
    if (selectedAdminOrder) {
      setCarrierTrackingId(selectedAdminOrder.trackingId || '');
      setAdminNotes(selectedAdminOrder.notes || '');
      setInspectorStatus(selectedAdminOrder.status || 'Processing');
      setFulfillmentChecklist({
        verified: selectedAdminOrder.checklist?.verified || false,
        qc: selectedAdminOrder.checklist?.qc || false,
        packaging: selectedAdminOrder.checklist?.packaging || false,
        label: selectedAdminOrder.checklist?.label || false
      });
    }
  }, [selectedAdminOrder]);

  const handleInspectorSave = async () => {
    setIsSavingInspector(true);
    const success = await updateOrderStatus(
      selectedAdminOrder.id,
      inspectorStatus,
      carrierTrackingId,
      adminNotes,
      fulfillmentChecklist
    );
    setIsSavingInspector(false);
    if (success) {
      setSelectedAdminOrder(prev => ({
        ...prev,
        status: inspectorStatus,
        trackingId: carrierTrackingId,
        notes: adminNotes,
        checklist: fulfillmentChecklist
      }));
    }
  };
  
  // Product Modal / Form States
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);
  const [modalTitle, setModalTitle] = useState('');
  const [modalCategory, setModalCategory] = useState('Audio');
  const [modalPrice, setModalPrice] = useState('');
  const [modalStock, setModalStock] = useState('');
  const [modalImage, setModalImage] = useState('');
  const [modalDescription, setModalDescription] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (activeTab === 'customers') {
      fetchCustomers();
    }
  }, [activeTab]);

  // Total sales calculation
  const totalSales = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const totalItemsSold = orders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0), 0);
  const outOfStockItems = products.filter(p => p.stock <= 0).length;

  // Quick Stock adjustment handler
  const handleQuickStockChange = async (product, change) => {
    const newStock = Math.max(0, product.stock + change);
    const payload = {
      ...product,
      stock: newStock
    };
    await updateProduct(product.id, payload);
  };

  // Helper to resolve product category
  const getProductCategory = (productId) => {
    const p = products.find(prod => prod.id === productId);
    return p ? p.category : 'Other';
  };

  // Calculate category revenue breakdown
  const categorySales = {};
  orders.forEach(o => {
    o.items.forEach(item => {
      const category = getProductCategory(item.productId);
      const itemRevenue = (item.price || 0) * (item.quantity || 0);
      categorySales[category] = (categorySales[category] || 0) + itemRevenue;
    });
  });

  const categoriesList = ['Audio', 'Home Decor', 'Wearables', 'Accessories', 'Power & Chargers', 'Entertainment'];
  const chartData = categoriesList.map(cat => ({
    category: cat,
    value: categorySales[cat] || 0
  }));
  const maxVal = Math.max(...chartData.map(d => d.value), 100);

  // Calculate Top Selling Products
  const productSales = {};
  orders.forEach(o => {
    o.items.forEach(item => {
      productSales[item.productId] = (productSales[item.productId] || 0) + item.quantity;
    });
  });

  const topProducts = Object.entries(productSales)
    .map(([id, quantity]) => {
      const p = products.find(prod => prod.id === id);
      return {
        id,
        quantity,
        title: p ? p.title : 'Deleted Product',
        image: p ? p.image : 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
        price: p ? p.price : 0,
        revenue: quantity * (p ? p.price : 0)
      };
    })
    .sort((a, b) => b.quantity - a.quantity)
    .slice(0, 3);

  // Customer stats & order helpers
  const getCustomerOrders = (customer) => {
    return orders.filter(o => o.userId === customer.id || o.customerDetails.email.toLowerCase() === customer.email.toLowerCase());
  };

  const getCustomerSpend = (customer) => {
    return getCustomerOrders(customer).reduce((sum, o) => sum + o.totalPrice, 0);
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  const getAvatarBg = (name) => {
    if (!name) return 240;
    const hues = [200, 240, 280, 320, 360, 40];
    const sum = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return hues[sum % hues.length];
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
    c.email.toLowerCase().includes(customerSearch.toLowerCase())
  );

  const handleOpenAddModal = () => {
    setEditingProductId(null);
    setModalTitle('');
    setModalCategory('Audio');
    setModalPrice('');
    setModalStock('');
    setModalImage('');
    setModalDescription('');
    setShowProductModal(true);
  };

  const handleOpenEditModal = (p) => {
    setEditingProductId(p.id);
    setModalTitle(p.title);
    setModalCategory(p.category);
    setModalPrice(p.price.toString());
    setModalStock(p.stock.toString());
    setModalImage(p.image);
    setModalDescription(p.description);
    setShowProductModal(true);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    if (!modalTitle || !modalPrice || !modalStock) {
      addToast('Please fill in title, price, and stock quantities.', 'error');
      return;
    }

    const payload = {
      title: modalTitle,
      category: modalCategory,
      price: parseFloat(modalPrice),
      stock: parseInt(modalStock),
      image: modalImage || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
      description: modalDescription
    };

    let success = false;
    if (editingProductId) {
      success = await updateProduct(editingProductId, payload);
    } else {
      success = await addProduct(payload);
    }

    if (success) {
      setShowProductModal(false);
    }
  };

  const handleDeleteClick = async (id) => {
    if (window.confirm('Are you sure you want to delete this product from catalog?')) {
      await deleteProduct(id);
    }
  };

  const handleStatusUpdate = async (orderId, newStatus) => {
    await updateOrderStatus(orderId, newStatus);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 animate-fade-in flex flex-col md:flex-row gap-8 items-start">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 flex-shrink-0 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-3xl shadow-sm space-y-4">
        <div className="pb-3 border-b border-slate-100 dark:border-zinc-850">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">Admin Control</span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">Control Center</h2>
        </div>
        
        <nav className="flex flex-col gap-1.5">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'overview'
                ? 'bg-slate-900 dark:bg-zinc-800 text-white'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850 hover:text-slate-905 dark:hover:text-white'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            Overview Analytics
          </button>
          <button
            onClick={() => setActiveTab('inventory')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'inventory'
                ? 'bg-slate-900 dark:bg-zinc-800 text-white'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850 hover:text-slate-905 dark:hover:text-white'
            }`}
          >
            <Archive className="w-4 h-4" />
            Inventory CRUD
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'orders'
                ? 'bg-slate-900 dark:bg-zinc-800 text-white'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850 hover:text-slate-905 dark:hover:text-white'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            Manage Orders
            {orders.filter(o => o.status === 'Processing').length > 0 && (
              <span className="ml-auto w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center font-bold">
                {orders.filter(o => o.status === 'Processing').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'customers'
                ? 'bg-slate-900 dark:bg-zinc-800 text-white'
                : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-50 dark:hover:bg-zinc-850 hover:text-slate-905 dark:hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            Manage Customers
            {customers.length > 0 && (
              <span className="ml-auto px-1.5 py-0.5 rounded-full bg-indigo-650 text-white text-[10px] flex items-center justify-center font-bold animate-pulse">
                {customers.length}
              </span>
            )}
          </button>
        </nav>
      </aside>

      {/* Main Panel Content Area */}
      <div className="flex-1 w-full space-y-6">
        
        {/* 1. OVERVIEW VIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-slide-up">
            
            {/* Stat counts widgets grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              
              {/* Sales */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400">
                  <DollarSign className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Total Sales</p>
                  <span className="text-lg font-black text-slate-900 dark:text-white">${totalSales.toFixed(2)}</span>
                </div>
              </div>

              {/* Orders */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Orders placed</p>
                  <span className="text-lg font-black text-slate-900 dark:text-white">{orders.length}</span>
                </div>
              </div>

              {/* Items Sold */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400">
                  <PackageOpen className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Items Sold</p>
                  <span className="text-lg font-black text-slate-900 dark:text-white">{totalItemsSold}</span>
                </div>
              </div>

              {/* Out of stock */}
              <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm flex items-center gap-4">
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400">
                  <AlertOctagon className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-slate-400">Out of Stock</p>
                  <span className="text-lg font-black text-slate-900 dark:text-white">{outOfStockItems}</span>
                </div>
              </div>

            </div>

            {/* Sales performance chart visual mockup (pure CSS/SVG line graph) */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Sales Performance</h3>
                  <p className="text-xs text-slate-400">Demo orders transactional summary charts</p>
                </div>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded bg-emerald-50 text-emerald-650 dark:bg-emerald-950/20 dark:text-emerald-400 text-[10px] font-bold">
                  +12.4% <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>

              {/* SVG vector chart representing transaction peaks */}
              <div className="h-48 w-full relative">
                <svg className="w-full h-full" viewBox="0 0 500 150" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#4d7cff" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#4d7cff" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Grid Lines */}
                  <line x1="0" y1="37" x2="500" y2="37" stroke="#e2e8f0" strokeDasharray="4 4" className="dark:stroke-zinc-800" />
                  <line x1="0" y1="75" x2="500" y2="75" stroke="#e2e8f0" strokeDasharray="4 4" className="dark:stroke-zinc-800" />
                  <line x1="0" y1="112" x2="500" y2="112" stroke="#e2e8f0" strokeDasharray="4 4" className="dark:stroke-zinc-800" />

                  {/* Gradient Area */}
                  <path 
                    d="M 0 130 C 50 120, 100 60, 150 90 C 200 120, 250 40, 300 50 C 350 60, 400 110, 450 40 L 500 20 L 500 150 L 0 150 Z" 
                    fill="url(#chartGradient)" 
                  />

                  {/* Line path */}
                  <path 
                    d="M 0 130 C 50 120, 100 60, 150 90 C 200 120, 250 40, 300 50 C 350 60, 400 110, 450 40 L 500 20" 
                    fill="none" 
                    stroke="#4d7cff" 
                    strokeWidth="3.5" 
                    strokeLinecap="round"
                  />
                  
                  {/* Scatter dot anchors */}
                  <circle cx="150" cy="90" r="5" className="fill-indigo-600 dark:fill-indigo-400 stroke-white dark:stroke-zinc-900 stroke-2" />
                  <circle cx="300" cy="50" r="5" className="fill-indigo-600 dark:fill-indigo-400 stroke-white dark:stroke-zinc-900 stroke-2" />
                  <circle cx="450" cy="40" r="5" className="fill-indigo-600 dark:fill-indigo-400 stroke-white dark:stroke-zinc-900 stroke-2" />
                </svg>

                {/* X axis labels */}
                <div className="absolute inset-x-0 bottom-0 flex justify-between px-2 text-[9px] uppercase tracking-wider font-extrabold text-slate-400">
                  <span>Start</span>
                  <span>Week 1</span>
                  <span>Week 2</span>
                  <span>Week 3</span>
                  <span>Latest</span>
                </div>
              </div>
            </div>

            {/* Double grid: Category Breakdown SVG Bar Chart & Top Selling Products */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              
              {/* Category Breakdown Bar Chart */}
              <div className="lg:col-span-3 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Category Sales Distribution</h3>
                  <p className="text-xs text-slate-400">Revenue stats mapped across products catalog categories</p>
                </div>
                
                <div className="w-full relative pt-4">
                  <svg className="w-full h-56" viewBox="0 0 500 220" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    <line x1="40" y1="40" x2="480" y2="40" stroke="#e2e8f0" strokeDasharray="4 4" className="dark:stroke-zinc-800/60" />
                    <line x1="40" y1="100" x2="480" y2="100" stroke="#e2e8f0" strokeDasharray="4 4" className="dark:stroke-zinc-800/60" />
                    <line x1="40" y1="160" x2="480" y2="160" stroke="#e2e8f0" strokeDasharray="4 4" className="dark:stroke-zinc-800/60" />
                    <line x1="40" y1="180" x2="480" y2="180" stroke="#cbd5e1" className="dark:stroke-zinc-700" strokeWidth="1.5" />

                    {/* Bars */}
                    {chartData.map((d, index) => {
                      const barWidth = 32;
                      const spacing = (440 - (barWidth * chartData.length)) / (chartData.length + 1);
                      const x = 40 + spacing + index * (barWidth + spacing);
                      const barHeight = maxVal > 0 ? (d.value / maxVal) * 140 : 0;
                      const y = 180 - barHeight;

                      return (
                        <g key={d.category} className="group">
                          {/* Background indicator bar for sleek design */}
                          <rect
                            x={x}
                            y={40}
                            width={barWidth}
                            height={140}
                            rx="4"
                            className="fill-slate-50 dark:fill-zinc-850/20 opacity-40"
                          />
                          {/* Dynamic colored gradient-feel bar */}
                          <rect
                            x={x}
                            y={y}
                            width={barWidth}
                            height={barHeight}
                            rx="4"
                            className="fill-indigo-500 hover:fill-indigo-600 dark:fill-indigo-650 dark:hover:fill-indigo-550 transition-all duration-300 cursor-pointer origin-bottom"
                          />
                          {/* Label values displayed on hover */}
                          <text
                            x={x + barWidth / 2}
                            y={y - 8}
                            textAnchor="middle"
                            className="text-[9px] font-black fill-slate-700 dark:fill-zinc-350 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                          >
                            ${d.value.toFixed(0)}
                          </text>
                          {/* X-axis labels */}
                          <text
                            x={x + barWidth / 2}
                            y={196}
                            textAnchor="middle"
                            className="text-[9px] font-bold fill-slate-450 dark:fill-zinc-550"
                          >
                            {d.category.length > 8 ? `${d.category.substring(0, 6)}..` : d.category}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </div>

              {/* Top Selling Products shelf */}
              <div className="lg:col-span-2 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-6 rounded-3xl shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Top Selling Products</h3>
                  <p className="text-xs text-slate-400">Most popular workspace items sold</p>
                </div>

                <div className="space-y-4">
                  {topProducts.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center text-slate-400 dark:text-zinc-550">
                      <PackageOpen className="w-8 h-8 opacity-40 mb-2" />
                      <p className="text-xs">No product sales logged yet.</p>
                    </div>
                  ) : (
                    topProducts.map((tp, idx) => (
                      <div 
                        key={tp.id} 
                        className="flex items-center gap-3 p-2 border border-slate-100/50 dark:border-zinc-800/40 hover:border-slate-200 dark:hover:border-zinc-700 rounded-2xl hover:bg-slate-50 dark:hover:bg-zinc-850/40 transition-all duration-300 animate-fade-in"
                      >
                        <div className="relative shrink-0">
                          <img 
                            src={tp.image} 
                            alt={tp.title} 
                            className="w-12 h-12 rounded-xl object-cover border dark:border-zinc-800" 
                          />
                          <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-slate-900 dark:bg-zinc-800 text-white text-[10px] flex items-center justify-center font-black shadow-sm">
                            {idx + 1}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-bold text-slate-800 dark:text-white text-xs truncate">{tp.title}</p>
                          <p className="text-[10px] text-slate-400 mt-0.5 font-medium">{tp.quantity} units sold</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-indigo-650 dark:text-indigo-400 text-xs">${tp.revenue.toFixed(2)}</p>
                          <p className="text-[9px] text-slate-400 mt-0.5 uppercase tracking-wider font-extrabold">Revenue</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

          </div>
        )}

        {/* 2. INVENTORY CRUD VIEW */}
        {activeTab === 'inventory' && (
          <div className="space-y-6 animate-slide-up">
            
            {/* Header controls */}
            <div className="flex justify-between items-center bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm">
              <div>
                <h3 className="text-sm font-bold text-slate-905 dark:text-white">Product Catalog Inventory</h3>
                <p className="text-xs text-slate-400">Add, edit, or delete items in the store</p>
              </div>
              <button
                onClick={handleOpenAddModal}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all duration-350 hover:scale-105 flex items-center gap-1.5 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add New Product
              </button>
            </div>

            {/* Inventory table */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-zinc-850 border-b border-slate-100 dark:border-zinc-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      <th className="py-4 px-6">Product</th>
                      <th className="py-4 px-6">Category</th>
                      <th className="py-4 px-6">Price</th>
                      <th className="py-4 px-6">Stock</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-850">
                    {products.map(p => (
                      <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/50 transition-colors">
                        
                        {/* Title & image */}
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <img src={p.image} alt={p.title} className="w-10 h-10 rounded-lg object-cover bg-slate-50 border shrink-0" />
                            <div>
                              <p className="font-bold text-slate-800 dark:text-white leading-normal">{p.title}</p>
                              <span className="text-[10px] text-slate-400 block font-mono">#{p.id}</span>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="py-4 px-6">
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 font-semibold font-mono text-[10px]">
                            {p.category}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="py-4 px-6 font-bold text-slate-800 dark:text-white">
                          ${p.price.toFixed(2)}
                        </td>

                        {/* Stock status with quick +/- adjustment buttons */}
                        <td className="py-4 px-6 font-mono">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleQuickStockChange(p, -1)}
                              disabled={p.stock <= 0}
                              className="w-6 h-6 rounded-lg flex items-center justify-center border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-850 text-slate-500 dark:text-zinc-400 disabled:opacity-40 transition-colors font-bold text-xs hover:scale-105 active:scale-95"
                              title="Decrease stock by 1"
                            >
                              -
                            </button>
                            <span className={`font-bold min-w-[55px] text-center font-mono ${
                              p.stock <= 0 ? 'text-rose-500' : p.stock < 10 ? 'text-amber-500' : 'text-slate-600 dark:text-zinc-300'
                            }`}>
                              {p.stock} units
                            </span>
                            <button
                              type="button"
                              onClick={() => handleQuickStockChange(p, 1)}
                              className="w-6 h-6 rounded-lg flex items-center justify-center border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-850 text-slate-500 dark:text-zinc-400 transition-colors font-bold text-xs hover:scale-105 active:scale-95"
                              title="Increase stock by 1"
                            >
                              +
                            </button>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="py-4 px-6 text-right">
                          <div className="flex justify-end gap-2.5">
                            <button
                              onClick={() => handleOpenEditModal(p)}
                              className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-450 hover:text-slate-900 dark:hover:text-white transition-colors"
                              title="Edit product"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteClick(p.id)}
                              className="p-1.5 rounded-lg border border-slate-200 dark:border-zinc-800 hover:bg-rose-50 dark:hover:bg-rose-950/20 text-slate-450 hover:text-rose-500 transition-colors"
                              title="Delete product"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>

                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 3. ORDERS MANAGER VIEW */}
        {activeTab === 'orders' && (
          <div className="space-y-6 animate-slide-up">
            
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm">
              <h3 className="text-sm font-bold text-slate-905 dark:text-white">Manage Shipments</h3>
              <p className="text-xs text-slate-450">Review shopping orders and dispatch packages</p>
            </div>

            {orders.length === 0 ? (
              <div className="bg-white dark:bg-zinc-900 border border-slate-205 dark:border-zinc-800/40 p-8 rounded-2xl text-center text-slate-400 dark:text-zinc-550 text-xs">
                No purchases placed in this session. Track orders placed on the frontend.
              </div>
            ) : (
              <div className="bg-white dark:bg-zinc-900 border border-slate-202/50 dark:border-zinc-800/40 rounded-3xl overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50 dark:bg-zinc-850 border-b border-slate-105 dark:border-zinc-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                        <th className="py-4 px-6">Order ID</th>
                        <th className="py-4 px-6">Customer</th>
                        <th className="py-4 px-6">Total Price</th>
                        <th className="py-4 px-6">Status Dispatch</th>
                        <th className="py-4 px-6 text-right">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-zinc-850">
                      {orders.map(o => (
                        <tr 
                          key={o.id} 
                          onClick={() => setSelectedAdminOrder(o)}
                          className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/50 cursor-pointer transition-colors"
                        >
                          
                          {/* Order ID */}
                          <td className="py-4 px-6 font-mono text-slate-400 block mt-2">
                            #{o.id}
                          </td>

                          {/* Customer */}
                          <td className="py-4 px-6">
                            <div>
                              <p className="font-bold text-slate-800 dark:text-white leading-normal">{o.customerDetails.name}</p>
                              <span className="text-[10px] text-slate-400 block">{o.customerDetails.email}</span>
                            </div>
                          </td>

                          {/* Total Bill */}
                          <td className="py-4 px-6 font-bold text-slate-805 dark:text-white">
                            ${o.totalPrice.toFixed(2)}
                          </td>

                          {/* Status Dispatch Dropdown */}
                          <td className="py-4 px-6">
                            <div className="relative inline-block w-40" onClick={(e) => e.stopPropagation()}>
                              <select
                                value={o.status}
                                onChange={(e) => handleStatusUpdate(o.id, e.target.value)}
                                className={`w-full px-2.5 py-1.5 rounded-lg border outline-none text-[11px] font-bold uppercase tracking-wider ${
                                  o.status === 'Processing' ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-450 border-blue-200 dark:border-blue-900/30' :
                                  o.status === 'Shipped' ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400 border-indigo-200 dark:border-indigo-900/30' :
                                  o.status === 'Out for Delivery' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-450 border-amber-200 dark:border-amber-900/30' :
                                  'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900/30'
                                }`}
                              >
                                <option value="Processing">Processing</option>
                                <option value="Shipped">Shipped</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </div>
                          </td>

                          {/* Date */}
                          <td className="py-4 px-6 text-right font-medium text-slate-450">
                            {new Date(o.createdAt).toLocaleDateString()}
                          </td>

                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* 3.5. CUSTOMERS DATABASE VIEW */}
        {activeTab === 'customers' && (
          <div className="space-y-6 animate-slide-up">
            
            {/* Header controls */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 p-5 rounded-2xl shadow-sm">
              <div>
                <h3 className="text-sm font-bold text-slate-905 dark:text-white">Customer Database</h3>
                <p className="text-xs text-slate-400">View and track user spending behavior</p>
              </div>
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search name or email..."
                  value={customerSearch}
                  onChange={(e) => setCustomerSearch(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs bg-slate-101 dark:bg-zinc-950 border border-slate-200/45 dark:border-zinc-800/50 rounded-xl outline-none focus:border-indigo-500/50 text-slate-805 dark:text-zinc-200 shadow-inner"
                />
              </div>
            </div>

            {/* Customers list table */}
            <div className="bg-white dark:bg-zinc-900 border border-slate-200/50 dark:border-zinc-800/40 rounded-3xl overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 dark:bg-zinc-850 border-b border-slate-100 dark:border-zinc-800 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                      <th className="py-4 px-6">Customer</th>
                      <th className="py-4 px-6">Role</th>
                      <th className="py-4 px-6">Orders</th>
                      <th className="py-4 px-6">Total Spend</th>
                      <th className="py-4 px-6 text-right">Joined Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-zinc-850 font-mono">
                    {filteredCustomers.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="py-8 text-center text-slate-400 dark:text-zinc-550 font-sans">
                          No matching customers registered in database.
                        </td>
                      </tr>
                    ) : (
                      filteredCustomers.map(c => {
                        const customerOrders = getCustomerOrders(c);
                        const totalSpend = getCustomerSpend(c);
                        const avatarHue = getAvatarBg(c.name);

                        return (
                          <tr key={c.id} className="hover:bg-slate-50/50 dark:hover:bg-zinc-850/50 transition-colors">
                            
                            {/* Identity card */}
                            <td className="py-4 px-6 font-sans">
                              <div className="flex items-center gap-3">
                                <div 
                                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[11px] font-black shrink-0 shadow-md border dark:border-zinc-800"
                                  style={{ backgroundColor: `hsl(${avatarHue}, 60%, 45%)` }}
                                >
                                  {getInitials(c.name)}
                                </div>
                                <div>
                                  <p className="font-bold text-slate-805 dark:text-white leading-normal">{c.name}</p>
                                  <span className="text-[10px] text-slate-400 block font-mono">{c.email}</span>
                                </div>
                              </div>
                            </td>

                            {/* User Role Badge */}
                            <td className="py-4 px-6">
                              <span className={`px-2 py-0.5 rounded-md font-semibold text-[9px] uppercase tracking-wider ${
                                c.role === 'admin' 
                                  ? 'bg-violet-50 dark:bg-violet-950/20 text-violet-750 dark:text-violet-405 border border-violet-200/50 dark:border-violet-900/30' 
                                  : 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-755 dark:text-indigo-405 border border-indigo-200/50 dark:border-indigo-900/30'
                              }`}>
                                {c.role}
                              </span>
                            </td>

                            {/* Total purchases count */}
                            <td className="py-4 px-6 font-bold text-slate-700 dark:text-zinc-300">
                              {customerOrders.length} orders
                            </td>

                            {/* Spend volume */}
                            <td className="py-4 px-6 font-bold text-slate-805 dark:text-white">
                              ${totalSpend.toFixed(2)}
                            </td>

                            {/* Registration date */}
                            <td className="py-4 px-6 text-right font-medium text-slate-400">
                              {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'N/A'}
                            </td>

                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

      </div>

      {/* 4. PRODUCT ADD/EDIT MODAL OVERLAY */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm transition-opacity cursor-pointer"
            onClick={() => setShowProductModal(false)}
          />

          <div className="flex items-center justify-center min-h-screen p-4">
            {/* Modal Card */}
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800 overflow-hidden shadow-2xl w-full max-w-lg relative z-10 animate-scale-up p-6 sm:p-8 space-y-6">
              
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-zinc-850">
                <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Tag className="w-5 h-5 text-indigo-600" />
                  {editingProductId ? 'Edit Product Details' : 'Add New Catalog Product'}
                </h3>
                <button
                  onClick={() => setShowProductModal(false)}
                  className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-600 dark:hover:text-zinc-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleProductSubmit} className="space-y-4 text-xs sm:text-sm">
                
                {/* Title */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-p-title" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Product Title</label>
                  <input
                    id="modal-p-title"
                    type="text"
                    required
                    placeholder="e.g. AURA SoundMax Pro"
                    value={modalTitle}
                    onChange={(e) => setModalTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-101 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Category select dropdown */}
                  <div className="space-y-1.5">
                    <label htmlFor="modal-p-category" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Category</label>
                    <select
                      id="modal-p-category"
                      value={modalCategory}
                      onChange={(e) => setModalCategory(e.target.value)}
                      className="w-full px-3 py-2.5 text-xs bg-slate-101 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 font-bold"
                    >
                      <option value="Audio">Audio</option>
                      <option value="Home Decor">Home Decor</option>
                      <option value="Wearables">Wearables</option>
                      <option value="Accessories">Accessories</option>
                      <option value="Power & Chargers">Power & Chargers</option>
                    </select>
                  </div>

                  {/* Price */}
                  <div className="space-y-1.5">
                    <label htmlFor="modal-p-price" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Price ($ USD)</label>
                    <input
                      id="modal-p-price"
                      type="number"
                      step="0.01"
                      required
                      placeholder="e.g. 199.99"
                      value={modalPrice}
                      onChange={(e) => setModalPrice(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-101 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Stock count */}
                  <div className="space-y-1.5">
                    <label htmlFor="modal-p-stock" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Inventory Stock</label>
                    <input
                      id="modal-p-stock"
                      type="number"
                      required
                      placeholder="e.g. 50"
                      value={modalStock}
                      onChange={(e) => setModalStock(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-101 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>

                  {/* Image Url */}
                  <div className="space-y-1.5">
                    <label htmlFor="modal-p-image" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Photo URL (Optional)</label>
                    <input
                      id="modal-p-image"
                      type="url"
                      placeholder="Unsplash hotlink path"
                      value={modalImage}
                      onChange={(e) => setModalImage(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-101 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-1.5">
                  <label htmlFor="modal-p-desc" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Description specs</label>
                  <textarea
                    id="modal-p-desc"
                    rows="4"
                    placeholder="Provide technical specifications and design features..."
                    value={modalDescription}
                    onChange={(e) => setModalDescription(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-101 dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 resize-none"
                  />
                </div>

                {/* Modal actions footer */}
                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-zinc-850">
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    className="px-5 py-2.5 rounded-xl border border-slate-205 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-850 text-xs font-bold text-slate-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md hover:scale-102 transition-transform"
                  >
                    {editingProductId ? 'Save Product Details' : 'Publish Product'}
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      )}

      {/* 5. ADMIN ORDER DETAILS INSPECTOR MODAL/DRAWER */}
      {selectedAdminOrder && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/60 dark:bg-black/75 backdrop-blur-sm transition-opacity cursor-pointer"
            onClick={() => setSelectedAdminOrder(null)}
          />

          <div className="flex items-center justify-center min-h-screen p-4">
            <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-slate-200 dark:border-zinc-800/80 overflow-hidden shadow-2xl w-full max-w-4xl relative z-10 animate-scale-up p-6 sm:p-8">
              
              {/* Header */}
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-zinc-850 mb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400">Order Dispatch Inspector</span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white mt-0.5 flex items-center gap-2">
                    Order #{selectedAdminOrder.id}
                    <span className={`px-2.5 py-0.5 rounded-full text-[9px] uppercase tracking-wider font-extrabold font-mono ${
                      inspectorStatus === 'Processing' ? 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-450 border border-blue-200 dark:border-blue-900/30' :
                      inspectorStatus === 'Shipped' ? 'bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-900/30' :
                      inspectorStatus === 'Out for Delivery' ? 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-450 border border-amber-200 dark:border-amber-900/30' :
                      'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/30'
                    }`}>
                      {inspectorStatus}
                    </span>
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedAdminOrder(null)}
                  className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-400 hover:text-slate-650 dark:hover:text-zinc-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Grid panel */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-xs sm:text-sm">
                
                {/* Left Panel: Invoice details & destination */}
                <div className="space-y-6">
                  
                  {/* Shipping address & customer profile */}
                  <div className="bg-slate-50/50 dark:bg-zinc-950/40 p-5 rounded-2xl border border-slate-100 dark:border-zinc-850">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-450 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                      Recipient & Destination
                    </h4>
                    <div className="space-y-2 text-slate-600 dark:text-zinc-350">
                      <p className="font-bold text-slate-800 dark:text-white text-sm">{selectedAdminOrder.customerDetails.name}</p>
                      <p className="leading-relaxed font-medium">{selectedAdminOrder.customerDetails.address}</p>
                      <div className="grid grid-cols-2 gap-2 pt-2.5 border-t border-slate-100 dark:border-zinc-850/50 text-[11px] font-medium">
                        <div>
                          <span className="text-[9px] uppercase font-bold text-slate-400 dark:text-zinc-550 block">Phone</span>
                          <span className="font-semibold text-slate-800 dark:text-zinc-200">{selectedAdminOrder.customerDetails.phone || 'N/A'}</span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-bold text-slate-400 dark:text-zinc-550 block">Email</span>
                          <span className="font-semibold text-slate-800 dark:text-zinc-200 truncate block">{selectedAdminOrder.customerDetails.email}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Items Invoice list */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-455 dark:text-zinc-500 flex items-center gap-1.5">
                      <PackageOpen className="w-3.5 h-3.5 text-indigo-500" />
                      Ordered Items List
                    </h4>
                    <div className="max-h-48 overflow-y-auto divide-y divide-slate-100 dark:divide-zinc-850 border border-slate-100 dark:border-zinc-850 rounded-2xl p-3 bg-white dark:bg-zinc-900/50">
                      {selectedAdminOrder.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2.5 first:pt-0 last:pb-0">
                          <div className="flex items-center gap-3 min-w-0">
                            <img 
                              src={item.image} 
                              alt={item.title} 
                              className="w-10 h-10 rounded-lg object-cover border dark:border-zinc-800 shrink-0" 
                            />
                            <div className="min-w-0">
                              <h5 className="font-bold text-slate-800 dark:text-white truncate text-xs">{item.title}</h5>
                              <p className="text-[10px] text-slate-400 dark:text-zinc-500 mt-0.5 font-mono">${item.price.toFixed(2)} x {item.quantity}</p>
                            </div>
                          </div>
                          <span className="font-bold text-slate-900 dark:text-white text-xs shrink-0 font-mono">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Invoice bill calculations */}
                  <div className="pt-4 border-t border-slate-100 dark:border-zinc-850 text-xs font-semibold text-slate-500 dark:text-zinc-400 space-y-2">
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1"><CreditCard className="w-3.5 h-3.5 text-slate-400" /> Payment: {selectedAdminOrder.paymentMethod}</span>
                      <span className="text-slate-850 dark:text-zinc-200 font-mono">
                        Subtotal: ${selectedAdminOrder.items.reduce((sum, i) => sum + (i.price * i.quantity), 0).toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Cost</span>
                      <span className="text-slate-800 dark:text-zinc-250 font-mono">
                        {selectedAdminOrder.totalPrice >= 150 ? 'FREE' : '$15.00'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-slate-900 dark:text-white pt-2.5 border-t border-dashed border-slate-200 dark:border-zinc-800">
                      <span className="font-bold text-sm">Total Invoice</span>
                      <span className="text-base font-black font-mono">${selectedAdminOrder.totalPrice.toFixed(2)}</span>
                    </div>
                  </div>

                </div>

                {/* Right Panel: Stepper, Checklist, Carrier Details */}
                <div className="space-y-6">
                  
                  {/* Status update dispatcher selector */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-indigo-500" /> Update Dispatch Status
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {['Processing', 'Shipped', 'Out for Delivery', 'Delivered'].map(status => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setInspectorStatus(status)}
                          className={`px-3 py-2.5 rounded-xl border text-[10px] font-bold uppercase tracking-wider text-center transition-all ${
                            inspectorStatus === status
                              ? 'bg-slate-900 dark:bg-zinc-800 text-white border-transparent shadow-sm'
                              : 'bg-slate-50/50 dark:bg-zinc-950/20 text-slate-550 dark:text-zinc-400 border-slate-100 dark:border-zinc-850 hover:bg-slate-100/50'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive checklist verification tasks */}
                  <div className="bg-slate-50/50 dark:bg-zinc-950/40 p-5 rounded-2xl border border-slate-100 dark:border-zinc-850 space-y-3">
                    <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-400 flex items-center gap-1.5">
                      <ClipboardCheck className="w-3.5 h-3.5 text-indigo-500" />
                      Fulfillment Packing Checklist
                    </h4>
                    
                    <div className="space-y-2">
                      {[
                        { key: 'verified', label: 'Inventory Stock Verified & Allocated' },
                        { key: 'qc', label: 'Quality Control Inspection Passed' },
                        { key: 'packaging', label: 'Premium Wrapping & Box Sealed' },
                        { key: 'label', label: 'Courier Shipping Label Printed' }
                      ].map(item => (
                        <label 
                          key={item.key} 
                          className="flex items-center gap-3 p-2 bg-white dark:bg-zinc-900 rounded-xl border border-slate-100 dark:border-zinc-850 cursor-pointer select-none hover:bg-slate-50/50 dark:hover:bg-zinc-850/40 transition-colors"
                        >
                          <input 
                            type="checkbox"
                            checked={fulfillmentChecklist[item.key]}
                            onChange={(e) => setFulfillmentChecklist(prev => ({ ...prev, [item.key]: e.target.checked }))}
                            className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-slate-300 dark:border-zinc-700 bg-transparent cursor-pointer"
                          />
                          <span className={`text-[11px] font-semibold transition-colors ${
                            fulfillmentChecklist[item.key] ? 'text-slate-800 dark:text-zinc-100' : 'text-slate-450 dark:text-zinc-500'
                          }`}>
                            {item.label}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Carrier Information Form */}
                  <div className="space-y-4">
                    
                    {/* Carrier Tracking ID */}
                    <div className="space-y-1.5">
                      <label htmlFor="carrier-tracking" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-indigo-500" /> Courier Tracking ID
                      </label>
                      <input 
                        id="carrier-tracking"
                        type="text"
                        placeholder="e.g. TRK789234810"
                        value={carrierTrackingId}
                        onChange={(e) => setCarrierTrackingId(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-100 focus:bg-white dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 font-mono transition-all duration-300"
                      />
                    </div>

                    {/* Internal Notes */}
                    <div className="space-y-1.5">
                      <label htmlFor="admin-notes" className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Internal Dispatch Notes</label>
                      <textarea
                        id="admin-notes"
                        rows="3"
                        placeholder="Add delivery instructions, courier information, or delay updates..."
                        value={adminNotes}
                        onChange={(e) => setAdminNotes(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-100 focus:bg-white dark:bg-zinc-950 border border-transparent focus:border-indigo-500/50 rounded-xl outline-none text-slate-850 dark:text-zinc-200 resize-none transition-all duration-300"
                      />
                    </div>

                  </div>

                  {/* Action buttons footer */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-zinc-850">
                    <button
                      type="button"
                      onClick={() => setSelectedAdminOrder(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-850 text-xs font-bold text-slate-500 dark:text-zinc-400 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleInspectorSave}
                      disabled={isSavingInspector}
                      className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md hover:scale-102 transition-transform disabled:opacity-50"
                    >
                      {isSavingInspector ? 'Saving Records...' : 'Save Dispatch Records'}
                    </button>
                  </div>

                </div>

              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
