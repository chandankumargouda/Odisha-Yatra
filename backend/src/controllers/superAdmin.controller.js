
const superAdminModel = require("../models/superAdmin.model");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");


const COOKIE_NAME = "superAdminToken";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
  path: "/",
};

async function loginSuperAdmin(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const superAdmin = await superAdminModel
      .findOne({ email: email.trim().toLowerCase() })
      .select("+password");

    if (!superAdmin) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await superAdmin.comparePassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: superAdmin._id,
        role: "superAdmin",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie(COOKIE_NAME, token, {
      ...cookieOptions,
      maxAge: 24 * 60 * 60 * 1000,
    });

    return res.status(200).json({
      message: "Super Admin login successful",
      superAdmin: {
        id: superAdmin._id,
        fullname: superAdmin.fullname,
        email: superAdmin.email,
        role: superAdmin.role,
      },
    });
  } catch (error) {
    console.error("Super Admin login error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

// Get logged-in Super Admin profile
async function getSuperAdminProfile(req, res) {
  try {
    const superAdmin = req.superAdmin;

    return res.status(200).json({
      message: "Super Admin profile fetched successfully",
      superAdmin: {
        id: superAdmin._id,
        fullname: superAdmin.fullname,
        email: superAdmin.email,
        role: superAdmin.role,
      },
    });
  } catch (error) {
    console.error("Super Admin profile error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

// Logout Super Admin
async function logoutSuperAdmin(req, res) {
  try {
    res.clearCookie(COOKIE_NAME, {
      ...cookieOptions,
    });

    return res.status(200).json({
      message: "Super Admin logged out successfully",
    });
  } catch (error) {
    console.error("Super Admin logout error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
const getVisitorCount = async (req, res) => {
  try {
    const totalVisitors = await userModel.countDocuments();

    return res.status(200).json({
      success: true,
      totalVisitors,
    });
  } catch (error) {
    console.error("Visitor count error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch visitor count.",
    });
  }
};
module.exports = {
  loginSuperAdmin,
  getSuperAdminProfile,
  logoutSuperAdmin,
  getVisitorCount,
};
