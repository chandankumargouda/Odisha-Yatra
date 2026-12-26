
const express = require("express");
const router = express.Router();

const {
  submitDestination,
  getMyDestinations,
  getApprovedDestinations,
} = require("../controllers/destination.controller");

const {
    authdestinationManagerMiddleware
} = require("../middlewares/auth.middleware");

const {
  getManagerDashboardStats,
  getManagerDestinationDetails,
  updateManagerDestination,
} = require("../controllers/managerDashboard.controller");

// Public route: approved destinations only
router.get("/explore", getApprovedDestinations);

// Protected manager routes
router.post(
  "/submit",
  authdestinationManagerMiddleware,
  submitDestination
);

router.get(
  "/my-places",
  authdestinationManagerMiddleware,
  getMyDestinations
);

router.get(
  "/manager/dashboard-stats",
  authdestinationManagerMiddleware,
  getManagerDashboardStats
);

router.get(
  "/manager/my-places/:id",
  authdestinationManagerMiddleware,
  getManagerDestinationDetails
);

router.patch(
  "/manager/my-places/:id",
  authdestinationManagerMiddleware,
  updateManagerDestination
);

module.exports = router;
