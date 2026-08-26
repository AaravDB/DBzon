const Cart = require("../models/cart");

exports.addToCart = async (req, res) => {
  const userId = req.user.id;
  const { productId, qty } = req.body;

  let cart = await Cart.findOne({ userId });

  if (!cart) {
    cart = new Cart({
      userId,
      items: [{ productId, qty }]
    });
  } else {
    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex > -1) {
      cart.items[itemIndex].qty += qty;
    } else {
      cart.items.push({ productId, qty });
    }
  }

  await cart.save();
  res.json(cart);
};

exports.getCart = async (req, res) => {
  const userId = req.user.id;
  const cart = await Cart.findOne({ userId }).populate("items.productId");
  res.json(cart);
};

exports.removeFromCart = async (req, res) => {
  const userId = req.user.id;
  const { productId } = req.body;

  const cart = await Cart.findOne({ userId });
  cart.items = cart.items.filter(
    item => item.productId.toString() !== productId
  );

  await cart.save();
  res.json(cart);
};

exports.updateQty = async (req, res) => {
  const userId = req.user.id;
  const { productId, qty } = req.body;

  const cart = await Cart.findOne({ userId });
  const item = cart.items.find(
    item => item.productId.toString() === productId
  );

  if (item) item.qty = qty;

  await cart.save();
  res.json(cart);
};
