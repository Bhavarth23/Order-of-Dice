const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    date: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    maxPlayers: { type: Number, required: true },
    featuredGames: [{ type: mongoose.Schema.Types.ObjectId, ref: "Game" }],
    cafe: { type: mongoose.Schema.Types.ObjectId, ref: "Cafe", required: true },
    imageUrl: { type: String, default: "" },
    status: { type: String, enum: ["scheduled", "cancelled"], default: "scheduled" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
