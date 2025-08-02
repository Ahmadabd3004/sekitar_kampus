const express = require("express");
const router = express.Router();
const serviceTypeController = require("../controllers/serviceTypeController");
const authMiddleware = require("../middleware/authMiddleware");

// Middleware untuk memeriksa apakah user adalah 'admin'
const isAdmin = (req, res, next) => {
  // Kita asumsikan role admin sudah ada di seeder/database
  if (req.user.role !== "admin") {
    return res
      .status(403)
      .json({ message: "Akses ditolak. Hanya untuk Admin." });
  }
  next();
};

// Rute untuk GET (Publik) dan POST (Admin)
router
  .route("/")
  .get(serviceTypeController.getAllServiceTypes)
  .post(authMiddleware, isAdmin, serviceTypeController.createServiceType);

// Rute untuk GET by ID (Publik), PUT (Admin), dan DELETE (Admin)
router
  .route("/:id")
  .get(serviceTypeController.getServiceTypeById)
  .put(authMiddleware, isAdmin, serviceTypeController.updateServiceType)
  .delete(authMiddleware, isAdmin, serviceTypeController.deleteServiceType);

module.exports = router;
