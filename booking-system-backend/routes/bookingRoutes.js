const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

const Booking = require("../models/Booking");



// ---- Create Booking ----
router.post("/bookings", async (req, res) => {
  const data = req.body;
  if (!data.guest?.name || !data.guest?.phone || !data.guest?.guestType)
    return res.status(400).json({ message: "Guest name, phone and guest type are required." });
  if (!data.stay?.from || !data.stay?.to)
    return res.status(400).json({ message: "Stay from and to dates are required." });

  try {
    const booking = new Booking(data);
    await booking.save();
    res.status(201).json({ message: "Booking saved successfully", booking });
  } catch (err) {
    console.error("Create Booking Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// ---- Get all bookings ----
router.get("/bookings", async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    console.error("Get All Bookings Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ---- Get booking by ID ----
router.get("/bookings/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }

  try {
    const booking = await Booking.findById(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json(booking);
  } catch (error) {
    console.error("Get Booking By ID Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ---- Update booking ----
router.put("/bookings/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }

  try {
    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedBooking) return res.status(404).json({ message: "Booking not found" });
    res.json(updatedBooking);
  } catch (error) {
    console.error("Update Booking Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ---- Delete booking ----
router.delete("/bookings/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "Invalid booking ID" });
  }

  try {
    const booking = await Booking.findByIdAndDelete(id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted successfully" });
  } catch (error) {
    console.error("Delete Booking Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
