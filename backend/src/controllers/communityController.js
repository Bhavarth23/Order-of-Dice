const Testimonial = require("../models/Testimonial");
const Booking = require("../models/Booking");

const listTestimonials = async (req, res) => {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 }).limit(12);
  res.json({ testimonials });
};

const communityStats = async (req, res) => {
  const totalBookings = await Booking.countDocuments();
  const activeMembers = await Booking.distinct("user");
  res.json({
    totalBookings,
    activeMembers: activeMembers.length
  });
};

module.exports = { listTestimonials, communityStats };
