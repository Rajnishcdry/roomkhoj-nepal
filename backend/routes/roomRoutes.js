const express = require("express");

const {
  createRoom,
  getRooms,
  getRoomById,
  getMyRooms,
} = require("../controllers/roomController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getRooms);

router.get("/my-rooms", protect, authorizeRoles("landlord"), getMyRooms);

router.post("/", protect, authorizeRoles("landlord"), createRoom);

router.get("/:id", getRoomById);

module.exports = router;
