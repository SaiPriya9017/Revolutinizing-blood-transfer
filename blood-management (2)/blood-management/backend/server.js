require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth");
const donorRoutes = require("./routes/donor");
const notificationRoutes = require("./routes/notification");
const adminRoutes = require("./routes/admin");
const feedbackRoutes = require("./routes/feedback");

const app = express();

// Middleware
app.use(cors()); // Enable CORS
app.use(bodyParser.json()); // Parse incoming JSON requests

// MongoDB connection
mongoose
  .connect("mongodb://localhost:27017/blood_management", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Route handlers
app.use("/auth", authRoutes); // Authentication routes
app.use("/api", donorRoutes); // Donor-related routes
app.use("/api", notificationRoutes); // Notification-related routes
app.use("/api/admin", adminRoutes); // Admin routes
app.use("/api", feedbackRoutes); // Feedback routes

// Serve React frontend after building
app.use(express.static(path.join(__dirname, "../frontend/build"))); // Path to React build folder

// Handle all other routes with React app
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/build/index.html"));
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
