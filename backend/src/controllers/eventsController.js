const Event = require("../models/Event");

const listEvents = async (req, res) => {
  const events = await Event.find()
    .populate("cafe", "name location")
    .populate("featuredGames", "name difficulty players")
    .sort({ date: 1 });
  res.json({ events });
};

const getEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
    .populate("cafe", "name location description")
    .populate("featuredGames", "name difficulty players description");
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  return res.json({ event });
};

const createEvent = async (req, res) => {
  const payload = req.body;
  const event = await Event.create(payload);
  return res.status(201).json({ event });
};

const updateEvent = async (req, res) => {
  const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  return res.json({ event });
};

const deleteEvent = async (req, res) => {
  const event = await Event.findByIdAndDelete(req.params.id);
  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }
  return res.json({ message: "Event deleted" });
};

module.exports = { listEvents, getEvent, createEvent, updateEvent, deleteEvent };
