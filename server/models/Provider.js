const mongoose = require('mongoose');

const providerSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    bio: {
      type: String,
      required: true,
    },
    experience: {
      type: Number, // Years of experience
      required: true,
      default: 0,
    },
    servicesOffered: [
      {
        type: String, // e.g., 'Plumbing', 'Electrician' - for quick filtering
      }
    ],
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
    availability: {
      type: String, // e.g., 'Mon-Fri 9am-5pm'
      default: 'Available',
    },
    location: {
      type: String,
      required: true, // City or Area
    }
  },
  {
    timestamps: true,
  }
);

const Provider = mongoose.model('Provider', providerSchema);

module.exports = Provider;