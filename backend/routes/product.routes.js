const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  searchProducts
} = require("../controllers/product.controller");

router.get("/", getAllProducts);
router.get("/search", searchProducts);

module.exports = router;
