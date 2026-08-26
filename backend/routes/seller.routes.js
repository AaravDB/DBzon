const express = require("express");
const router = express.Router();

const {
  createProduct,
  getMyProducts,
  updateProduct,
  deleteProduct
} = require("../controllers/seller.controller");

const { auth, isSeller } = require("../middleware/auth");

router.post("/products", auth, isSeller, createProduct);
router.get("/products", auth, isSeller, getMyProducts);
router.put("/products/:id", auth, isSeller, updateProduct);
router.delete("/products/:id", auth, isSeller, deleteProduct);

module.exports = router;
