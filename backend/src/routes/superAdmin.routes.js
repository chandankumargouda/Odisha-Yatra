
const express = require("express");
const router = express.Router();

const {
  loginSuperAdmin,
  getSuperAdminProfile,
  logoutSuperAdmin,
  getVisitorCount,
} = require("../controllers/superAdmin.controller");

const {
  getPendingPlaces,
  approvePlace,
  rejectPlace,
} = require("../controllers/placeApproval.controller");

const {
  getFavoriteStats,
  getPopularPlaces,
  getWeeklyPopularPlaces,
  getWeeklyLikeActivity,
} = require("../controllers/favoriteAnalytics.controller");

const authSuperAdminMiddleware = require("../middlewares/superAdmin.middleware");

// Super Admin login
router.post("/login", loginSuperAdmin);

// Get Super Admin profile
router.get(
  "/profile",
  authSuperAdminMiddleware,
  getSuperAdminProfile
);

// Super Admin logout
router.post(
  "/logout",
  authSuperAdminMiddleware,
  logoutSuperAdmin
);

router.post("/visitor-count", authSuperAdminMiddleware, getVisitorCount);
// Get pending destinations
router.get(
  "/pending-places",
  authSuperAdminMiddleware,
  getPendingPlaces
);

// Approve destination
router.patch(
  "/approve-place/:id",
  authSuperAdminMiddleware,
  approvePlace
);

// Reject destination
router.patch(
  "/reject-place/:id",
  authSuperAdminMiddleware,
  rejectPlace
);
// Favourite analytics
router.get("/favorite-stats", authSuperAdminMiddleware, getFavoriteStats);
router.get("/popular-places", authSuperAdminMiddleware, getPopularPlaces);
router.get("/weekly-popular-places", authSuperAdminMiddleware, getWeeklyPopularPlaces);
router.get("/weekly-like-activity", authSuperAdminMiddleware, getWeeklyLikeActivity);

module.exports = router;
