const Cafe = require("../models/Cafe");

const listCafes = async (req, res) => {
  const cafes = await Cafe.find().sort({ name: 1 });
  res.json({ cafes });
};

const createCafe = async (req, res) => {
  const cafe = await Cafe.create(req.body);
  res.status(201).json({ cafe });
};

const updateCafe = async (req, res) => {
  const cafe = await Cafe.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!cafe) {
    return res.status(404).json({ message: "Cafe not found" });
  }
  return res.json({ cafe });
};

const deleteCafe = async (req, res) => {
  const cafe = await Cafe.findByIdAndDelete(req.params.id);
  if (!cafe) {
    return res.status(404).json({ message: "Cafe not found" });
  }
  return res.json({ message: "Cafe deleted" });
};

module.exports = { listCafes, createCafe, updateCafe, deleteCafe };
