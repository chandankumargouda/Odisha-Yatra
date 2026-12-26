
const jwt = require("jsonwebtoken");
const superAdminModel = require("../models/superAdmin.model");

async function authSuperAdminMiddleware(req, res, next) {
  try {
    const token = req.cookies?.superAdminToken;

    if (!token) {
      return res.status(401).json({
        message: "Please login as Super Admin first",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Verify the token belongs to a Super Admin
    if (decoded.role !== "superAdmin") {
      return res.status(403).json({
        message: "Access denied. Super Admin only.",
      });
    }

    const superAdmin = await superAdminModel.findById(decoded.id);

    if (!superAdmin) {
      return res.status(401).json({
        message: "Super Admin account not found",
      });
    }

    req.superAdmin = superAdmin;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired Super Admin session",
    });
  }
}

module.exports = authSuperAdminMiddleware;
