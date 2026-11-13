const mongoose = require('mongoose');
const User = mongoose.model('users');

/**
 * Creates and persists a new user with a hashed password.
 * @param {string} name - User's full name
 * @param {string} email - User's email address
 * @param {string} password - Plain-text password (hashed before save)
 * @returns {Promise<Object>} The saved user document
 */
const createUser = async (name, email, password) => {
  const user = new User();
  user.name = name;
  user.email = email;
  user.setPassword(password);
  return await user.save();
};

/**
 * Generates a JWT for the given user.
 * @param {Object} user - Mongoose user document
 * @returns {string} Signed JWT
 */
const generateToken = (user) => {
  return user.generateJWT();
};

module.exports = {
  createUser,
  generateToken
};