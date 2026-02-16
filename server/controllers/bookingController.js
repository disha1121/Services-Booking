const asyncHandler = require('express-async-handler');
const Booking = require('../models/Booking');
const Service = require('../models/Service');
const Provider = require('../models/Provider');

// @desc    Create new booking
// @route   POST /api/bookings
// @access  Private
const createBooking = asyncHandler(async (req, res) => {
  const {
    serviceId,
    date,
    address,
    notes,
  } = req.body;

  const service = await Service.findById(serviceId);

  if (!service) {
    res.status(404);
    throw new Error('Service not found');
  }

  const booking = new Booking({
    user: req.user._id,
    provider: service.provider,
    service: service._id,
    date,
    address,
    price: service.price,
    notes,
    status: 'pending'
  });

  const createdBooking = await booking.save();
  res.status(201).json(createdBooking);
});

// @desc    Get booking by ID
// @route   GET /api/bookings/:id
// @access  Private
const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('user', 'name email')
    .populate('service', 'name price')
    .populate('provider');

  if (booking) {
    // Check if user is the one who booked or the provider
    const isUser = booking.user._id.toString() === req.user._id.toString();
    
    // For provider check, we need to see if the current user is associated with the provider profile of the booking
    const providerProfile = await Provider.findOne({ user: req.user._id });
    const isProvider = providerProfile && booking.provider._id.toString() === providerProfile._id.toString();

    if (isUser || isProvider || req.user.role === 'admin') {
        res.json(booking);
    } else {
        res.status(401);
        throw new Error('Not authorized to view this booking');
    }
  } else {
    res.status(404);
    throw new Error('Booking not found');
  }
});

// @desc    Get logged in user bookings
// @route   GET /api/bookings/mybookings
// @access  Private
const getMyBookings = asyncHandler(async (req, res) => {
  const bookings = await Booking.find({ user: req.user._id }).populate('service').populate('provider');
  res.json(bookings);
});

// @desc    Get provider bookings
// @route   GET /api/bookings/provider
// @access  Private/Provider
const getProviderBookings = asyncHandler(async (req, res) => {
    const providerProfile = await Provider.findOne({ user: req.user._id });
    if (!providerProfile) {
        res.status(400);
        throw new Error('Provider profile not found');
    }
    const bookings = await Booking.find({ provider: providerProfile._id }).populate('user', 'name').populate('service');
    res.json(bookings);
});

// @desc    Update booking status
// @route   PUT /api/bookings/:id/status
// @access  Private/Provider
const updateBookingStatus = asyncHandler(async (req, res) => {
    const { status } = req.body; // accepted, completed, cancelled
    const booking = await Booking.findById(req.params.id);

    if (booking) {
        const providerProfile = await Provider.findOne({ user: req.user._id });
        if (!providerProfile || booking.provider.toString() !== providerProfile._id.toString()) {
             res.status(401);
             throw new Error('Not authorized to update this booking');
        }

        booking.status = status;
        const updatedBooking = await booking.save();
        res.json(updatedBooking);
    } else {
        res.status(404);
        throw new Error('Booking not found');
    }
});

module.exports = {
  createBooking,
  getBookingById,
  getMyBookings,
  getProviderBookings,
  updateBookingStatus
};