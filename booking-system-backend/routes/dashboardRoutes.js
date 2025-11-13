const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// GET /api/dashboard/stats
router.get('/stats', async (req, res) => {
  try {
    const result = await Booking.aggregate([
      {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          activeBookings: {
            $sum: {
              $cond: [{ $eq: ["$bookingStatus", "Active"] }, 1, 0]
            }
          },
          pendingPayments: {
            $sum: {
              $cond: [{ $eq: ["$paymentStatus", "Pending"] }, 1, 0]
            }
          }
        }
      }
    ]);

    res.json(result[0] || {
      totalBookings: 0,
      activeBookings: 0,
      pendingPayments: 0
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
