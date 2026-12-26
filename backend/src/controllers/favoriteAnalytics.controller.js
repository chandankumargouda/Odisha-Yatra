
const Favorite = require("../models/favorite.model");
const Place = require("../models/place.model");

// 1. Overall favourite statistics
const getFavoriteStats = async (req, res) => {
  try {
    const totalLikes = await Favorite.countDocuments();

    const uniqueVisitors = await Favorite.distinct("user");

    const uniqueDestinations = await Favorite.aggregate([
      {
        $group: {
          _id: {
            placeId: "$placeId",
            placeSource: "$placeSource",
          },
        },
      },
      {
        $count: "total",
      },
    ]);

    res.status(200).json({
      success: true,
      stats: {
        totalLikes,
        totalVisitors: uniqueVisitors.length,
        totalDestinations: uniqueDestinations[0]?.total || 0,
      },
    });
  } catch (error) {
    console.error("Favorite stats error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch favourite statistics.",
    });
  }
};

// Helper: Attach MongoDB destination details to manager destinations
const attachPlaceDetails = async (popularPlaces) => {
  const managerPlaceIds = popularPlaces
    .filter((item) => item._id.placeSource === "manager")
    .map((item) => item._id.placeId);

  const managerPlaces = await Place.find({
    id: { $in: managerPlaceIds },
  }).select("id name district category image");

  const placeMap = new Map(
    managerPlaces.map((place) => [place.id, place])
  );

  return popularPlaces.map((item) => {
    const placeId = item._id.placeId;
    const placeSource = item._id.placeSource;

    return {
      placeId,
      placeSource,
      totalLikes: item.totalLikes,
      ...(placeSource === "manager"
        ? { details: placeMap.get(placeId) || null }
        : { details: null }),
    };
  });
};

// 2. All-time popular destinations
const getPopularPlaces = async (req, res) => {
  try {
    const popularPlaces = await Favorite.aggregate([
      {
        $group: {
          _id: {
            placeId: "$placeId",
            placeSource: "$placeSource",
          },
          totalLikes: { $sum: 1 },
        },
      },
      {
        $sort: { totalLikes: -1 },
      },
      {
        $limit: 10,
      },
    ]);

    const results = await attachPlaceDetails(popularPlaces);

    res.status(200).json({
      success: true,
      count: results.length,
      popularPlaces: results,
    });
  } catch (error) {
    console.error("Popular places error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch popular destinations.",
    });
  }
};

// 3. Most popular destinations in the last 7 days
const getWeeklyPopularPlaces = async (req, res) => {
  try {
    const sevenDaysAgo = new Date(
      Date.now() - 7 * 24 * 60 * 60 * 1000
    );

    const popularPlaces = await Favorite.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            placeId: "$placeId",
            placeSource: "$placeSource",
          },
          totalLikes: { $sum: 1 },
        },
      },
      {
        $sort: { totalLikes: -1 },
      },
      {
        $limit: 10,
      },
    ]);

    const results = await attachPlaceDetails(popularPlaces);

    res.status(200).json({
      success: true,
      period: "Last 7 days",
      count: results.length,
      popularPlaces: results,
    });
  } catch (error) {
    console.error("Weekly popular places error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch weekly popular destinations.",
    });
  }
};

// 4. Daily favourite activity in the last 7 days
const getWeeklyLikeActivity = async (req, res) => {
  try {
    const sevenDaysAgo = new Date(
      Date.now() - 7 * 24 * 60 * 60 * 1000
    );

    const activity = await Favorite.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
        },
      },
      {
        $group: {
          _id: {
            $dateToString: {
              format: "%Y-%m-%d",
              date: "$createdAt",
              timezone: "Asia/Kolkata",
            },
          },
          totalLikes: { $sum: 1 },
        },
      },
      {
        $sort: { _id: 1 },
      },
    ]);

    res.status(200).json({
      success: true,
      period: "Last 7 days",
      activity,
    });
  } catch (error) {
    console.error("Weekly activity error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch weekly favourite activity.",
    });
  }
};

module.exports = {
  getFavoriteStats,
  getPopularPlaces,
  getWeeklyPopularPlaces,
  getWeeklyLikeActivity,
};
