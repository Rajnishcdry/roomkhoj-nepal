const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const Room = require("../models/Room");

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  try {
    const { fullName, email, phone, password, role } = req.body;

    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide full name, email, phone, and password",
      });
    }

    const allowedRoles = ["tenant", "landlord"];

    if (role && !allowedRoles.includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Invalid role. You can register only as tenant or landlord",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists with this email",
      });
    }

    const user = await User.create({
      fullName,
      email,
      phone,
      password,
      role: role || "tenant",
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified,
        isBlocked: user.isBlocked,
        address: user.address,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during registration",
      error: error.message,
    });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please provide email and password",
      });
    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    if (user.isBlocked) {
      return res.status(403).json({
        success: false,
        message: "Your account has been blocked. Please contact admin.",
      });
    }

    const isPasswordMatched = await user.matchPassword(password);

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = generateToken(user._id);

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        isVerified: user.isVerified,
        isBlocked: user.isBlocked,
        address: user.address,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error during login",
      error: error.message,
    });
  }
};

// @desc    Get current logged-in user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    console.error("Get Me Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while getting user profile",
    });
  }
};

// @desc    Save room to tenant favorites
// @route   POST /api/auth/saved-rooms/:roomId
// @access  Private/Tenant
const saveRoom = async (req, res) => {
  try {
    const { roomId } = req.params;

    const room = await Room.findById(roomId);

    if (!room) {
      return res.status(404).json({
        success: false,
        message: "Room not found",
      });
    }

    if (room.status !== "approved" || !room.isAvailable) {
      return res.status(400).json({
        success: false,
        message: "Only approved and available rooms can be saved",
      });
    }

    const user = await User.findById(req.user._id);

    const alreadySaved = user.savedRooms.some(
      (savedRoomId) => savedRoomId.toString() === roomId,
    );

    if (alreadySaved) {
      return res.status(400).json({
        success: false,
        message: "Room already saved",
      });
    }

    user.savedRooms.push(roomId);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Room saved successfully",
      savedRooms: user.savedRooms,
    });
  } catch (error) {
    console.error("Save Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while saving room",
      error: error.message,
    });
  }
};

// @desc    Remove saved room
// @route   DELETE /api/auth/saved-rooms/:roomId
// @access  Private/Tenant
const removeSavedRoom = async (req, res) => {
  try {
    const { roomId } = req.params;

    const user = await User.findById(req.user._id);

    user.savedRooms = user.savedRooms.filter(
      (savedRoomId) => savedRoomId.toString() !== roomId,
    );

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Room removed from saved list",
      savedRooms: user.savedRooms,
    });
  } catch (error) {
    console.error("Remove Saved Room Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while removing saved room",
      error: error.message,
    });
  }
};

// @desc    Get tenant saved rooms
// @route   GET /api/auth/saved-rooms
// @access  Private/Tenant
const getSavedRooms = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: "savedRooms",
      populate: {
        path: "landlord",
        select: "fullName phone email isVerified",
      },
    });

    const savedRooms = user.savedRooms.filter(
      (room) => room.status === "approved" && room.isAvailable,
    );

    return res.status(200).json({
      success: true,
      count: savedRooms.length,
      rooms: savedRooms,
    });
  } catch (error) {
    console.error("Get Saved Rooms Error:", error);

    return res.status(500).json({
      success: false,
      message: "Server error while fetching saved rooms",
      error: error.message,
    });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  saveRoom,
  removeSavedRoom,
  getSavedRooms,
};
