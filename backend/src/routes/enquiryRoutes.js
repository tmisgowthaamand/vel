import express from 'express';
import {
  getAllEnquiries,
  getEnquiryById,
  createEnquiry,
  deleteEnquiry,
} from '../controllers/enquiryController.js';

const router = express.Router();

router.route('/').get(getAllEnquiries).post(createEnquiry);
router.route('/:id').get(getEnquiryById).delete(deleteEnquiry);

export default router;
