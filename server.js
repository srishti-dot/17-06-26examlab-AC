const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const Url = require("./models/Url");
const { nanoid } = require("nanoid");

dotenv.config();
connectDB();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//  TEST ROUTE FIRST
app.get("/test", async (req, res) => {
  try {
    const shortId = nanoid(6);

    await Url.create({
      originalUrl: "https://www.google.com",
      shortId,
    });

    res.send(`
      <h2>Short URL Created:</h2>
      <a href="http://localhost:${PORT}/${shortId}" target="_blank">
        http://localhost:${PORT}/${shortId}
      </a>
    `);
  } catch (err) {
    res.status(500).send("Error creating short URL");
  }
});

//  FORM UI
app.get("/", (req, res) => {
  res.send(`
    <h2>URL Shortener</h2>
    <form action="/shorten" method="POST">
      <input type="text" name="originalUrl" placeholder="Enter URL" required />
      <button type="submit">Shorten</button>
    </form>
  `);
});

//  ROUTES LAST
app.use("/", require("./routes/urlRoutes"));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});