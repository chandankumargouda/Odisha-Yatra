
const Favorite = require("../models/favorite.model");
const Place = require("../models/place.model");

// Validate destination source
const validatePlace = async (placeId, placeSource) => {
  if (!placeId || !placeSource) {
    return {
      valid: false,
      message: "Place ID and source are required.",
    };
  }

  if (!["static", "manager"].includes(placeSource)) {
    return {
      valid: false,
      message: "Invalid destination source.",
    };
  }

  // Manager destinations must exist and be approved
  if (placeSource === "manager") {
    const place = await Place.findOne({
      id: placeId,
      status: "approved",
    });

    if (!place) {
      return {
        valid: false,
        message: "Destination not found or not approved.",
      };
    }
  }

  // Static destinations are maintained in frontend places.js.
  // Their existence is resolved by the frontend.

  return { valid: true };
};

// 1. Toggle favourite (like / unlike)
const toggleFavorite = async (req, res) => {
  try {
    const { placeId, placeSource } = req.body;
    const userId = req.user._id;

    const validation = await validatePlace(placeId, placeSource);

    if (!validation.valid) {
      return res.status(400).json({
        message: validation.message,
      });
    }

    const existingFavorite = await Favorite.findOne({
      user: userId,
      placeId,
      placeSource,
    });

    if (existingFavorite) {
      await Favorite.findByIdAndDelete(existingFavorite._id);

      const totalLikes = await Favorite.countDocuments({
        placeId,
        placeSource,
      });

      return res.status(200).json({
        message: "Destination removed from favourites.",
        isFavorite: false,
        totalLikes,
      });
    }

    try {
      await Favorite.create({
        user: userId,
        placeId,
        placeSource,
      });
    } catch (error) {
      // Handles simultaneous duplicate requests
      if (error.code === 11000) {
        return res.status(200).json({
          message: "Destination already added to favourites.",
          isFavorite: true,
          totalLikes: await Favorite.countDocuments({
            placeId,
            placeSource,
          }),
        });
      }

      throw error;
    }

    const totalLikes = await Favorite.countDocuments({
      placeId,
      placeSource,
    });

    return res.status(201).json({
      message: "Destination added to favourites.",
      isFavorite: true,
      totalLikes,
    });
  } catch (error) {
    console.error("Toggle favorite error:", error);

    return res.status(500).json({
      message: "Failed to update favourite.",
    });
  }
};

// 2. Get all favourites of logged-in visitor
const getMyFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Your favourites fetched successfully.",
      count: favorites.length,
      favorites,
    });
  } catch (error) {
    console.error("Get favorites error:", error);

    return res.status(500).json({
      message: "Failed to fetch favourites.",
    });
  }
};

// 3. Check whether visitor has liked a destination
const checkFavorite = async (req, res) => {
  try {
    const { placeId } = req.params;
    const { placeSource } = req.query;

    if (!placeSource || !["static", "manager"].includes(placeSource)) {
      return res.status(400).json({
        message: "A valid placeSource query is required.",
      });
    }

    const favorite = await Favorite.findOne({
      user: req.user._id,
      placeId,
      placeSource,
    });

    return res.status(200).json({
      isFavorite: Boolean(favorite),
    });
  } catch (error) {
    console.error("Check favorite error:", error);

    return res.status(500).json({
      message: "Failed to check favourite status.",
    });
  }
};

// 4. Get total likes of a destination
const getFavoriteCount = async (req, res) => {
  try {
    const { placeId } = req.params;
    const { placeSource } = req.query;

    if (!placeSource || !["static", "manager"].includes(placeSource)) {
      return res.status(400).json({
        message: "A valid placeSource query is required.",
      });
    }

    const totalLikes = await Favorite.countDocuments({
      placeId,
      placeSource,
    });

    return res.status(200).json({
      placeId,
      placeSource,
      totalLikes,
    });
  } catch (error) {
    console.error("Get favorite count error:", error);

    return res.status(500).json({
      message: "Failed to fetch favourite count.",
    });
  }
};

module.exports = {
  toggleFavorite,
  getMyFavorites,
  checkFavorite,
  getFavoriteCount,
};
