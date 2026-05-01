const Url = require("../models/Url");
const { nanoid } = require("nanoid");

// Create Short URL
exports.createShortUrl = async (req, res) => {
  try {
    const originalUrl = req.body.originalUrl;

    if (!originalUrl) {
      return res.status(400).send("URL is required");
    }

    const shortId = nanoid(6);

    await Url.create({
      originalUrl,
      shortId,
    });

    res.send(`
      <h3>Short URL:</h3>
      <a href="http://localhost:5000/${shortId}" target="_blank">
        http://localhost:5000/${shortId}
      </a>
    `);
  } catch (error) {
    res.status(500).send("Server Error");
  }
};

// Redirect
exports.redirectUrl = async (req, res) => {
  try {
    const { shortId } = req.params;

    const url = await Url.findOne({ shortId });

    if (!url) {
      return res.status(404).json({ error: "URL not found" });
    }

    url.clicks++;
    await url.save();

    res.redirect(url.originalUrl);
  } catch (error) {
    res.status(500).send("Server Error");
  }
};