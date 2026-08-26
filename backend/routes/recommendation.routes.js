const express = require("express");
const router = express.Router();

const { getCartRecommendations } = require("../controllers/recommendation.controller");
const { auth, isUser } = require("../middleware/auth");

router.post("/cart", auth, isUser, getCartRecommendations);

module.exports = router;


