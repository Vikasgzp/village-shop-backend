require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const shopRoutes = require("./routes/shopRoutes");

const app = express();

// MIDDLEWARE
// app.use(cors({ origin: "http://localhost:3000" }));
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api", shopRoutes);

// DATABASE
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
