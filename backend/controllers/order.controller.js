const Cart = require("../models/cart");
const Order = require("../models/order");
const Product = require("../models/product");

exports.placeOrder = async (req, res) => {
  if (req.user.role === "SELLER") {
    return res.status(403).json({
      msg: "Sellers cannot place orders. Please use a user account."
    });
  }
  
  const userId = req.user.id;

  const cart = await Cart.findOne({ userId }).populate("items.productId");
  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ msg: "Cart is empty" });
  }

  // 1️⃣ Check inventory
  for (let item of cart.items) {
    if (item.productId.inventory < item.qty) {
      return res.status(400).json({
        msg: `Insufficient stock for ${item.productId.name}`
      });
    }
  }

  // 2️⃣ Reduce inventory
  for (let item of cart.items) {
    await Product.findByIdAndUpdate(
      item.productId._id,
      { $inc: { inventory: -item.qty } }
    );
  }

  // 3️⃣ Create order
  const order = await Order.create({
    userId,
    products: cart.items.map(item => item.productId._id)
  });

  // 4️⃣ Clear cart
  cart.items = [];
  await cart.save();

  res.json({
    msg: "Order placed successfully",
    order
  });
};

exports.getMyOrders = async (req, res) => {
  const userId = req.user.id;

  const orders = await Order.find({ userId })
    .populate("products", "name price")
    .sort({ createdAt: -1 });

  res.json(orders);
};
