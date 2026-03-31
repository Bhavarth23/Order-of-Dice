const express = require("express");
const { listTestimonials, communityStats } = require("../controllers/communityController");

const router = express.Router();

router.get("/testimonials", listTestimonials);
router.get("/stats", communityStats);

module.exports = router;
