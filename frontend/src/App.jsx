import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Checkout } from './pages/Checkout';
import { OrderHistory } from './pages/OrderHistory';
import { OrderTracking } from './pages/OrderTracking';
import { AdminDashboard } from './pages/AdminDashboard';
import { Auth } from './pages/Auth';
import { ArrowRight } from 'lucide-react';

function AppContent() {
  const { activePage, currentUser, setActivePage } = useApp();

  const renderPage = () => {
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'shop':
        return <Shop />;
      case 'product-details':
        return <ProductDetails />;
      case 'checkout':
        return <Checkout />;
      case 'orders':
        return <OrderHistory />;
      case 'order-tracking':
        return <OrderTracking />;
      case 'admin':
        return currentUser?.role === 'admin' ? <AdminDashboard /> : <Auth />;
      case 'login':
        return <Auth />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 dark:bg-zinc-950 text-slate-900 dark:text-zinc-50 transition-colors duration-300">
      {currentUser?.role === 'admin' && activePage !== 'admin' && (
        <div className="sticky top-0 z-50 bg-gradient-to-r from-zinc-950 via-slate-900 to-indigo-950 text-white text-[11px] font-semibold py-2.5 px-4 flex items-center justify-between border-b border-indigo-500/20 shadow-md">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
            </span>
            <span className="tracking-wide">
              🔒 <span className="font-bold text-violet-400">Admin Mode Active:</span> You are viewing the client storefront.
            </span>
          </div>
          <button
            onClick={() => setActivePage('admin')}
            className="flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-650 hover:to-violet-650 rounded-full text-[10px] font-bold text-white shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            <span>Back to Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
      <Navbar />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
