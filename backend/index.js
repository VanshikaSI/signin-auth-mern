const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const authRoutes = require("./routes/auth"); // Move imports to the top

// Initialize App
const app = express();
dotenv.config();

// Middleware
app.use(express.json());
app.use(cors());

// 1. Routes (Connect the "Doors" before starting the server)
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("Backend Server is Running!");
});

// 2. Database Connection
const MONGO_URI = "mongodb://127.0.0.1:27017/auth_db";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// 3. Start the Server (This should always be at the very bottom)
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server is sprinting on http://localhost:${PORT}`);
});
