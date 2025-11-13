const Booking = require('../models/Booking');

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
exports.getDashboardStats = async (req, res, next) => {
  try {
    const totalBookings = await Booking.countDocuments();
    const activeBookings = await Booking.countDocuments({ bookingStatus: 'Active' });
    const pendingPayments = await Booking.countDocuments({ paymentStatus: 'Pending' });

    res.status(200).json({
      success: true,
      data: {
        totalBookings,
        activeBookings,
        pendingPayments
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get navigation menu
// @route   GET /api/dashboard/menu
exports.getNavigationMenu = async (req, res, next) => {
  try {
    const menuItems = [
      {
        name: "Dashboard",
        icon: "dashboard",
        view: "dashboard",
        permission: "view_dashboard"
      },
      {
        name: "Booking Details",
        icon: "bookings",
        view: "booking-details",
        permission: "view_bookings"
      },
      {
        name: "Add new Bookings",
        icon: "add",
        view: "add-booking",
        permission: "create_bookings",
        highlight: true
      }
    ];

    res.status(200).json({
      success: true,
      data: menuItems
    });
  } catch (err) {
    next(err);
  }
};