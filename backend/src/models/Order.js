import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true },
    qty: { type: Number, required: true, min: 1 },
    priceUSD: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    customer_name: { type: String, required: true, trim: true, maxlength: 120 },
    email: { type: String, trim: true, lowercase: true, default: null },
    phone: { type: String, required: true, trim: true, match: /^[0-9]{10}$/ },
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    pincode: { type: String, required: true, trim: true, match: /^[0-9]{6}$/ },
    payment_method: {
      type: String,
      required: true,
      enum: ['cash', 'card', 'upi'],
      lowercase: true,
    },
    payment_status: {
      type: String,
      default: 'pending',
      lowercase: true,
    },
    order_total: { type: Number, required: true, min: 0 },
    items: { type: [orderItemSchema], required: true },
  },
  {
    timestamps: true,
    collection: 'orders',
  }
);

orderSchema.index({ phone: 1 });
orderSchema.index({ createdAt: -1 });

const Order = mongoose.model('Order', orderSchema);

export default Order;
