const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const BloodBank = require("../models/BloodBank");

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET; // Make sure to set JWT_SECRET in production!

// 🔐 Reusable Middleware: Verify JWT + Optional Role Check
const verifyToken = (allowedRoles = []) => {
  return async (req, res, next) => {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ message: "Token missing" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      req.userId = decoded.id;

      // If roles are restricted, fetch user and validate
      if (allowedRoles.length > 0) {
        const user = await User.findById(decoded.id);
        if (
          !user ||
          !allowedRoles
            .map((r) => r.toLowerCase())
            .includes(user.role.toLowerCase())
        ) {
          return res
            .status(403)
            .json({ message: "Forbidden: Insufficient role" });
        }
        req.user = user; // Store user for downstream use
      }

      next();
    } catch (err) {
      console.error("JWT verification failed:", err);
      return res.status(401).json({ message: "Invalid or expired token" });
    }
  };
};

// 🧑‍🦰 Get donor data (Donor only)
router.get("/donor", verifyToken(["donor"]), async (req, res) => {
  // No need to check role here as verifyToken ensures the role is "Donor"
  try {
    const donorData = await User.findById(req.userId); // Fetch donor data using userId
    if (!donorData) {
      return res.status(404).json({ message: "Donor data not found" });
    }
    res.json(donorData);
  } catch (err) {
    console.error("Error fetching donor data:", err);
    res.status(500).json({ message: "Error fetching donor data" });
  }
});

// In the donor.js file, enhance the search/donors endpoint:
router.get("/search/donors", verifyToken(), async (req, res) => {
  const { bloodGroup, lat, lng, city } = req.query;
  
  console.log("Donor search request received:", {
    bloodGroup, lat, lng, city,
    hasToken: !!req.headers.authorization
  });

  if (!bloodGroup || (!lat && !city)) {
    console.log("Missing required search parameters");
    return res.status(400).json({ message: "Missing search parameters" });
  }

  try {
    let donors;

    if (lat && lng) {
      const parsedLat = parseFloat(lat);
      const parsedLng = parseFloat(lng);
      
      console.log("Parsing coordinates:", {
        original: { lat, lng },
        parsed: { lat: parsedLat, lng: parsedLng },
        isValid: !isNaN(parsedLat) && !isNaN(parsedLng)
      });

      if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
        console.log("Searching donors by coordinates");
        donors = await User.find({
          bloodGroup,
          availability: true,
          approved: true,
          role: "donor",
          location: {
            $near: {
              $geometry: {
                type: "Point",
                coordinates: [parsedLng, parsedLat],
              },
              $maxDistance: 10000, // 10km radius
            },
          },
        });
        console.log(`Found ${donors.length} donors by coordinates`);
      } else {
        console.log("Invalid coordinates format");
        return res.status(400).json({ message: "Invalid coordinates format" });
      }
    } else if (city) {
      console.log("Searching donors by city:", city);
      donors = await User.find({
        bloodGroup,
        availability: true,
        approved: true,
        role: "donor",
        city: new RegExp(city, "i"),
      });
      console.log(`Found ${donors.length} donors by city`);
    }

    res.json(donors || []);
  } catch (err) {
    console.error("Donor search error:", err);
    res.status(500).json({ message: "Error searching donors", error: err.message });
  }
});

// Similarly enhance the search/bloodbanks endpoint with logging

// 🏥 Search blood banks
// Also requiring token validation for searching blood banks
const axios = require("axios");

router.get("/search/bloodbanks", async (req, res) => {
  const { lat, lng } = req.query;

  // Ensure latitude and longitude are provided
  if (!lat || !lng) {
    return res.status(400).json({ message: "Missing location parameters" });
  }

  try {
    const googleMapsAPIKey = process.env.GOOGLE_MAPS_API_KEY; // Make sure your Google Maps API key is available
    const googlePlacesUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=10000&type=hospital&keyword=blood+bank&key=${googleMapsAPIKey}`;

    // Call Google Places API
    const response = await axios.get(googlePlacesUrl);

    // Format the response to return relevant data
    const bloodBanks = response.data.results.map((bank) => ({
      name: bank.name,
      address: bank.vicinity,
      contactNumber: bank.formatted_phone_number || "Not available", // Contact may or may not be available
      lat: bank.geometry.location.lat,
      lng: bank.geometry.location.lng,
    }));

    res.json(bloodBanks);
  } catch (error) {
    console.error("Error fetching blood banks:", error);
    res
      .status(500)
      .json({ message: "Error fetching blood banks", error: error.message });
  }
});


// 🔁 Update donor availability (Donor only)
router.put("/donor/availability", verifyToken(["donor"]), async (req, res) => {
  const { availability } = req.body;

  if (availability === undefined) {
    return res.status(400).json({ message: "Availability status is required" });
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      { availability },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ availability: user.availability });
  } catch (err) {
    console.error("Error updating availability:", err);
    res.status(500).json({ message: "Error updating availability" });
  }
});

// routes/donor.js
router.put("/donor/update", verifyToken(["donor"]), async (req, res) => {
  const updateFields = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(req.userId, updateFields, {
      new: true,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (err) {
    console.error("Error updating profile:", err);
    res.status(500).json({ message: "Error updating profile" });
  }
});

module.exports = router;
