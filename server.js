// server.js
const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/users.js");
require("./database.js"); // ensures DB is initialized

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("🚀 User Management API is running.");
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
