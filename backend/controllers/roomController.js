const Room = require("../models/Room");

// @desc    Create new room listing
// @route   POST /api/rooms
// @access  Private/Landlord
const createRoom = async (req, res) => {
  try {
    const {
      title,
      description,
      roomType,
      rent,
      deposit,
      area,
      city,
      address,
      nearbyLandmark,
      facilities,
      preferredTenant,
      availableFrom,
      images,
      contactPhone,
    } = req.body;

    if (
      !title ||
      !description ||
      !roomType ||
      !rent ||
      !area ||
      !address ||
      !availableFrom ||
      !contactPhone
    ) {
      return res.status(400).json({
        success: false,
        message:
          "Please provide title, description, room type, rent, area, address, available date, and contact phone",
      });
    }

    const room = await Room.create({
      landlord: req.user._id,
      title,
      description,
      roomType,
      rent,
      deposit: deposit || 0,
      area,
      city: city || "Kathmandu",
      address,
      nearbyLandmark: nearbyLandmark || "",
      facilities: facilities || [],
      preferredTenant: preferredTenant || "anyone",
      availableFrom,
      images: images || [],
      contactPhone,
    });

    return res.status(201).json({
      success: true,
      message: "Room listing created successfully and sent for admin approval",
      room,
    });
  } catch (error) {
    console.error("Create Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while creating room listing",
      error: error.message,
    });
  }
};

// @desc    Get all approved available rooms
// @route   GET /api/rooms
// @access  Public
const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({
      status: "approved",
      isAvailable: true,
    })
      .populate("landlord", "fullName phone email isVerified")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Get Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching rooms",
      error: error.message,
    });
  }
};

// @desc    Get single room by ID
// @route   GET /api/rooms/:id
// @access  Public
const getRoomById = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id).populate(
      "landlord",
      "fullName phone email isVerified",
    );

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room listing not found",
      });
    }

    room.views += 1;
    await room.save();

    return res.status(200).json({
      success: true,
      room,
    });
  } catch (error) {
    console.error("Get Room By ID Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching room details",
      error: error.message,
    });
  }
};

// @desc    Get logged-in landlord's own rooms
// @route   GET /api/rooms/my-rooms
// @access  Private/Landlord
const getMyRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ landlord: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Get My Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching your room listings",
      error: error.message,
    });
  }
};


// @desc    Update logged-in landlord's own room
// @route   PUT /api/rooms/my-rooms/:id
// @access  Private/Landlord
const updateMyRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room listing not found",
      });
    }

    if (room.landlord.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to update this listing",
      });
    }

    const allowedFields = [
      "title",
      "description",
      "roomType",
      "rent",
      "deposit",
      "area",
      "city",
      "address",
      "nearbyLandmark",
      "facilities",
      "preferredTenant",
      "availableFrom",
      "images",
      "contactPhone",
      "isAvailable",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        room[field] = req.body[field];
      }
    });

    if (room.status === "approved") {
      room.status = "pending";
    }

    await room.save();

    return res.status(200).json({
      success: true,
      message: "Room listing updated successfully and sent for admin review",
      room,
    });
  } catch (error) {
    console.error("Update My Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating room listing",
      error: error.message,
    });
  }
};

// @desc    Delete logged-in landlord's own room
// @route   DELETE /api/rooms/my-rooms/:id
// @access  Private/Landlord
const deleteMyRoom = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room listing not found",
      });
    }

    if (room.landlord.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not allowed to delete this listing",
      });
    }

    await room.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Room listing deleted successfully",
    });
  } catch (error) {
    console.error("Delete My Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while deleting room listing",
      error: error.message,
    });
  }
};

// @desc    Admin get all room listings
// @route   GET /api/rooms/admin/all
// @access  Private/Admin
const adminGetAllRooms = async (req, res) => {
  try {
    const rooms = await Room.find()
      .populate("landlord", "fullName email phone role isVerified")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Admin Get All Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching all room listings",
      error: error.message,
    });
  }
};

// @desc    Admin get pending room listings
// @route   GET /api/rooms/admin/pending
// @access  Private/Admin
const adminGetPendingRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ status: "pending" })
      .populate("landlord", "fullName email phone role isVerified")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: rooms.length,
      rooms,
    });
  } catch (error) {
    console.error("Admin Get Pending Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching pending room listings",
      error: error.message,
    });
  }
};

// @desc    Admin update room listing status
// @route   PATCH /api/rooms/admin/:id/status
// @access  Private/Admin
const adminUpdateRoomStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = ["pending", "approved", "rejected", "rented"];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status value",
      });
    }

    const room = await Room.findById(req.params.id);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room listing not found",
      });
    }

    room.status = status;

    if (status === "rented") {
      room.isAvailable = false;
    }

    if (status === "approved" || status === "pending") {
      room.isAvailable = true;
    }

    if (status === "rejected") {
      room.isAvailable = false;
    }

    await room.save();

    return res.status(200).json({
      success: true,
      message: `Room listing status updated to ${status}`,
      room,
    });
  } catch (error) {
    console.error("Admin Update Room Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while updating room status",
      error: error.message,
    });
  }
};

// @desc    Admin dashboard statistics
// @route   GET /api/rooms/admin/stats
// @access  Private/Admin
const adminGetRoomStats = async (req, res) => {
  try {
    const totalRooms = await Room.countDocuments();
    const pendingRooms = await Room.countDocuments({ status: "pending" });
    const approvedRooms = await Room.countDocuments({ status: "approved" });
    const rejectedRooms = await Room.countDocuments({ status: "rejected" });
    const rentedRooms = await Room.countDocuments({ status: "rented" });
    const availableRooms = await Room.countDocuments({
      status: "approved",
      isAvailable: true,
    });

    return res.status(200).json({
      success: true,
      stats: {
        totalRooms,
        pendingRooms,
        approvedRooms,
        rejectedRooms,
        rentedRooms,
        availableRooms,
      },
    });
  } catch (error) {
    console.error("Admin Room Stats Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching room statistics",
      error: error.message,
    });
  }
};

module.exports = {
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
};
