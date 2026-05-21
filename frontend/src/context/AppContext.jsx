import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const API_BASE_URL = 'http://localhost:5000/api';

export const AppProvider = ({ children }) => {
  // Page Routing & Navigation
  const [activePage, setActivePage] = useState('home'); // home, shop, product-details, checkout, orders, admin, login
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [adminActiveTab, setAdminActiveTab] = useState('overview'); // overview, inventory, orders, customers

  // Authentication State
  const [currentUser, setCurrentUser] = useState(() => {
    const savedUser = localStorage.getItem('aura-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const isLoggedIn = !!currentUser;
  const isAdminMode = currentUser?.role === 'admin';

  // App Theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('aura-theme') || 'light';
  });

  // Global Lists
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [loadingCustomers, setLoadingCustomers] = useState(false);

  // Shopping Cart & Wishlist
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('aura-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [wishlist, setWishlist] = useState(() => {
    const savedWish = localStorage.getItem('aura-wishlist');
    return savedWish ? JSON.parse(savedWish) : [];
  });

  // Toast Notifications
  const [toasts, setToasts] = useState([]);

  // Fetch Products on Mount
  const fetchProducts = async (filters = {}) => {
    setLoadingProducts(true);
    try {
      let url = `${API_BASE_URL}/products`;
      const queryParams = [];
      if (filters.category && filters.category !== 'All') {
        queryParams.push(`category=${encodeURIComponent(filters.category)}`);
      }
      if (filters.search) {
        queryParams.push(`search=${encodeURIComponent(filters.search)}`);
      }
      if (filters.sort) {
        queryParams.push(`sort=${encodeURIComponent(filters.sort)}`);
      }
      if (queryParams.length > 0) {
        url += `?${queryParams.join('&')}`;
      }

      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setProducts(data);
      } else {
        addToast(data.message || 'Failed to fetch products', 'error');
      }
    } catch (err) {
      console.error(err);
      addToast('Backend server not connected. Double-check backend server status.', 'error');
    } finally {
      setLoadingProducts(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Fetch Orders (primarily for Admin & History)
  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      let url = `${API_BASE_URL}/orders`;
      if (currentUser && currentUser.role !== 'admin') {
        url += `?userId=${currentUser.id}`;
      }
      const res = await fetch(url);
      const data = await res.json();
      if (res.ok) {
        setOrders(data);
      } else {
        addToast(data.message || 'Failed to fetch orders', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchCustomers = async () => {
    if (!currentUser || currentUser.role !== 'admin') return;
    setLoadingCustomers(true);
    try {
      const res = await fetch(`${API_BASE_URL}/auth/users`);
      const data = await res.json();
      if (res.ok) {
        setCustomers(data);
      } else {
        addToast(data.message || 'Failed to fetch customers', 'error');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingCustomers(false);
    }
  };

  useEffect(() => {
    if (activePage === 'orders' || (currentUser && activePage === 'admin')) {
      fetchOrders();
    }
    if (activePage === 'admin' && currentUser?.role === 'admin') {
      fetchCustomers();
    }
  }, [currentUser, activePage]);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('aura-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura-wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aura-theme', theme);
    const body = document.body;
    if (theme === 'dark') {
      body.classList.add('dark');
    } else {
      body.classList.remove('dark');
    }
  }, [theme]);

  // Toast Helpers
  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Cart operations
  const addToCart = (product, quantity = 1) => {
    setIsCartOpen(true);
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        // Check stock limit
        if (existing.quantity + quantity > product.stock) {
          addToast(`Only ${product.stock} items available in stock.`, 'error');
          return prev;
        }
        addToast(`Updated ${product.title} quantity in cart!`);
        return prev.map(item => 
          item.productId === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      if (quantity > product.stock) {
        addToast(`Only ${product.stock} items available in stock.`, 'error');
        return prev;
      }
      addToast(`Added ${product.title} to cart!`);
      return [...prev, { productId: product.id, product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart(prev => {
      const item = prev.find(i => i.productId === productId);
      if (item) {
        addToast(`Removed ${item.product.title} from cart.`, 'info');
      }
      return prev.filter(i => i.productId !== productId);
    });
  };

  const updateCartQuantity = (productId, quantity, maxStock) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    if (quantity > maxStock) {
      addToast(`Cannot exceed available stock of ${maxStock}`, 'error');
      return;
    }
    setCart(prev => 
      prev.map(item => 
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  // Wishlist operations
  const toggleWishlist = (productId) => {
    const p = products.find(prod => prod.id === productId);
    setWishlist(prev => {
      if (prev.includes(productId)) {
        addToast(`Removed ${p?.title || 'item'} from wishlist.`, 'info');
        return prev.filter(id => id !== productId);
      } else {
        addToast(`Added ${p?.title || 'item'} to wishlist!`);
        return [...prev, productId];
      }
    });
  };

  // Order Placement
  const placeOrder = async (customerDetails, paymentMethod) => {
    try {
      const itemsPayload = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      }));

      const res = await fetch(`${API_BASE_URL}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: itemsPayload,
          customerDetails,
          paymentMethod,
          userId: currentUser?.id || null
        })
      });

      const data = await res.json();
      if (res.ok) {
        addToast('Order placed successfully!', 'success');
        clearCart();
        fetchProducts(); // Refresh product stock listings
        setSelectedOrderId(data.id);
        setActivePage('order-tracking');
        return data;
      } else {
        addToast(data.message || 'Failed to place order', 'error');
        return null;
      }
    } catch (err) {
      console.error(err);
      addToast('Connection failed during order placement.', 'error');
      return null;
    }
  };

  // Admin Actions
  const addProduct = async (productData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      const data = await res.json();
      if (res.ok) {
        addToast(`Product "${data.title}" added to catalog!`);
        fetchProducts();
        return true;
      } else {
        addToast(data.message || 'Failed to add product', 'error');
        return false;
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return false;
    }
  };

  const updateProduct = async (productId, productData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData)
      });
      const data = await res.json();
      if (res.ok) {
        addToast(`Product "${data.title}" updated!`);
        fetchProducts();
        return true;
      } else {
        addToast(data.message || 'Failed to update product', 'error');
        return false;
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return false;
    }
  };

  const deleteProduct = async (productId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${productId}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (res.ok) {
        addToast('Product successfully deleted.', 'info');
        fetchProducts();
        return true;
      } else {
        addToast(data.message || 'Failed to delete product', 'error');
        return false;
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return false;
    }
  };

  const updateOrderStatus = async (orderId, status, trackingId = undefined, notes = undefined, checklist = undefined) => {
    try {
      const payload = {};
      if (status !== undefined) payload.status = status;
      if (trackingId !== undefined) payload.trackingId = trackingId;
      if (notes !== undefined) payload.notes = notes;
      if (checklist !== undefined) payload.checklist = checklist;

      const res = await fetch(`${API_BASE_URL}/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (res.ok) {
        addToast(`Order updated successfully!`, 'success');
        fetchOrders();
        return true;
      } else {
        addToast(data.message || 'Failed to update order', 'error');
        return false;
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return false;
    }
  };

  const addReview = async (productId, reviewData) => {
    try {
      const res = await fetch(`${API_BASE_URL}/products/${productId}/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewData)
      });
      const data = await res.json();
      if (res.ok) {
        addToast('Review submitted successfully!');
        fetchProducts(); // Refresh list to update ratings
        return true;
      } else {
        addToast(data.message || 'Failed to add review', 'error');
        return false;
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return false;
    }
  };

  // Authentication Actions
  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentUser(data);
        localStorage.setItem('aura-user', JSON.stringify(data));
        addToast(`Welcome back, ${data.name}!`, 'success');
        if (data.role === 'admin') {
          setActivePage('admin');
        } else {
          setActivePage('home');
        }
        return { success: true, user: data };
      } else {
        addToast(data.message || 'Login failed', 'error');
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const register = async (name, email, password) => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentUser(data);
        localStorage.setItem('aura-user', JSON.stringify(data));
        addToast(`Account created! Welcome, ${data.name}!`, 'success');
        setActivePage('home');
        return { success: true, user: data };
      } else {
        addToast(data.message || 'Registration failed', 'error');
        return { success: false, message: data.message };
      }
    } catch (err) {
      console.error(err);
      addToast('Server connection failed.', 'error');
      return { success: false, message: 'Server connection failed.' };
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('aura-user');
    addToast('You have been logged out.', 'info');
    setActivePage('home');
  };

  // Cart total calculations
  const cartSubtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const cartTotalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppContext.Provider value={{
      API_BASE_URL,
      activePage,
      setActivePage,
      selectedProductId,
      setSelectedProductId,
      selectedOrderId,
      setSelectedOrderId,
      adminActiveTab,
      setAdminActiveTab,
      isAdminMode,
      currentUser,
      isLoggedIn,
      login,
      register,
      logout,
      theme,
      setTheme,
      products,
      orders,
      customers,
      loadingProducts,
      loadingOrders,
      loadingCustomers,
      fetchProducts,
      fetchOrders,
      fetchCustomers,
      isCartOpen,
      setIsCartOpen,
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateCartQuantity,
      clearCart,
      toggleWishlist,
      placeOrder,
      toasts,
      addToast,
      removeToast,
      addProduct,
      updateProduct,
      deleteProduct,
      updateOrderStatus,
      addReview,
      cartSubtotal,
      cartTotalItems
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
