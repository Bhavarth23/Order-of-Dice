const express = require("express");
const {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent
} = require("../controllers/eventsController");
const { auth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", listEvents);
router.get("/:id", getEvent);
router.post("/", auth, requireAdmin, createEvent);
router.put("/:id", auth, requireAdmin, updateEvent);
router.delete("/:id", auth, requireAdmin, deleteEvent);

module.exports = router;
