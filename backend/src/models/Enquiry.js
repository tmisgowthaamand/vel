import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 120 },
    company: { type: String, trim: true, default: null },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, required: true, trim: true },
    destination: { type: String, trim: true, default: null },
    product: { type: String, required: true, trim: true },
    qty: { type: String, required: true, trim: true },
    message: { type: String, trim: true, default: null },
  },
  {
    timestamps: true,
    collection: 'enquiries',
  }
);

enquirySchema.index({ createdAt: -1 });

const Enquiry = mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
