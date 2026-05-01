const express = require("express");
const router = express.Router();
const {
  createShortUrl,
  redirectUrl,
} = require("../controllers/urlController");

// Create
router.post("/shorten", createShortUrl);

// Redirect
router.get("/:shortId", redirectUrl);

module.exports = router;