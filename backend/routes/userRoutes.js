const express = require("express");
const {
  updateProfile,
  changePassword,
  adminGetAllUsers,
  adminGetUserStats,
  adminToggleUserVerification,
  adminToggleUserBlock,
} = require("../controllers/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.put("/profile", protect, updateProfile);
router.put("/change-password", protect, changePassword);

router.get("/admin/all", protect, authorizeRoles("admin"), adminGetAllUsers);
router.get("/admin/stats", protect, authorizeRoles("admin"), adminGetUserStats);
router.patch(
  "/admin/:id/verify",
  protect,
  authorizeRoles("admin"),
  adminToggleUserVerification
);
router.patch(
  "/admin/:id/block",
  protect,
  authorizeRoles("admin"),
  adminToggleUserBlock
);

module.exports = router;
