const express = require("express");
const authController = require("../controllers/auth.controller");
const { authUserMiddleware, authdestinationManagerMiddleware } = require("../middlewares/auth.middleware");

const router = express.Router();

/**
 * @route POST /api/auth/user/register
 * @description Register a new user
 * @access Public
 */
router.post("/user/register", authController.registerUser);

/**
 * @route POST /api/auth/user/login
 * @description login user with email and password
 * @access Public
 */
router.post("/user/login", authController.loginUser);

/**
 * @route GET /api/auth/user/logout
 * @description clear token from user cookie and add the token in blacklist
 * @access public
 */
router.get(
  "/user/logout",
  authUserMiddleware,
  authController.logoutUser
);
/**
 * @route GET /api/auth/user/getuser
 * @description get the user information
 * @access public
 */
router.get("/user/getuser", authUserMiddleware, authController.getMeUser);

/**
 * @route POST /api/auth/destination-manager/register
 * @description Register a new destination-manager
 * @access Public
 */
router.post(
  "/destination-manager/register",
  authController.registerDestinationManager,
);

/**
 * @route POST /api/auth/destination-manager/login
 * @description logged in to a existed destination-manager
 * @access Public
 */
router.post(
  "/destination-manager/login",
  authController.loginDestinationManager,
);

/**
 * @route POST /api/auth/destination-manager/logout
 * @description logout  to a destination-manager
 * @access Public
 */
router.post(
  "/destination-manager/logout",
  authdestinationManagerMiddleware,
  authController.logoutDestinationManager
);

/**
 * @route GET /api/auth/user/get
 * @description get the user information
 * @access public
 */
router.get(
  "/destination-manager/getmanager",
  authdestinationManagerMiddleware,
  authController.getDestinationManager
);
module.exports = router;
