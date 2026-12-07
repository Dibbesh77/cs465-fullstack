const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET /api/trips - retrieve all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).lean();

    if (!trips || trips.length === 0) {
      return res.status(404).json({ message: 'No trips found' });
    }

    return res.status(200).json(trips);
  } catch (err) {
    console.error('Error retrieving trips:', err);
    return res.status(500).json({ message: 'Database error' });
  }
};

// GET /api/trips/:tripCode - retrieve one trip
const tripsFindByCode = async (req, res) => {
  const tripCode = req.params.tripCode;

  if (!tripCode) {
    return res.status(400).json({ message: 'Trip code is required' });
  }

  try {
    const trip = await Trip.findOne({ code: tripCode }).lean();

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(200).json(trip);
  } catch (err) {
    console.error('Error retrieving trip:', err);
    return res.status(500).json({ message: 'Database error' });
  }
};


// POST /api/trips - add a new trip
const tripsAddTrip = async (req, res) => {
  const { code, name, length, start, resort, perPerson, image, description } = req.body;

  if (!code || !name || !length || !start || !resort ||
      !perPerson || !image || !description) {
    return res.status(400).json({ message: 'All trip fields are required' });
  }

  try {
    const existingTrip = await Trip.findOne({ code });

    if (existingTrip) {
      return res.status(409).json({ message: 'Trip code already exists' });
    }

    const trip = await Trip.create({
      code, name, length, start, resort, perPerson, image, description
    });

    return res.status(201).json(trip);
  } catch (err) {
    console.error('Error adding trip:', err);
    return res.status(500).json({ message: 'Unable to add trip' });
  }
};


// PUT /api/trips/:tripCode - update an existing trip
const tripsUpdateTrip = async (req, res) => {
  const { tripCode } = req.params;
  const fields = [
    'code', 'name', 'length', 'start',
    'resort', 'perPerson', 'image', 'description'
  ];

  if (!tripCode) {
    return res.status(400).json({ message: 'Trip code is required' });
  }

  const updates = {};
  for (const field of fields) {
    if (req.body[field] !== undefined) {
      updates[field] = req.body[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    return res.status(400).json({ message: 'No trip fields provided' });
  }

  try {
    const trip = await Trip.findOneAndUpdate(
      { code: tripCode },
      { $set: updates },
      { new: true, runValidators: true }
    );

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(200).json(trip);
  } catch (err) {
    console.error('Error updating trip:', err);
    return res.status(500).json({ message: 'Unable to update trip' });
  }
};

// DELETE /api/trips/:tripCode - delete a trip
const tripsDeleteTrip = async (req, res) => {
  const { tripCode } = req.params;

  if (!tripCode) {
    return res.status(400).json({ message: 'Trip code is required' });
  }

  try {
    const trip = await Trip.findOneAndDelete({ code: tripCode });

    if (!trip) {
      return res.status(404).json({ message: 'Trip not found' });
    }

    return res.status(200).json({
      message: 'Trip deleted successfully',
      code: trip.code
    });
  } catch (err) {
    console.error('Error deleting trip:', err);
    return res.status(500).json({ message: 'Unable to delete trip' });
  }
};

module.exports = {
  tripsList,
  tripsFindByCode,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};
