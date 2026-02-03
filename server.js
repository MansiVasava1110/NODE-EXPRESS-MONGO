const express = require("express");
const connectDB = require("./config/db");

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Database Connection
connectDB();

// Routes
app.use("/api/users", require("./routes/userRoutes"));

// Test Route
app.get("/", (req, res) => {
  res.send("API is running 🚀");
});

// Server Start
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
