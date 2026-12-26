
const destinationManagerModel = require("../models/destinationManager.model");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");

// Destination Manager Authentication
const authdestinationManagerMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.destinationManagerToken;

    if (!token) {
      return res.status(401).json({
        message: "Please login as Destination Manager first",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role && decoded.role !== "destinationManager") {
      return res.status(403).json({
        message: "Invalid account role",
      });
    }

    const destinationManager = await destinationManagerModel.findById(
      decoded.id
    );

    if (!destinationManager) {
      return res.status(401).json({
        message: "Destination Manager not found",
      });
    }

    req.destinationManager = destinationManager;
    next();
  } catch (error) {
    console.error("Manager authentication error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

// Visitor Authentication
const authUserMiddleware = async (req, res, next) => {
  try {
    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Please login first - Unauthorized access",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "visitor") {
      return res.status(403).json({
        message: "Invalid account role",
      });
    }

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("User authentication error:", error.message);

    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};

module.exports = {
  authdestinationManagerMiddleware,
  authUserMiddleware,
};
