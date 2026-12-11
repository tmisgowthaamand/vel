import Enquiry from '../models/Enquiry.js';

export const getAllEnquiries = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));
    const skip = (page - 1) * limit;

    const [enquiries, total] = await Promise.all([
      Enquiry.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Enquiry.countDocuments({}),
    ]);

    res.status(200).json({
      success: true,
      count: enquiries.length,
      total,
      page,
      totalPages: Math.ceil(total / limit),
      data: enquiries,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching enquiries', error: error.message });
  }
};

export const getEnquiryById = async (req, res) => {
  try {
    const enquiry = await Enquiry.findById(req.params.id);
    if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.status(200).json({ success: true, data: enquiry });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error fetching enquiry', error: error.message });
  }
};

export const createEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.create(req.body);
    res.status(201).json({ success: true, message: 'Enquiry submitted successfully', data: enquiry });
  } catch (error) {
    res.status(400).json({ success: false, message: 'Error creating enquiry', error: error.message });
  }
};

export const deleteEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id);
    if (!enquiry) return res.status(404).json({ success: false, message: 'Enquiry not found' });
    res.status(200).json({ success: true, message: 'Enquiry deleted successfully', data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting enquiry', error: error.message });
  }
};
