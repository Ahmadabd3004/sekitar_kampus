const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const authMiddleware = require("../middleware/authMiddleware");

router
  .route("/profile")
  .get(authMiddleware, userController.getUserProfile)
  .put(authMiddleware, userController.updateUserProfile);

// router.get("/", userController.getAllUsers);
// router.post("/", userController.createUser);

module.exports = router;
