const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const teamRoutes = require("./routes/iteams");

const app = express();
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/teams", teamRoutes);

// Health check
app.get("/", (req, res) => res.send("API is running..."));

// Connect to MongoDB & start server
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
    );
  })
  .catch((err) => console.error("❌ MongoDB error:", err));