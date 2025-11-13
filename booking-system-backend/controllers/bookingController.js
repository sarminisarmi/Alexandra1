// Dummy in-memory storage
let bookings = [];

exports.createBooking = (req, res) => {
  const newBooking = {
    id: bookings.length + 1,
    ...req.body,
    bookingStatus: 'Active',
    paymentStatus: req.body.paymentMethod === 'Cash' ? 'Pending' : 'Done'
  };
  bookings.push(newBooking);
  res.status(201).json(newBooking);
};

exports.getBookings = (req, res) => {
  res.json(bookings);
};
