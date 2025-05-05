const mongoose = require("mongoose");

// Feedback sub-schema
const feedbackSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  feedback: String,
  rating: Number,
  createdAt: { type: Date, default: Date.now },
});

// Main user schema
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  bloodGroup: { type: String },
  contactNumber: { type: String },
  city: { type: String },
  location: {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: { type: [Number], required: true }, // [longitude, latitude]
  },
  availability: { type: Boolean, default: true },
  donations: { type: Number, default: 0 },
  upcomingDonations: { type: Date },
  approved: { type: Boolean, default: false },
  feedback: [feedbackSchema],

  // ✅ Role added and normalized (lowercase)
  role: {
    type: String,
    enum: ["donor", "recipient"],
    required: true,
    lowercase: true, // ensures stored value is always lowercase
  },
});

// Enable geospatial indexing for location
userSchema.index({ location: "2dsphere" });

const User = mongoose.model("User", userSchema);

module.exports = User;
