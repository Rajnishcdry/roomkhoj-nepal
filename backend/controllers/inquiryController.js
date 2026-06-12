const Inquiry = require("../models/Inquiry");
const Room = require("../models/Room");

// @desc    Tenant creates inquiry for room
// @route   POST /api/inquiries
// @access  Private/Tenant
const createInquiry = async (req, res) => {
  try {
    const { roomId, message, phone } = req.body;

    if (!roomId || !message || !phone) {
      return res.status(400).json({
        success: false,
        message: "Please provide room, message, and phone number",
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
        message: "Inquiry can be sent only for approved available rooms",
      });
    }

    if (room.landlord.toString() === req.user._id.toString()) {
      return res.status(400).json({
        success: false,
        message: "You cannot send inquiry to your own listing",
      });
    }

    const inquiry = await Inquiry.create({
      room: room._id,
      tenant: req.user._id,
      landlord: room.landlord,
      message,
      phone,
    });

    const populatedInquiry = await Inquiry.findById(inquiry._id)
      .populate("room", "title area city rent images")
      .populate("tenant", "fullName email phone")
      .populate("landlord", "fullName email phone");

    return res.status(201).json({
      success: true,
      message: "Inquiry sent successfully",
      inquiry: populatedInquiry,
    });
  } catch (error) {
    console.error("Create Inquiry Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while sending inquiry",
      error: error.message,
    });
  }
};

// @desc    Tenant gets own sent inquiries
// @route   GET /api/inquiries/my-inquiries
// @access  Private/Tenant
const getMyInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ tenant: req.user._id })
      .populate("room", "title area city rent images status isAvailable")
      .populate("landlord", "fullName email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (error) {
    console.error("Get My Inquiries Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching your inquiries",
      error: error.message,
    });
  }
};

// @desc    Landlord gets inquiries received
// @route   GET /api/inquiries/landlord
// @access  Private/Landlord
const getLandlordInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ landlord: req.user._id })
      .populate("room", "title area city rent images status isAvailable")
      .populate("tenant", "fullName email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: inquiries.length,
      inquiries,
    });
  } catch (error) {
    console.error("Get Landlord Inquiries Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching landlord inquiries",
      error: error.message,
    });
  }
};

// @desc    Landlord updates inquiry status
// @route   PATCH /api/inquiries/:id/status
// @access  Private/Landlord
const updateInquiryStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["pending", "contacted", "closed"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid inquiry status",
      });
    }

    const inquiry = await Inquiry.findById(req.params.id);

    if (!inquiry) {
      return res.status(404).json({
        success: false,
        message: "Inquiry not found",
      });
    }

    if (inquiry.landlord.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this inquiry",
      });
    }

    inquiry.status = status;
    await inquiry.save();

    const updatedInquiry = await Inquiry.findById(inquiry._id)
      .populate("room", "title area city rent images status isAvailable")
      .populate("tenant", "fullName email phone");

    return res.status(200).json({
      success: true,
      message: `Inquiry status updated to ${status}`,
      inquiry: updatedInquiry,
    });
  } catch (error) {
    console.error("Update Inquiry Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating inquiry status",
      error: error.message,
    });
  }
};

module.exports = {
  createInquiry,
  getMyInquiries,
  getLandlordInquiries,
  updateInquiryStatus,
};
