const express = require("express");
const router = express.Router();
const serviceController = require("../controllers/serviceController");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// Middleware untuk memeriksa apakah user adalah 'jasa'
const isJasa = (req, res, next) => {
  if (req.user.role !== "jasa") {
    return res
      .status(403)
      .json({ message: "Akses ditolak. Hanya untuk pemilik jasa." });
  }
  next();
};

// === RUTE UNTUK DASHBOARD JASA (Butuh Login & Role 'jasa') ===
router
  .route("/my-service")
  .post(authMiddleware, isJasa, serviceController.createMyService)
  .get(authMiddleware, isJasa, serviceController.getMyService)
  .put(authMiddleware, isJasa, serviceController.updateMyService);

// Rute untuk upload foto, gunakan middleware upload.single('nama_field_di_form')
router.post(
  "/my-service/photos",
  authMiddleware,
  isJasa,
  upload.single("photo"),
  serviceController.addPhotoToMyService
);

// === RUTE PUBLIK (Tidak butuh login) ===
router.get("/", serviceController.getAllServices);
router.get("/:id", serviceController.getServiceById);
// Rute POST publik mungkin tidak diperlukan lagi jika pembuatan service dilakukan setelah registrasi 'jasa'
// router.post('/', serviceController.createService);

module.exports = router;
