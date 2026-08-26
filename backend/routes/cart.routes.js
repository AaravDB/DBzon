const express = require("express");
const router = express.Router();
const {
  addToCart,
  getCart,
  removeFromCart,
  updateQty
} = require("../controllers/cart.controller");

const { auth,isUser } = require("../middleware/auth");

router.post("/add", auth, isUser, addToCart);
router.get("/", auth, isUser, getCart);
router.post("/update", auth, isUser, updateQty);
router.post("/remove", auth, isUser, removeFromCart);

module.exports = router;
