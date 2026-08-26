const mongoose = require("mongoose");
const Product = require("./models/product");
require("dotenv").config();

const products = [
  { name: "Wireless Mouse", category: "Electronics", price: 799 },
  { name: "Mechanical Keyboard", category: "Electronics", price: 2999 },
  { name: "Notebook", category: "Stationery", price: 99 },
  { name: "Water Bottle", category: "Accessories", price: 499 },
  { name: "Backpack", category: "Accessories", price: 1999 }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Products seeded");
  process.exit();
})();
