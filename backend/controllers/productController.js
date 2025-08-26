const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    console.log("Authenticated user:", req.user); 
    const { title, description, price, image } = req.body;

    const newProduct = new Product({
      title,
      description,
      price,
      image,
      createdBy: req.user._id
    });

    await newProduct.save();
    res.status(201).json({ message: "Product added successfully", product: newProduct });
  } catch (error) {
    console.error("Product creation error:", error);
    res.status(500).json({ message: "Failed to add product" });
  }
};

exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};


