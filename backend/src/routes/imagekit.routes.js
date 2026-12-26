
const express = require("express");
const router = express.Router();

const {
  getImageKitAuth,
} = require("../controllers/imagekit.controller");

const {
  authdestinationManagerMiddleware,
} = require("../middlewares/auth.middleware");

// Only logged-in Destination Managers can get upload credentials
router.get("/auth", authdestinationManagerMiddleware, getImageKitAuth);

module.exports = router;
