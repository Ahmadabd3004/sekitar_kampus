const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1]; // "Bearer TOKEN"
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, "your_jwt_secret_key"); // Gunakan secret key yang sama
    req.user = decoded; // Simpan data user (id, role) dari token ke request
    next();
  } catch (error) {
    res.status(401).json({ message: "Authentication failed" });
  }
};
