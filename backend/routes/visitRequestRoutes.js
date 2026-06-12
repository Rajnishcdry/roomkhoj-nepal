const express = require("express");

const {
  createVisitRequest,
  getMyVisitRequests,
  getLandlordVisitRequests,
  updateVisitRequestStatus,
} = require("../controllers/visitRequestController");

const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("tenant"), createVisitRequest);

router.get(
  "/my-requests",
  protect,
  authorizeRoles("tenant"),
  getMyVisitRequests,
);

router.get(
  "/landlord",
  protect,
  authorizeRoles("landlord"),
  getLandlordVisitRequests,
);

router.patch(
  "/:id/status",
  protect,
  authorizeRoles("landlord"),
  updateVisitRequestStatus,
);

module.exports = router;
