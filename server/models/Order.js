const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  menuItem: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'MenuItem',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  qty: {
    type: Number,
    required: true,
    min: 1
  }
});

const addressSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    required: true
  },
  line1: {
    type: String,
    required: true
  },
  city: {
    type: String,
    required: true
  },
  pincode: {
    type: String,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  items: [orderItemSchema],
  subtotal: {
    type: Number,
    required: true
  },
  tax: {
    type: Number,
    required: true
  },
  total: {
    type: Number,
    required: true
  },
  mode: {
    type: String,
    required: true,
    enum: ['Dine-In', 'Takeaway']
  },
  tableNumber: {
    type: Number,
    min: 1
  },
  address: addressSchema,
  notes: {
    type: String
  },
  status: {
    type: String,
    enum: ['Placed', 'Preparing', 'Completed', 'Cancelled'],
    default: 'Placed'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);