
const mongoose = require("mongoose");

const placeSchema = new mongoose.Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    district: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    tag: String,
    description: {
      type: String,
      required: true,
    },

    longDescription: String,
    history: String,
    localInfo: String,
    bestTime: String,

    image: {
      type: String,
      required: true,
    },

    imageAlt: String,
    searchKeywords: {
      type: [String],
      default: [],
    },

    submittedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "DestinationManager",
      required: true,
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    rejectionReason: {
      type: String,
      default: "",
    },

    reviewedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SuperAdmin",
      default: null,
    },

    reviewedAt: {
      type: Date,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Place", placeSchema);
