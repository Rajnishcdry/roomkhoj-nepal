const express = require("express");

const {
  registerUser,
  loginUser,
  getMe,
  saveRoom,
  removeSavedRoom,
  getSavedRooms,
} = require("../controllers/authController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/me", protect, getMe);

router.get("/saved-rooms", protect, authorizeRoles("tenant"), getSavedRooms);

router.post(
  "/saved-rooms/:roomId",
  protect,
  authorizeRoles("tenant"),
  saveRoom,
);

router.delete(
  "/saved-rooms/:roomId",
  protect,
  authorizeRoles("tenant"),
  removeSavedRoom,
);

module.exports = router;
