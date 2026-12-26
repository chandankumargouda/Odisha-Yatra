const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const destinationManagerModel = require("../models/destinationManager.model");

/**
 * @name registerUser
 * @description register a new user,expects username,email and password in the request body
 * @access public
 * */
async function registerUser(req, res) {
  try {
    const { fullname, email, password } = req.body;

    if (!fullname || !email || !password) {
      return res.status(400).json({
        message: "Please provide fullname, email and password",
      });
    }

    const isUserAlreadyExists = await userModel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (isUserAlreadyExists) {
      return res.status(409).json({
        message: "Account already exists with this email address",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
      fullname: fullname.trim(),
      email: email.trim().toLowerCase(),
      password: hashedPassword,
    });

    const token = jwt.sign(
      {
        id: user._id,
        role: "visitor",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/",
    });

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email already exists",
      });
    }

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
/**
 * @name loginUser
 * @description login a existed user,expects username,email and password in the request body
 * @access public
 * */
async function loginUser(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    const user = await userModel
      .findOne({ email: email.trim().toLowerCase() })
      .select("+password");

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: "visitor",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    res.cookie("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
});

    return res.status(200).json({
      message: "User logged in successfully",
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}

/**
 * @name logoutUser
 * @description logout a user and clear token from user cookie and add the token in blacklist
 * @access public
 * */
async function logoutUser(req, res) {
  try {
    res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
});

    return res.status(200).json({
      success: true,
      message: "User logged out successfully",
    });
  } catch (error) {
    console.error("User logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while logging out",
    });
  }
}

/**
 * @name getMeUser
 * @description get the current logged in user details
 * @access private
 * */
async function getMeUser(req, res) {
  try {
    const user = await userModel.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "User details fetched successfully",
      user: {
        id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch user details",
    });
  }
}
/**
 * @name registerDestinationManager
 * @description Register a DestinationManager and create a token
 * @access public
 * */
async function registerDestinationManager(req, res) {
  const { name, contactName, phone, email, password, address } = req.body;

  const isAlreadyExists = await destinationManagerModel.findOne({ email });

  if (isAlreadyExists) {
    return res.status(400).json({
      message: "Food Partner account is already exists.",
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const DestinationManager = await destinationManagerModel.create({
    name,
    contactName,
    phone,
    email,
    password: hashedPassword,
    address,
  });

  const token = jwt.sign(
    {
      id: DestinationManager._id,
      name: DestinationManager.name,
    },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );

  res.cookie("destinationManagerToken", token);

  res.status(201).json({
    message: "User register successfully",
    user: {
      _id: DestinationManager._id,
      email: DestinationManager.email,
      name: DestinationManager.name,
      contactName: DestinationManager.contactName,
      phone: DestinationManager.phone,
      address: DestinationManager.address,
    },
  });
}

/**
 * @name loginDestinationManager
 * @description login a existed DestinationManager,expects email and password in the request body
 * @access public
 * */

async function loginDestinationManager(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please provide email and password",
      });
    }

    const destinationManager = await destinationManagerModel
      .findOne({ email: email.trim().toLowerCase() })
      .select("+password");

    if (!destinationManager) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      destinationManager.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      {
        id: destinationManager._id,
        role: "destinationManager",
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.cookie("destinationManagerToken", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000,
    path: "/",
});

    return res.status(200).json({
      success: true,
      message: "Destination Manager logged in successfully",
      destinationManager: {
        _id: destinationManager._id,
        name: destinationManager.name,
        email: destinationManager.email,
      },
    });
  } catch (error) {
    console.error("Destination Manager login error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}


/**
 * @name logoutDestinationManager
 * @description logout a DestinationManager and clear token from user cookie and add the token in blacklist
 * @access public
 * */
async function logoutDestinationManager(req, res) {
  try {
    res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    path: "/",
});

    return res.status(200).json({
      success: true,
      message: "Destination Manager logged out successfully",
    });
  } catch (error) {
    console.error("Manager logout error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong while logging out",
    });
  }
}

/**
 * @name getMeDestinationManager
 * @description get the current logged in user details
 * @access private
 * */
async function getDestinationManager(req, res) {
  try {
    const destinationManager =
      await destinationManagerModel.findById(
        req.destinationManager._id
      );

    if (!destinationManager) {
      return res.status(404).json({
        message: "Destination Manager not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Destination Manager details fetched successfully",
      destinationManager: {
        id: destinationManager._id,
        name: destinationManager.name,
        contactName: destinationManager.contactName,
        email: destinationManager.email,
        phone: destinationManager.phone,
        address: destinationManager.address,
      },
    });
  } catch (error) {
    console.error("Get manager error:", error);

    return res.status(500).json({
      message: "Internal server error",
    });
  }
}
module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  registerDestinationManager,
  loginDestinationManager,
  logoutDestinationManager,
  getMeUser,
  getDestinationManager
};
