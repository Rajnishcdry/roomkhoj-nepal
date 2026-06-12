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

module.exports = {
  createRoom,
  getRooms,
  getRoomById,
  getMyRooms,
};
