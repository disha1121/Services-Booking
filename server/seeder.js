const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const users = require('./data/users');
const services = require('./data/services');
const User = require('./models/User');
const Provider = require('./models/Provider');
const Service = require('./models/Service');
const Booking = require('./models/Booking');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
  try {
    await Booking.deleteMany();
    await Service.deleteMany();
    await Provider.deleteMany();
    await User.deleteMany();

    const createdUsers = [];
    for (const user of users) {
        const createdUser = await User.create(user);
        createdUsers.push(createdUser);
    }

    const providerUser = createdUsers[1]; // Assuming second user is provider

    const provider = await Provider.create({
      user: providerUser._id,
      bio: 'Experienced professional providing top-notch services.',
      experience: 5,
      location: 'New York',
      servicesOffered: ['Home Repair', 'Cleaning'],
      rating: 4.5,
      numReviews: 10
    });

    const sampleServices = services.map((service) => {
      return { ...service, user: providerUser._id, provider: provider._id };
    });

    await Service.insertMany(sampleServices);

    console.log('Data Imported!'.green.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Booking.deleteMany();
    await Service.deleteMany();
    await Provider.deleteMany();
    await User.deleteMany();

    console.log('Data Destroyed!'.red.inverse);
    process.exit();
  } catch (error) {
    console.error(`${error}`.red.inverse);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}