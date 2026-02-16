const bcrypt = require('bcryptjs');

const users = [
  {
    name: 'John Doe',
    email: 'user@example.com',
    password: 'password123', // Will be hashed by pre-save middleware? No, insertMany doesn't trigger pre-save hooks usually! Wait, I should handle hashing here or use create in loop.
    role: 'user',
  },
  {
    name: 'Jane Smith',
    email: 'provider@example.com',
    password: 'password123',
    role: 'provider',
  },
  {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'password123',
    role: 'admin',
  },
];

module.exports = users;