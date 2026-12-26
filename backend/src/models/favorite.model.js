
const mongoose = require("mongoose");

const favoriteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    placeId: {
      type: String,
      required: true,
      trim: true,
    },

    placeSource: {
      type: String,
      enum: ["static", "manager"],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Prevent the same user from liking the same destination twice
favoriteSchema.index(
  {
    user: 1,
    placeId: 1,
    placeSource: 1,
  },
  {
    unique: true,
  }
);

const Favorite = mongoose.model("Favorite", favoriteSchema);

module.exports = Favorite;
