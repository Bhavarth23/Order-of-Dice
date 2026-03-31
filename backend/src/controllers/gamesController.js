const Game = require("../models/Game");

const listGames = async (req, res) => {
  const games = await Game.find().sort({ name: 1 });
  res.json({ games });
};

const createGame = async (req, res) => {
  const game = await Game.create(req.body);
  res.status(201).json({ game });
};

const updateGame = async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!game) {
    return res.status(404).json({ message: "Game not found" });
  }
  return res.json({ game });
};

const deleteGame = async (req, res) => {
  const game = await Game.findByIdAndDelete(req.params.id);
  if (!game) {
    return res.status(404).json({ message: "Game not found" });
  }
  return res.json({ message: "Game deleted" });
};

module.exports = { listGames, createGame, updateGame, deleteGame };
