const Product = require("../models/product");

// CREATE product
exports.createProduct = async (req, res) => {
  const sellerId = req.user.id;
  const { name, category, price, inventory } = req.body;

  const product = await Product.create({
    name,
    category,
    price,
    inventory,
    sellerId
  });

  res.json(product);
};

// GET seller's products
exports.getMyProducts = async (req, res) => {
  const sellerId = req.user.id;
  const products = await Product.find({ sellerId });
  res.json(products);
};

// UPDATE product (price / inventory)
exports.updateProduct = async (req, res) => {
  const sellerId = req.user.id;
  const { id } = req.params;

  const product = await Product.findOneAndUpdate(
    { _id: id, sellerId },
    req.body,
    { new: true }
  );

  if (!product) {
    return res.status(404).json({ msg: "Product not found" });
  }

  res.json(product);
};

// DELETE product
exports.deleteProduct = async (req, res) => {
  const sellerId = req.user.id;
  const { id } = req.params;

  const product = await Product.findOneAndDelete({ _id: id, sellerId });

  if (!product) {
    return res.status(404).json({ msg: "Product not found" });
  }

  res.json({ msg: "Product deleted" });
};
