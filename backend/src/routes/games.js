const express = require("express");
const { listGames, createGame, updateGame, deleteGame } = require("../controllers/gamesController");
const { auth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", listGames);
router.post("/", auth, requireAdmin, createGame);
router.put("/:id", auth, requireAdmin, updateGame);
router.delete("/:id", auth, requireAdmin, deleteGame);

module.exports = router;
