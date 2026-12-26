
const Place = require("../models/place.model");

// 1. Get all pending destinations
const getPendingPlaces = async (req, res) => {
  try {
    const places = await Place.find({
      status: "pending",
    })
      .populate("submittedBy", "name contactName email phone")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Pending destinations fetched successfully.",
      count: places.length,
      places,
    });
  } catch (error) {
    console.error("Get pending places error:", error);

    return res.status(500).json({
      message: "Failed to fetch pending destinations.",
    });
  }
};

// 2. Approve a destination
const approvePlace = async (req, res) => {
  try {
    const { id } = req.params;

    const place = await Place.findById(id);

    if (!place) {
      return res.status(404).json({
        message: "Destination not found.",
      });
    }

    if (place.status !== "pending") {
      return res.status(400).json({
        message: `This destination has already been ${place.status}.`,
      });
    }

    place.status = "approved";
    place.reviewedBy = req.superAdmin._id;
    place.reviewedAt = new Date();
    place.rejectionReason = "";

    await place.save();

    return res.status(200).json({
      message: "Destination approved successfully.",
      place,
    });
  } catch (error) {
    console.error("Approve place error:", error);

    return res.status(500).json({
      message: "Failed to approve destination.",
    });
  }
};

// 3. Reject a destination
const rejectPlace = async (req, res) => {
  try {
    const { id } = req.params;
    const { rejectionReason } = req.body;

    if (!rejectionReason || !rejectionReason.trim()) {
      return res.status(400).json({
        message: "Please provide a rejection reason.",
      });
    }

    const place = await Place.findById(id);

    if (!place) {
      return res.status(404).json({
        message: "Destination not found.",
      });
    }

    if (place.status !== "pending") {
      return res.status(400).json({
        message: `This destination has already been ${place.status}.`,
      });
    }

    place.status = "rejected";
    place.rejectionReason = rejectionReason.trim();
    place.reviewedBy = req.superAdmin._id;
    place.reviewedAt = new Date();

    await place.save();

    return res.status(200).json({
      message: "Destination rejected successfully.",
      place,
    });
  } catch (error) {
    console.error("Reject place error:", error);

    return res.status(500).json({
      message: "Failed to reject destination.",
    });
  }
};

module.exports = {
  getPendingPlaces,
  approvePlace,
  rejectPlace,
};
