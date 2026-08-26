const Product = require("../models/product");

// GET all products
exports.getAllProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// SEARCH products
exports.searchProducts = async (req, res) => {
  const q = req.query.q || "";
  const products = await Product.find({
    $or: [
      { name: { $regex: q, $options: "i" } },
      { category: { $regex: q, $options: "i" } }
    ]
  });
  res.json(products);
};
