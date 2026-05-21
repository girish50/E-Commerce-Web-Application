import { db } from '../config/db.js';

export const createOrder = (req, res) => {
  try {
    const { items, customerDetails, paymentMethod, userId } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    if (!customerDetails || !customerDetails.name || !customerDetails.email || !customerDetails.address) {
      return res.status(400).json({ message: 'Missing customer details (name, email, address)' });
    }

    // Process items, calculate total and check/deduct stock
    let totalPrice = 0;
    const orderItems = [];

    for (const item of items) {
      const product = db.products.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product not found: ${item.productId}` });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Insufficient stock for product ${product.title}. Only ${product.stock} left.` 
        });
      }

      // Deduct stock
      db.products.updateOne(product.id, { stock: product.stock - item.quantity });

      totalPrice += product.price * item.quantity;
      orderItems.push({
        productId: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        quantity: item.quantity
      });
    }

    // Create the order
    const newOrder = db.orders.insertOne({
      items: orderItems,
      totalPrice: parseFloat(totalPrice.toFixed(2)),
      customerDetails,
      paymentMethod: paymentMethod || 'Card',
      status: 'Processing', // Processing, Shipped, Out for Delivery, Delivered
      userId: userId || null // Bind order to user if logged in
    });

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ message: 'Error creating order', error: err.message });
  }
};

export const getOrders = (req, res) => {
  try {
    let orders = db.orders.find();
    
    // Filter by userId if present in query parameters
    if (req.query.userId) {
      orders = orders.filter(o => o.userId === req.query.userId);
    }

    // Sort orders by newest first
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving orders', error: err.message });
  }
};

export const getOrderById = (req, res) => {
  try {
    const order = db.orders.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving order', error: err.message });
  }
};
export const updateOrderStatus = (req, res) => {
  try {
    const { id } = req.params;
    const { status, trackingId, notes, checklist } = req.body;

    const updatePayload = {};

    if (status) {
      const validStatuses = ['Processing', 'Shipped', 'Out for Delivery', 'Delivered'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ message: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
      }
      updatePayload.status = status;
    }

    if (trackingId !== undefined) {
      updatePayload.trackingId = trackingId;
    }

    if (notes !== undefined) {
      updatePayload.notes = notes;
    }

    if (checklist !== undefined) {
      updatePayload.checklist = checklist;
    }

    const updatedOrder = db.orders.updateOne(id, updatePayload);
    if (!updatedOrder) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: 'Error updating order status', error: err.message });
  }
};
