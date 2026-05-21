import fs from 'fs';
import path from 'path';

const DATA_DIR = path.resolve('data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Ensure database files exist and are seeded
export const initDB = () => {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  // Initialize reviews file
  if (!fs.existsSync(REVIEWS_FILE)) {
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify([], null, 2));
  }

  // Initialize orders file
  if (!fs.existsSync(ORDERS_FILE)) {
    fs.writeFileSync(ORDERS_FILE, JSON.stringify([], null, 2));
  }

  // Initialize users file with seed data
  if (!fs.existsSync(USERS_FILE) || fs.readFileSync(USERS_FILE, 'utf-8').trim() === '' || JSON.parse(fs.readFileSync(USERS_FILE, 'utf-8')).length === 0) {
    const seedUsers = [
      {
        id: "user-1",
        name: "AURA Admin",
        email: "admin@aura.com",
        password: "admin123", // Simple plain-text password for demo purposes
        role: "admin",
        createdAt: new Date().toISOString()
      },
      {
        id: "user-2",
        name: "Jane Doe",
        email: "customer@aura.com",
        password: "customer123",
        role: "customer",
        createdAt: new Date().toISOString()
      }
    ];
    fs.writeFileSync(USERS_FILE, JSON.stringify(seedUsers, null, 2));
  }

  // Initialize products file with seed data
  if (!fs.existsSync(PRODUCTS_FILE) || fs.readFileSync(PRODUCTS_FILE, 'utf-8').trim() === '' || JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf-8')).length === 0) {
    const seedProducts = [
      {
        id: "prod-1",
        title: "AURA SoundMax Pro",
        description: "Experience premium sound quality with active noise cancelling, plush memory foam earcups, and 40-hour battery life. Perfectly balanced acoustic profile tuned for modern listeners.",
        category: "Audio",
        price: 299.99,
        stock: 45,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        rating: 4.8,
        featured: true,
        trending: true,
        newArrival: false,
        bestSeller: true
      },
      {
        id: "prod-2",
        title: "AURA GlowSphere Lamp",
        description: "Transform your living space with this smart ambient spherical lamp. Features voice sync, customizable HSL color wheels, and circadian rhythm sleep aid modes.",
        category: "Home Decor",
        price: 79.99,
        stock: 120,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=80",
        rating: 4.5,
        featured: true,
        trending: true,
        newArrival: true,
        bestSeller: false
      },
      {
        id: "prod-3",
        title: "AURA Chrono X Smartwatch",
        description: "Sleek titanium smart wearable with always-on OLED screen, heart-rate tracking, blood oxygen levels, and multi-sport workout coaching. Up to 10 days of continuous power.",
        category: "Wearables",
        price: 199.99,
        stock: 60,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        rating: 4.7,
        featured: true,
        trending: false,
        newArrival: false,
        bestSeller: true
      },
      {
        id: "prod-4",
        title: "AURA ClickMech Keyboard",
        description: "A typist's dream: hot-swappable mechanical key switches set in a premium solid American walnut casing. Features custom keycaps and dynamic warm-white ambient backlighting.",
        category: "Accessories",
        price: 149.99,
        stock: 25,
        image: "https://images.unsplash.com/photo-1618384887929-16ec33faf9c1?w=800&auto=format&fit=crop&q=80",
        rating: 4.9,
        featured: true,
        trending: true,
        newArrival: true,
        bestSeller: true
      },
      {
        id: "prod-5",
        title: "AURA ChargeDock Duo",
        description: "Minimalist dual wireless fast charger with high-grade frosted glass base and aluminum trimming. Delivers up to 15W of wireless charging speeds for two devices simultaneously.",
        category: "Power & Chargers",
        price: 59.99,
        stock: 80,
        image: "https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80",
        rating: 4.4,
        featured: false,
        trending: true,
        newArrival: true,
        bestSeller: false
      },
      {
        id: "prod-6",
        title: "AURA SoundBuds Air",
        description: "Pocket-sized true wireless earbuds with immersive spatial audio tracking, custom active noise cancelling profiles, and IPX7 sweatproof resistance.",
        category: "Audio",
        price: 129.99,
        stock: 90,
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        rating: 4.6,
        featured: false,
        trending: false,
        newArrival: true,
        bestSeller: false
      },
      {
        id: "prod-7",
        title: "AURA BeamProjector",
        description: "Ultra-short-throw 4K smart laser cinema projector. Delivers a cinematic 120-inch HDR display on any wall, with built-in Harman Kardon speakers and Google TV.",
        category: "Entertainment",
        price: 599.99,
        stock: 12,
        image: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&auto=format&fit=crop&q=80",
        rating: 4.8,
        featured: true,
        trending: false,
        newArrival: true,
        bestSeller: false
      },
      {
        id: "prod-8",
        title: "AURA ErgoDesk Merino Mat",
        description: "Crafted from 100% premium wool felt, this high-durability desk mat provides tactile comfort and optimal mouse tracking while structuring your home office workspace.",
        category: "Accessories",
        price: 49.99,
        stock: 150,
        image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80",
        rating: 4.6,
        featured: false,
        trending: true,
        newArrival: false,
        bestSeller: true
      }
    ];
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(seedProducts, null, 2));
  }
};

