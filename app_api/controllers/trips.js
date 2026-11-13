const tripService = require('../services/tripService');

/**
 * GET /api/trips
 * Returns all trips.
 */
const tripsList = async (req, res) => {
  try {
    const trips = await tripService.getAllTrips();
    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'No trips found' });
    }
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * GET /api/trips/:tripCode
 * Returns a single trip by code.
 */
const tripsFindByCode = async (req, res) => {
  try {
    const trips = await tripService.getTripByCode(req.params.tripCode);
    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(200).json(trips);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/trips
 * Creates a new trip.
 */
const tripsAddTrip = async (req, res) => {
  try {
    const tripData = {
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    };
    const saved = await tripService.createTrip(tripData);
    return res.status(201).json(saved);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * PUT /api/trips/:tripCode
 * Updates an existing trip.
 */
const tripsUpdateTrip = async (req, res) => {
  try {
    const tripData = {
      code: req.body.code,
      name: req.body.name,
      length: req.body.length,
      start: req.body.start,
      resort: req.body.resort,
      perPerson: req.body.perPerson,
      image: req.body.image,
      description: req.body.description
    };
    const updated = await tripService.updateTrip(req.params.tripCode, tripData);
    if (!updated) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(201).json(updated);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

/**
 * DELETE /api/trips/:tripCode
 * Deletes a trip by code.
 */
const tripsDeleteTrip = async (req, res) => {
  try {
    const deleted = await tripService.deleteTrip(req.params.tripCode);
    if (!deleted) {
      return res.status(404).json({ message: 'Trip not found' });
    }
    return res.status(204).json(null);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};