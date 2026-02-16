const express = require('express');
const router = express.Router();
const {
  createBooking,
  getBookingById,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus
} = require('../controllers/bookingController');
const { protect, provider } = require('../middleware/authMiddleware');

router.route('/')
  .post(protect, createBooking);

router.route('/mybookings').get(protect, getMyBookings);
router.route('/provider').get(protect, provider, getProviderBookings);

router.route('/:id').get(protect, getBookingById);
router.route('/:id/status').put(protect, provider, updateBookingStatus);

module.exports = router;