// Generic read helper
const readData = (filePath) => {
  try {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
};

// Generic write helper
const writeData = (filePath, data) => {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

// DB Queries
export const db = {
  products: {
    find: () => readData(PRODUCTS_FILE),
    findById: (id) => readData(PRODUCTS_FILE).find(p => p.id === id),
    insertOne: (product) => {
      const products = readData(PRODUCTS_FILE);
      const newProduct = { ...product, id: `prod-${Date.now()}` };
      products.push(newProduct);
      writeData(PRODUCTS_FILE, products);
      return newProduct;
    },
    updateOne: (id, updatedData) => {
      const products = readData(PRODUCTS_FILE);
      const idx = products.findIndex(p => p.id === id);
      if (idx === -1) return null;
      products[idx] = { ...products[idx], ...updatedData };
      writeData(PRODUCTS_FILE, products);
      return products[idx];
    },
    deleteOne: (id) => {
      const products = readData(PRODUCTS_FILE);
      const filtered = products.filter(p => p.id !== id);
      if (products.length === filtered.length) return false;
      writeData(PRODUCTS_FILE, filtered);
      return true;
    }
  },
  orders: {
    find: () => readData(ORDERS_FILE),
    findById: (id) => readData(ORDERS_FILE).find(o => o.id === id),
    insertOne: (order) => {
      const orders = readData(ORDERS_FILE);
      const newOrder = { 
        ...order, 
        id: `ord-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString()
      };
      orders.push(newOrder);
      writeData(ORDERS_FILE, orders);
      return newOrder;
    },
    updateOne: (id, updatedData) => {
      const orders = readData(ORDERS_FILE);
      const idx = orders.findIndex(o => o.id === id);
      if (idx === -1) return null;
      orders[idx] = { ...orders[idx], ...updatedData };
      writeData(ORDERS_FILE, orders);
      return orders[idx];
    }
  },
  reviews: {
    find: () => readData(REVIEWS_FILE),
    findByProductId: (productId) => readData(REVIEWS_FILE).filter(r => r.productId === productId),
    insertOne: (review) => {
      const reviews = readData(REVIEWS_FILE);
      const newReview = { 
        ...review, 
        id: `rev-${Date.now()}`,
        createdAt: new Date().toISOString()
      };
      reviews.push(newReview);
      writeData(REVIEWS_FILE, reviews);

      // Re-calculate product rating in background
      const productReviews = reviews.filter(r => r.productId === review.productId);
      const avgRating = parseFloat((productReviews.reduce((sum, r) => sum + r.rating, 0) / productReviews.length).toFixed(1));
      db.products.updateOne(review.productId, { rating: avgRating });

      return newReview;
    }
  },
  users: {
    find: () => readData(USERS_FILE),
    findById: (id) => readData(USERS_FILE).find(u => u.id === id),
    findByEmail: (email) => readData(USERS_FILE).find(u => u.email.toLowerCase() === email.toLowerCase()),
    insertOne: (user) => {
      const users = readData(USERS_FILE);
      const newUser = { 
        ...user, 
        id: `user-${Date.now()}`,
        role: user.role || 'customer',
        createdAt: new Date().toISOString()
      };
      users.push(newUser);
      writeData(USERS_FILE, users);
      return newUser;
    }
  }
};
