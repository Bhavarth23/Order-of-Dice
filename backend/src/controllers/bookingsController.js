const Booking = require("../models/Booking");
const Event = require("../models/Event");

const listBookings = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id })
    .populate({
      path: "event",
      populate: { path: "cafe", select: "name location" }
    })
    .sort({ createdAt: -1 });
  res.json({ bookings });
};

const createBooking = async (req, res) => {
  const { eventId, seats = 1 } = req.body;

  if (!eventId) {
    return res.status(400).json({ message: "eventId is required" });
  }

  const event = await Event.findById(eventId);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  const booking = await Booking.create({
    user: req.user.id,
    event: eventId,
    seats
  });

  return res.status(201).json({ booking });
};

module.exports = { listBookings, createBooking };
