const express = require("express");
const { listCafes, createCafe, updateCafe, deleteCafe } = require("../controllers/cafesController");
const { auth, requireAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", listCafes);
router.post("/", auth, requireAdmin, createCafe);
router.put("/:id", auth, requireAdmin, updateCafe);
router.delete("/:id", auth, requireAdmin, deleteCafe);

module.exports = router;
