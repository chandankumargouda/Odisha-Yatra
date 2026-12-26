
const Place = require("../models/place.model");

// Get Destination Manager dashboard statistics
const getManagerDashboardStats = async (req, res) => {
  try {
    const managerId = req.destinationManager._id;

    const [totalDestinations, pending, approved, rejected] =
      await Promise.all([
        Place.countDocuments({ submittedBy: managerId }),
        Place.countDocuments({
          submittedBy: managerId,
          status: "pending",
        }),
        Place.countDocuments({
          submittedBy: managerId,
          status: "approved",
        }),
        Place.countDocuments({
          submittedBy: managerId,
          status: "rejected",
        }),
      ]);

    return res.status(200).json({
      success: true,
      stats: {
        totalDestinations,
        pending,
        approved,
        rejected,
      },
    });
  } catch (error) {
    console.error("Manager dashboard stats error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard statistics.",
    });
  }
};

const getManagerDestinationDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const managerId = req.destinationManager._id;

    const destination = await Place.findOne({
      _id: id,
      submittedBy: managerId,
    }).populate("reviewedBy", "name email");

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found or you are not authorized to view it.",
      });
    }

    return res.status(200).json({
      success: true,
      destination,
    });
  } catch (error) {
    console.error("Manager destination details error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch destination details.",
    });
  }
};

const updateManagerDestination = async (req, res) => {
  try {
    const { id } = req.params;
    const managerId = req.destinationManager._id;

    // Find destination belonging to the logged-in manager
    const destination = await Place.findOne({
      _id: id,
      submittedBy: managerId,
    });

    if (!destination) {
      return res.status(404).json({
        success: false,
        message: "Destination not found.",
      });
    }

    // Approved destinations cannot be edited
    if (destination.status === "approved") {
      return res.status(403).json({
        success: false,
        message: "Approved destinations cannot be edited.",
      });
    }

    // Only allow these fields to be updated
    const allowedFields = [
      "name",
      "district",
      "category",
      "tag",
      "description",
      "longDescription",
      "history",
      "localInfo",
      "bestTime",
      "image",
      "imageAlt",
      "searchKeywords",
    ];

    let updatedFields = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updatedFields[field] = req.body[field];
      }
    });

    if (Object.keys(updatedFields).length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one field to update.",
      });
    }

    // Normalize search keywords
    if (updatedFields.searchKeywords !== undefined) {
      if (typeof updatedFields.searchKeywords === "string") {
        updatedFields.searchKeywords = updatedFields.searchKeywords
          .split(",")
          .map((keyword) => keyword.trim())
          .filter(Boolean);
      }
    }

    // Rejected destinations return to pending after editing
    if (destination.status === "rejected") {
      updatedFields.status = "pending";
      updatedFields.rejectionReason = "";
      updatedFields.reviewedBy = null;
      updatedFields.reviewedAt = null;
    }

    const updatedDestination = await Place.findByIdAndUpdate(
      id,
      { $set: updatedFields },
      {
        new: true,
        runValidators: true,
      }
    );

    return res.status(200).json({
      success: true,
      message:
        destination.status === "rejected"
          ? "Destination updated and resubmitted for approval."
          : "Destination updated successfully.",
      destination: updatedDestination,
    });
  } catch (error) {
    console.error("Update destination error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update destination.",
    });
  }
};

module.exports = {
  getManagerDashboardStats,
  getManagerDestinationDetails,
  updateManagerDestination,
};
