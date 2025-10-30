const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const MenuItem = require('../models/MenuItem');
const { authenticateAdmin } = require('../middleware/auth');

// GET /api/orders/:id - Get order status and summary
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching order', error: error.message });
  }
});

// GET /api/orders - Get all orders (admin only)
router.get('/', authenticateAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching orders', error: error.message });
  }
});

// PUT /api/orders/:id - Update order status (admin only)
router.put('/:id', authenticateAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    
    // Validate status
    const validStatuses = ['Placed', 'Preparing', 'Completed', 'Cancelled'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }
    
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }
    
    res.json({ message: 'Order status updated successfully', order });
  } catch (error) {
    res.status(500).json({ message: 'Error updating order', error: error.message });
  }
});

// POST /api/orders - Create a new order
router.post('/', async (req, res) => {
  try {
    const { items, mode, tableNumber, address, notes } = req.body;
    
    // Validate required fields based on mode
    if (mode === 'Dine-In' && (!tableNumber || tableNumber <= 0)) {
      return res.status(400).json({ message: 'Table number is required for Dine-In orders' });
    }
    
    if (mode === 'Takeaway' && (!address || !address.name || !address.phone || !address.line1 || !address.city || !address.pincode)) {
      return res.status(400).json({ message: 'Complete address is required for Takeaway orders' });
    }
    
    // Calculate order totals
    let subtotal = 0;
    const orderItems = [];
    
    // Validate items and calculate subtotal
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menuItem);
      if (!menuItem) {
        return res.status(400).json({ message: `Menu item with ID ${item.menuItem} not found` });
      }
      
      const itemTotal = menuItem.price * item.qty;
      subtotal += itemTotal;
      
      orderItems.push({
        menuItem: menuItem._id,
        name: menuItem.name,
        price: menuItem.price,
        qty: item.qty
      });
    }
    
    // Calculate tax (10% for example)
    const taxRate = 0.10;
    const tax = parseFloat((subtotal * taxRate).toFixed(2));
    const total = parseFloat((subtotal + tax).toFixed(2));
    
    // Create order object
    const orderData = {
      items: orderItems,
      subtotal,
      tax,
      total,
      mode,
      notes
    };
    
    // Add mode-specific fields
    if (mode === 'Dine-In') {
      orderData.tableNumber = tableNumber;
    } else if (mode === 'Takeaway') {
      orderData.address = address;
    }
    
    // Create and save order
    const order = new Order(orderData);
    await order.save();
    
    res.status(201).json({
      message: 'Order created successfully',
      orderId: order._id,
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating order', error: error.message });
  }
});

module.exports = router;