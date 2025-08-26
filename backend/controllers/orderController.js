// controllers/orderController.js
import Order from '../models/Order.js';

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id; // This should come from JWT middleware
    const orders = await Order.find({ user: req.user.id }).populate('products.product');
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" });
  }
};
export const createOrder = async (req, res) => {
  try {
    const { products, paymentInfo } = req.body;
    const userId = req.user.id;

    const order = new Order({
      user: userId,
      products,
      paymentInfo,
    });

    await order.save();

    res.status(201).json({ message: 'Order created successfully', order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Error creating order' });
  }
};