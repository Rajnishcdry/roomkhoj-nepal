const express = require("express");

const {
  createRoom,
  getRooms,
  getRoomById,
  getMyRooms,
  updateMyRoom,
  deleteMyRoom,
  adminGetAllRooms,
  adminGetPendingRooms,
  adminUpdateRoomStatus,
  adminGetRoomStats,
} = require("../controllers/roomController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getRooms);

router.get("/my-rooms", protect, authorizeRoles("landlord"), getMyRooms);

router.post("/", protect, authorizeRoles("landlord"), createRoom);

router.put(
  "/my-rooms/:id",
  protect,
  authorizeRoles("landlord"),
  updateMyRoom
);

router.delete(
  "/my-rooms/:id",
  protect,
  authorizeRoles("landlord"),
  deleteMyRoom
);

// Admin routes must come before "/:id"
router.get("/admin/all", protect, authorizeRoles("admin"), adminGetAllRooms);

router.get(
  "/admin/pending",
  protect,
  authorizeRoles("admin"),
  adminGetPendingRooms,
);

router.get("/admin/stats", protect, authorizeRoles("admin"), adminGetRoomStats);

router.patch(
  "/admin/:id/status",
  protect,
  authorizeRoles("admin"),
  adminUpdateRoomStatus,
);

router.get("/:id", getRoomById);

module.exports = router;
