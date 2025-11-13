// routes/navigationRoutes.js
const express = require('express');
const router = express.Router();

// Dummy menu data
const menu = [
  { name: "Dashboard", icon: "dashboard", view: "dashboard" },
  { name: "Booking Details", icon: "bookings", view: "booking-details" },
  { name: "Add new Bookings", icon: "add", view: "add-booking", highlight: true }
];

// GET /api/navigation/menu
router.get('/menu', (req, res) => {
  res.json(menu);
});

module.exports = router;
