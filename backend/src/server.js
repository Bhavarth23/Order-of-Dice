require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDb = require("./config/db");

const authRoutes = require("./routes/auth");
const eventsRoutes = require("./routes/events");
const gamesRoutes = require("./routes/games");
const cafesRoutes = require("./routes/cafes");
const bookingsRoutes = require("./routes/bookings");
const communityRoutes = require("./routes/community");

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

app.use("/api/auth", authRoutes);
app.use("/api/events", eventsRoutes);
app.use("/api/games", gamesRoutes);
app.use("/api/cafes", cafesRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/community", communityRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: "Server error" });
});

const port = process.env.PORT || 4000;

connectDb(process.env.MONGODB_URI)
  .then(() => {
    app.listen(port, () => {
      console.log(`Order of Dice API running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });
