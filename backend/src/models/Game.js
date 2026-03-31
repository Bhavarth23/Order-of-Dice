const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    difficulty: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], required: true },
    players: { type: String, required: true },
    playTime: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Game", gameSchema);
