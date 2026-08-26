

const express = require("express");
const router = express.Router();
const { placeOrder,getMyOrders } = require("../controllers/order.controller");
const { auth } = require("../middleware/auth");

router.post("/checkout", auth, placeOrder);
router.get("/my", auth, getMyOrders);

module.exports = router;

