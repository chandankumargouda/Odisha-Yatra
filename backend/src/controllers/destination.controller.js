
const Place = require("../models/place.model");

// Convert destination name into a URL-friendly ID
const createSlug = (name) => {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

// Manager submits a new destination
const submitDestination = async (req, res) => {
  try {
    const {
      name,
      district,
      category,
      tag,
      description,
      longDescription,
      history,
      localInfo,
      bestTime,
      image,
      imageAlt,
      searchKeywords,
    } = req.body;

    if (
      !name ||
      !district ||
      !category ||
      !description ||
      !image
    ) {
      return res.status(400).json({
        message: "Please provide all required destination details.",
      });
    }

    let id = createSlug(name);

    // Avoid duplicate destination IDs
    const existingPlace = await Place.findOne({ id });

    if (existingPlace) {
      id = `${id}-${Date.now()}`;
    }

    const keywords = Array.isArray(searchKeywords)
      ? searchKeywords
      : typeof searchKeywords === "string"
        ? searchKeywords.split(",").map((item) => item.trim()).filter(Boolean)
        : [];

    const place = await Place.create({
      id,
      name,
      district,
      category,
      tag,
      description,
      longDescription,
      history,
      localInfo,
      bestTime,
      image,
      imageAlt,
      searchKeywords: keywords,

      // Set these on the server, never trust the frontend
      submittedBy: req.destinationManager._id,
      status: "pending",
    });

    return res.status(201).json({
      success:true,
      message: "Destination submitted successfully. Waiting for admin approval.",
      place,
    });
  } catch (error) {
    console.error("Submit destination error:", error);

    return res.status(500).json({
      message: "Failed to submit destination.",
    });
  }
};

// Manager views their own submitted destinations
const getMyDestinations = async (req, res) => {
  try {
    const places = await Place.find({
      submittedBy: req.destinationManager._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Your destinations fetched successfully.",
      places,
    });
  } catch (error) {
    console.error("Get manager destinations error:", error);

    return res.status(500).json({
      message: "Failed to fetch your destinations.",
    });
  }
};

// Public API: only approved destinations are visible
const getApprovedDestinations = async (req, res) => {
  try {
    const places = await Place.find({
      status: "approved",
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Approved destinations fetched successfully.",
      places,
    });
  } catch (error) {
    console.error("Get approved destinations error:", error);

    return res.status(500).json({
      message: "Failed to fetch destinations.",
    });
  }
};

module.exports = {
  submitDestination,
  getMyDestinations,
  getApprovedDestinations,
};
