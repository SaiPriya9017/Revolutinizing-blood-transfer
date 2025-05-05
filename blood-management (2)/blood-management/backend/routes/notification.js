const express = require("express");
const router = express.Router();

// Models
const User = require("../models/User");
const BloodBank = require("../models/BloodBank");

// Removed: transporter and twilioClient imports

router.post("/notify", async (req, res) => {
  try {
    const { bloodGroup, lat, lng, city, address, radius = 10 } = req.body;

    console.log("Request received with:", {
      bloodGroup,
      lat,
      lng,
      city,
      address,
      radius,
    });

    let donors = [];
    let bloodBanks = [];

    if (lat && lng) {
      const parsedLat = parseFloat(lat);
      const parsedLng = parseFloat(lng);

      if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
        console.log("Searching by geolocation...");

        donors = await User.find({
          bloodGroup,
          availability: true,
          approved: true,
          location: {
            $near: {
              $geometry: {
                type: "Point",
                coordinates: [parsedLng, parsedLat],
              },
              $maxDistance: radius * 1000,
            },
          },
        });

        bloodBanks = await BloodBank.find({
          location: {
            $near: {
              $geometry: {
                type: "Point",
                coordinates: [parsedLng, parsedLat],
              },
              $maxDistance: radius * 1000,
            },
          },
        });
      } else {
        console.warn("Invalid lat/lng format. Falling back to city/address search.");
      }
    }

    if ((!donors.length || !bloodBanks.length) && city && address) {
      console.log("Searching by city/address...");

      donors = await User.find({
        bloodGroup,
        availability: true,
        approved: true,
        city: new RegExp(city, "i"),
      });

      bloodBanks = await BloodBank.find({
        address: new RegExp(address, "i"),
      });
    }

    console.log(`Found ${donors.length} donors and ${bloodBanks.length} blood banks.`);

    // Skipped Email & SMS notifications

    res.json({
      message: "Notification feature is currently disabled.",
      donors,
      bloodBanks,
    });
  } catch (error) {
    console.error("Internal server error:", error);
    res.status(500).json({ error: "Internal Server Error", message: error.message });
  }
});

module.exports = router;
