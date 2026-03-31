const mongoose = require("mongoose");

const testimonialSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    quote: { type: String, required: true },
    avatarUrl: { type: String, default: "" },
    socialHandle: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Testimonial", testimonialSchema);
