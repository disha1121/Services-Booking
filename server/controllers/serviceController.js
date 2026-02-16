const asyncHandler = require('express-async-handler');
const Service = require('../models/Service');
const Provider = require('../models/Provider');

// @desc    Get all services
// @route   GET /api/services
// @access  Public
const getServices = asyncHandler(async (req, res) => {
  const services = await Service.find({})
    .populate('provider', 'rating numReviews')
    .sort({ createdAt: -1 });
  res.json(services);
});

// @desc    Get service by ID
// @route   GET /api/services/:id
// @access  Public
const getServiceById = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id).populate('provider');

  if (service) {
    res.json(service);
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

// @desc    Create a service
// @route   POST /api/services
// @access  Private/Provider/Admin
const createService = asyncHandler(async (req, res) => {
  const { name, description, price, category, duration } = req.body;

  // Check if user is a provider
  const providerProfile = await Provider.findOne({ user: req.user._id });
  
  if (!providerProfile) {
    res.status(400);
    throw new Error('User is not a registered provider');
  }

  const service = new Service({
    user: req.user._id,
    provider: providerProfile._id,
    name,
    description,
    price,
    category,
    duration,
  });

  const createdService = await service.save();

  // Add service to provider's servicesOffered list if not already there
  if (!providerProfile.servicesOffered.includes(category)) {
      providerProfile.servicesOffered.push(category);
      await providerProfile.save();
  }

  res.status(201).json(createdService);
});

// @desc    Update a service
// @route   PUT /api/services/:id
// @access  Private/Provider/Admin
const updateService = asyncHandler(async (req, res) => {
  const { name, description, price, category, duration } = req.body;

  const service = await Service.findById(req.params.id);

  if (service) {
    // Check ownership
    const providerProfile = await Provider.findOne({ user: req.user._id });
    if (service.provider.toString() !== providerProfile._id.toString() && req.user.role !== 'admin') {
        res.status(401);
        throw new Error('Not authorized to update this service');
    }

    service.name = name || service.name;
    service.description = description || service.description;
    service.price = price || service.price;
    service.category = category || service.category;
    service.duration = duration || service.duration;

    const updatedService = await service.save();
    res.json(updatedService);
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

// @desc    Delete a service
// @route   DELETE /api/services/:id
// @access  Private/Provider/Admin
const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);

  if (service) {
    // Check ownership
    const providerProfile = await Provider.findOne({ user: req.user._id });
    if (service.provider.toString() !== providerProfile._id.toString() && req.user.role !== 'admin') {
        res.status(401);
        throw new Error('Not authorized to delete this service');
    }

    await service.deleteOne();
    res.json({ message: 'Service removed' });
  } else {
    res.status(404);
    throw new Error('Service not found');
  }
});

module.exports = {
  getServices,
  getServiceById,
  createService,
  updateService,
  deleteService,
};