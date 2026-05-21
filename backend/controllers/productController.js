import { db } from '../config/db.js';

export const getProducts = (req, res) => {
  try {
    let products = db.products.find();
    const { category, search, sort } = req.query;

    // Filter by Category
    if (category && category !== 'All') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    // Filter by Search Query
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Sort Results
    if (sort) {
      if (sort === 'price_asc') {
        products.sort((a, b) => a.price - b.price);
      } else if (sort === 'price_desc') {
        products.sort((a, b) => b.price - a.price);
      } else if (sort === 'rating_desc') {
        products.sort((a, b) => b.rating - a.rating);
      }
    }

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving products', error: err.message });
  }
};

export const getProductById = (req, res) => {
  try {
    const product = db.products.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    
    // Attach reviews
    const reviews = db.reviews.findByProductId(req.params.id);
    res.json({ ...product, reviews });
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving product', error: err.message });
  }
};

export const createProduct = (req, res) => {
  try {
    const { title, description, category, price, stock, image } = req.body;
    
    if (!title || !price || !category) {
      return res.status(400).json({ message: 'Title, category, and price are required' });
    }

    const newProduct = db.products.insertOne({
      title,
      description: description || '',
      category,
      price: parseFloat(price),
      stock: parseInt(stock) || 0,
      image: image || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=80',
      rating: 5.0
    });

    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: 'Error creating product', error: err.message });
  }
};

export const updateProduct = (req, res) => {
  try {
    const { id } = req.params;
    const updated = db.products.updateOne(id, req.body);
    if (!updated) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Error updating product', error: err.message });
  }
};

export const deleteProduct = (req, res) => {
  try {
    const { id } = req.params;
    const success = db.products.deleteOne(id);
    if (!success) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json({ message: 'Product deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Error deleting product', error: err.message });
  }
};

export const addProductReview = (req, res) => {
  try {
    const productId = req.params.id;
    const { rating, comment, name } = req.body;

    if (!rating || !comment || !name) {
      return res.status(400).json({ message: 'Rating, comment, and reviewer name are required' });
    }

    const product = db.products.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const newReview = db.reviews.insertOne({
      productId,
      name,
      rating: parseFloat(rating),
      comment
    });

    res.status(201).json(newReview);
  } catch (err) {
    res.status(500).json({ message: 'Error adding review', error: err.message });
  }
};
