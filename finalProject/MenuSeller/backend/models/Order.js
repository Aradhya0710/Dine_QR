const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  items: [
    {
      menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
      quantity: { type: Number, default: 1 },
    }
  ],
  status: { type: String, enum: ['pending', 'preparing', 'ready', 'completed'], default: 'pending' },
  total: { type: Number, required: true },
  customerName: { type: String },
  tableNumber: { type: String, required: true }, // Table number or identifier
  orderType: { type: String, enum: ['dine-in', 'takeaway', 'delivery'], default: 'dine-in' },
  deliveryAddress: { type: String }, // Delivery address for delivery orders
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Order', orderSchema); 