const Order = require("../models/order");
const Product = require("../models/product");

const getCartRecommendations = async (req, res) => {
  const { productIds } = req.body;

  if (!productIds || productIds.length === 0) {
    return res.json([]);
  }

  const cartSet = new Set(productIds.map(id => id.toString()));

  const orders = await Order.find({
    products: { $in: productIds }
  });

  const freq = {};

  orders.forEach(order => {
    order.products.forEach(p => {
      const pid = p.toString();
      if (!cartSet.has(pid)) {
        freq[pid] = (freq[pid] || 0) + 1;
      }
    });
  });



  const topIds = Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([id]) => id);

  if (topIds.length === 0) {
    return res.json([]);
  }

  const products = await Product.find({
    _id: { $in: topIds }
  });

  res.json(products);
};

module.exports = { getCartRecommendations };