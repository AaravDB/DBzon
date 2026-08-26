const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
require("dotenv").config();

const app = express();
connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("E-commerce backend running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const productRoutes = require("./routes/product.routes");

app.use("/products", productRoutes);

const cartRoutes = require("./routes/cart.routes");

app.use("/cart", cartRoutes);


const orderRoutes = require("./routes/order.routes");

app.use("/orders", orderRoutes);

const authRoutes = require("./routes/auth.routes");

app.use("/auth", authRoutes);

const sellerRoutes = require("./routes/seller.routes");
app.use("/seller", sellerRoutes);

const recommendationRoutes = require("./routes/recommendation.routes");
app.use("/recommendations",recommendationRoutes);