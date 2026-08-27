const express = require("express");
const router = express.Router();
const { summarizeNote } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

router.post("/summarize", protect, summarizeNote);

module.exports = router;
