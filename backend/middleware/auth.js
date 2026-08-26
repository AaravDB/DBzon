const jwt = require("jsonwebtoken");

exports.auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

exports.isSeller = (req, res, next) => {
  if (req.user.role !== "SELLER") {
    return res.status(403).json({ msg: "Seller access only" });
  }
  next();
};

exports.isUser = (req, res, next) => {
  if (req.user.role !== "USER") {
    return res.status(403).json({ msg: "Users only" });
  }
  next();
};
