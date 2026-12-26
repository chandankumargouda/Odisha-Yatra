
const imagekit = require("../config/imagekit");

const getImageKitAuth = (req, res) => {
  try {
    if (
      !process.env.IMAGEKIT_PRIVATE_KEY ||
      !process.env.IMAGEKIT_PUBLIC_KEY
    ) {
      return res.status(500).json({
        success: false,
        message: "ImageKit credentials are not configured.",
      });
    }

    const { token, expire, signature } =
      imagekit.helper.getAuthenticationParameters();

    return res.status(200).json({
      success: true,
      token,
      expire,
      signature,
      publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
    });
  } catch (error) {
    console.error("ImageKit authentication error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate ImageKit authentication.",
    });
  }
};

module.exports = { getImageKitAuth };
