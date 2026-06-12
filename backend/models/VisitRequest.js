const mongoose = require("mongoose");

const visitRequestSchema = new mongoose.Schema(
  {
    room: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Room",
      required: true,
    },

    tenant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    landlord: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    visitDate: {
      type: Date,
      required: [true, "Visit date is required"],
    },

    visitTime: {
      type: String,
      required: [true, "Visit time is required"],
      trim: true,
    },

    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },

    message: {
      type: String,
      trim: true,
      maxlength: [300, "Message cannot exceed 300 characters"],
      default: "",
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected", "completed", "cancelled"],
      default: "pending",
    },

    landlordNote: {
      type: String,
      trim: true,
      maxlength: [300, "Landlord note cannot exceed 300 characters"],
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

const VisitRequest = mongoose.model("VisitRequest", visitRequestSchema);

module.exports = VisitRequest;
