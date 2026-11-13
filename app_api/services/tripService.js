const mongoose = require('mongoose');
const Trip = require('../models/travlr');
const Model = mongoose.model('trips');

/**
 * Retrieves all trips from the database.
 * @returns {Promise<Array>} Array of trip documents
 */
const getAllTrips = async () => {
  return await Model.find({}).exec();
};

/**
 * Retrieves a trip by its unique code.
 * @param {string} tripCode - The trip code to search for
 * @returns {Promise<Array>} Matching trip documents
 */
const getTripByCode = async (tripCode) => {
  return await Model.find({ code: tripCode }).exec();
};

/**
 * Creates a new trip document.
 * @param {Object} tripData - Trip fields (code, name, length, etc.)
 * @returns {Promise<Object>} The saved trip document
 */
const createTrip = async (tripData) => {
  const newTrip = new Trip(tripData);
  return await newTrip.save();
};

/**
 * Updates an existing trip by code.
 * @param {string} tripCode - The trip code to update
 * @param {Object} tripData - Updated trip fields
 * @returns {Promise<Object|null>} The updated trip or null if not found
 */
const updateTrip = async (tripCode, tripData) => {
  return await Model.findOneAndUpdate(
    { code: tripCode },
    tripData,
    { new: true }
  ).exec();
};

/**
 * Deletes a trip by its code.
 * @param {string} tripCode - The trip code to delete
 * @returns {Promise<Object|null>} The deleted trip or null if not found
 */
const deleteTrip = async (tripCode) => {
  return await Model.findOneAndDelete({ code: tripCode }).exec();
};

module.exports = {
  getAllTrips,
  getTripByCode,
  createTrip,
  updateTrip,
  deleteTrip
};