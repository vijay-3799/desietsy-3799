import express from 'express';
import { getMyOrders ,createOrder} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js'; // middleware to verify JWT

const router = express.Router();

router.get('/myorders', protect, getMyOrders); // Only returns orders of logged-in user

export default router;

router.post('/', protect, createOrder); // POST /api/orders