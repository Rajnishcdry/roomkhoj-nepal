const VisitRequest = require("../models/VisitRequest");
const Room = require("../models/Room");

// @desc    Tenant creates visit request
// @route   POST /api/visit-requests
// @access  Private/Tenant
const createVisitRequest = async (req, res) => {
  try {
    const { roomId, visitDate, visitTime, phone, message } = req.body;

    if (!roomId || !visitDate || !visitTime || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide room, visit date, visit time, and phone",
      });
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room listing not found",
      });
    }

    if (room.status !== "approved" || !room.isAvailable) {
      return res.status(400).json({
        success: false,
        message: "Visit request can be sent only for approved available rooms",
      });
    }

    if (room.landlord.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot request visit for your own listing",
      });
    }

    const selectedDate = new Date(visitDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: "Visit date cannot be in the past",
      });
    }

    const visitRequest = await VisitRequest.create({
      room: room._id,
      tenant: req.user._id,
      landlord: room.landlord,
      visitDate,
      visitTime,
      phone,
      message,
    });

    const populatedVisitRequest = await VisitRequest.findById(visitRequest._id)
      .populate("room", "title area city rent images")
      .populate("tenant", "fullName email phone")
      .populate("landlord", "fullName email phone");

    return res.status(201).json({
      success: true,
      message: "Visit request sent successfully",
      visitRequest: populatedVisitRequest,
    });
  } catch (error) {
    console.error("Create Visit Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while sending visit request",
      error: error.message,
    });
  }
};

// @desc    Tenant gets own visit requests
// @route   GET /api/visit-requests/my-requests
// @access  Private/Tenant
const getMyVisitRequests = async (req, res) => {
  try {
    const visitRequests = await VisitRequest.find({ tenant: req.user._id })
      .populate("room", "title area city rent images status isAvailable")
      .populate("landlord", "fullName email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: visitRequests.length,
      visitRequests,
    });
  } catch (error) {
    console.error("Get My Visit Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching your visit requests",
      error: error.message,
    });
  }
};

// @desc    Landlord gets received visit requests
// @route   GET /api/visit-requests/landlord
// @access  Private/Landlord
const getLandlordVisitRequests = async (req, res) => {
  try {
    const visitRequests = await VisitRequest.find({ landlord: req.user._id })
      .populate("room", "title area city rent images status isAvailable")
      .populate("tenant", "fullName email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: visitRequests.length,
      visitRequests,
    });
  } catch (error) {
    console.error("Get Landlord Visit Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching landlord visit requests",
      error: error.message,
    });
  }
};

// @desc    Landlord updates visit request status
// @route   PATCH /api/visit-requests/:id/status
// @access  Private/Landlord
const updateVisitRequestStatus = async (req, res) => {
  try {
    const { status, landlordNote } = req.body;

    const allowedStatuses = [
      "pending",
      "approved",
      "rejected",
      "completed",
      "cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid visit request status",
      });
    }

    const visitRequest = await VisitRequest.findById(req.params.id);

    if (!visitRequest) {
      return res.status(404).json({
        success: false,
        message: "Visit request not found",
      });
    }

    if (visitRequest.landlord.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this visit request",
      });
    }

    visitRequest.status = status;

    if (landlordNote !== undefined) {
      visitRequest.landlordNote = landlordNote;
    }

    await visitRequest.save();

    const updatedVisitRequest = await VisitRequest.findById(visitRequest._id)
      .populate("room", "title area city rent images status isAvailable")
      .populate("tenant", "fullName email phone");

    return res.status(200).json({
      success: true,
      message: `Visit request status updated to ${status}`,
      visitRequest: updatedVisitRequest,
    });
  } catch (error) {
    console.error("Update Visit Request Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating visit request status",
      error: error.message,
    });
  }
};

module.exports = {
  createVisitRequest,
  getMyVisitRequests,
  getLandlordVisitRequests,
  updateVisitRequestStatus,
};
