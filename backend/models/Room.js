const mongoose = require("mongoose");

const roomSchema = new mongoose.Schema(
  {
    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    title: {
      type: String,
      required: [true, "Room title is required"],
      trim: true,
      minlength: [5, "Title must be at least 5 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },

    description: {
      type: String,
      required: [true, "Room description is required"],
      trim: true,
      minlength: [20, "Description must be at least 20 characters"],
    },

    roomType: {
      type: String,
      enum: ["single-room", "shared-room", "flat", "apartment", "hostel-room"],
      required: [true, "Room type is required"],
    },

    rent: {
      type: Number,
      required: [true, "Monthly rent is required"],
      min: [1000, "Rent must be at least Rs. 1000"],
    },

    deposit: {
      type: Number,
      default: 0,
      min: [0, "Deposit cannot be negative"],
    },

    area: {
      type: String,
      required: [true, "Area is required"],
      trim: true,
    },

    city: {
      type: String,
      default: "Kathmandu",
      trim: true,
    },

    address: {
      type: String,
      required: [true, "Full address is required"],
      trim: true,
    },

    nearbyLandmark: {
      type: String,
      default: "",
      trim: true,
    },

    facilities: {
      type: [String],
      default: [],
    },

    preferredTenant: {
      type: String,
      enum: [
        "anyone",
        "student",
        "family",
        "working-professional",
        "female-only",
        "male-only",
      ],
      default: "anyone",
    },

    availableFrom: {
      type: Date,
      required: [true, "Available from date is required"],
    },

    images: {
      type: [String],
      default: [],
    },

    contactPhone: {
      type: String,
      required: [true, "Contact phone number is required"],
      trim: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "rented"],
      default: "pending",
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    views: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

const Room = mongoose.model("Room", roomSchema);

module.exports = Room;
