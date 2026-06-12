const express = require("express");

const {
  createInquiry,
  getMyInquiries,
  getLandlordInquiries,
  updateInquiryStatus,
} = require("../controllers/inquiryController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("tenant"), createInquiry);

router.get("/my-inquiries", protect, authorizeRoles("tenant"), getMyInquiries);

router.get(
  "/landlord",
  protect,
  authorizeRoles("landlord"),
  getLandlordInquiries,
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("landlord"),
  updateInquiryStatus,
);

module.exports = router;
