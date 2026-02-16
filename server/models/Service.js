const mongoose = require('mongoose');

const serviceSchema = mongoose.Schema(
  {
    provider: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Provider',
    },
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String, // e.g., 'Home Repair', 'Beauty', 'Cleaning'
      required: true,
    },
    duration: {
      type: Number, // in minutes
      required: true,
      default: 60,
    },
  },
  {
    timestamps: true,
  }
);

const Service = mongoose.model('Service', serviceSchema);

module.exports = Service;