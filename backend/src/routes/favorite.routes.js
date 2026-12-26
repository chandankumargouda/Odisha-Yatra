
const express = require("express");
const router = express.Router();

const {
  toggleFavorite,
  getMyFavorites,
  checkFavorite,
  getFavoriteCount,
} = require("../controllers/favorite.controller");

const {
  authUserMiddleware,
} = require("../middlewares/auth.middleware");

// All favourite routes require visitor login
router.use(authUserMiddleware);

// Like or unlike
router.post("/toggle", toggleFavorite);

// Get logged-in visitor's favourites
router.get("/my-favorites", getMyFavorites);

// Check favourite status
router.get("/check/:placeId", checkFavorite);

// Get total likes
router.get("/count/:placeId", getFavoriteCount);

module.exports = router;
