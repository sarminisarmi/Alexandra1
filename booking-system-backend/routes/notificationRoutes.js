// routes/notificationRoutes.js
const express = require('express');
const router = express.Router();

// Dummy notifications data
const notifications = [
  { id: 1, message: "New booking received!" },
  { id: 2, message: "User registered successfully." },
];

// GET /api/notifications
router.get('/', (req, res) => {
  res.json(notifications);
});

module.exports = router;
