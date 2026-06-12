const User = require("../models/User");
const Room = require("../models/Room");
const Inquiry = require("../models/Inquiry");
const VisitRequest = require("../models/VisitRequest");

const publicUserFields = "fullName email phone role isVerified isBlocked address avatar createdAt";

// @desc    Update own profile
// @route   PUT /api/users/profile
// @access  Private
const updateProfile = async (req, res) => {
  try {
    const { fullName, phone, address, avatar } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (fullName !== undefined) user.fullName = fullName;
    if (phone !== undefined) user.phone = phone;
    if (address !== undefined) user.address = address;
    if (avatar !== undefined) user.avatar = avatar;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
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
    console.error("Update Profile Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating profile",
      error: error.message,
    });
  }
};

// @desc    Change own password
// @route   PUT /api/users/change-password
// @access  Private
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Please provide current password and new password",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters",
      });
    }

    const user = await User.findById(req.user._id).select("+password");

    const isMatched = await user.matchPassword(currentPassword);

    if (!isMatched) {
      return res.status(401).json({
        success: false,
        message: "Current password is incorrect",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password changed successfully",
    });
  } catch (error) {
    console.error("Change Password Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while changing password",
      error: error.message,
    });
  }
};

// @desc    Admin get all users
// @route   GET /api/users/admin/all
// @access  Private/Admin
const adminGetAllUsers = async (req, res) => {
  try {
    const users = await User.find().select(publicUserFields).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    console.error("Admin Get Users Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching users",
      error: error.message,
    });
  }
};

// @desc    Admin get user platform stats
// @route   GET /api/users/admin/stats
// @access  Private/Admin
const adminGetUserStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const tenants = await User.countDocuments({ role: "tenant" });
    const landlords = await User.countDocuments({ role: "landlord" });
    const admins = await User.countDocuments({ role: "admin" });
    const verifiedUsers = await User.countDocuments({ isVerified: true });
    const blockedUsers = await User.countDocuments({ isBlocked: true });
    const totalInquiries = await Inquiry.countDocuments();
    const totalVisitRequests = await VisitRequest.countDocuments();
    const totalRooms = await Room.countDocuments();

    return res.status(200).json({
      success: true,
      stats: {
        totalUsers,
        tenants,
        landlords,
        admins,
        verifiedUsers,
        blockedUsers,
        totalInquiries,
        totalVisitRequests,
        totalRooms,
      },
    });
  } catch (error) {
    console.error("Admin User Stats Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching user statistics",
      error: error.message,
    });
  }
};

// @desc    Admin verify/unverify user
// @route   PATCH /api/users/admin/:id/verify
// @access  Private/Admin
const adminToggleUserVerification = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    user.isVerified = !user.isVerified;
    await user.save();

    return res.status(200).json({
      success: true,
      message: user.isVerified ? "User verified" : "User verification removed",
      user,
    });
  } catch (error) {
    console.error("Toggle Verification Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating user verification",
      error: error.message,
    });
  }
};

// @desc    Admin block/unblock user
// @route   PATCH /api/users/admin/:id/block
// @access  Private/Admin
const adminToggleUserBlock = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin users cannot be blocked",
      });
    }

    user.isBlocked = !user.isBlocked;
    await user.save();

    return res.status(200).json({
      success: true,
      message: user.isBlocked ? "User blocked" : "User unblocked",
      user,
    });
  } catch (error) {
    console.error("Toggle Block Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while updating user block status",
      error: error.message,
    });
  }
};

module.exports = {
  updateProfile,
  changePassword,
  adminGetAllUsers,
  adminGetUserStats,
  adminToggleUserVerification,
  adminToggleUserBlock,
};
