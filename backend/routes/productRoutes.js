const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');

// POST /api/products

router.post('/', protect, productController.createProduct);


// GET /api/products
router.get('/', productController.getAllProducts);

module.exports = router;
