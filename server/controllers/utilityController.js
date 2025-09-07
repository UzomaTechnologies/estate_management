import UtilityPoint from '../models/UtilityPoint.js';
import { io } from '../server.js'; // Import io instance for WebSocket communication)

// @desc    Get all utility points for public map view
// @route   GET /api/utilities/public
// @access  Public
export const getAllUtilityPointsPublic = async (req, res) => {
  try {
const {
      search,
      type,
      status, // New: Utility status filter
      sortBy, // New: Field to sort by
      sortOrder // New: Sort order (asc/desc)
    } = req.query;

    let query = {};

    // Existing search logic for name or type
    if (search) {
      const normalizedSearch = normalizeSearchQuery(search);
      query.$or = [
        { name: { $regex: normalizedSearch, $options: 'i' } },
        { type: { $regex: normalizedSearch, $options: 'i' } },
      ];
    }

    // Existing type filter
    if (type && type !== 'all') {
      query.type = type;
    }

    // New: Utility status filter
    if (status && status !== 'all') {
      query.status = status;
    }

    let sort = {};
    if (sortBy) {
      sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
    } else {
      // Default sort (e.g., by creation date or a common field)
      sort.createdAt = -1; // Newest first by default
    }

    const utilityPoint = await UtilityPoint.find(query).sort(sort);

    res.status(200).json(utilityPoint);
  } catch (error) {
    next(error);
  }



   // const utilityPoints = await UtilityPoint.find({}).select('name type latitude longitude status');
    //res.json(utilityPoints);
  //} catch (error) {
    //console.error('Error fetching public utility points:', error);
    //res.status(500).json({ message: 'Server error' });
//  }
};

// @desc    Create a new utility point
// @route   POST /api/utilities
// @access  Private (estate_manager, maintenance_staff)
export const createUtilityPoint = async (req, res) => {
  const { name, type, latitude, longitude, status, description, lastMaintenance, assignedTo } = req.body;

  try {
    const newUtilityPoint = new UtilityPoint({
      name,
      type,
      latitude,
      longitude,
      status,
      description,
      lastMaintenance,
      assignedTo,
    });
    const utilityPoint = await newUtilityPoint.save();
    res.status(201).json(utilityPoint);
  } catch (error) {
    console.error('Error creating utility point:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get utility point by ID
// @route   GET /api/utilities/:id
// @access  Private
export const getUtilityPointById = async (req, res) => {
  try {
    const utilityPoint = await UtilityPoint.findById(req.params.id);
    if (!utilityPoint) {
      return res.status(404).json({ message: 'Utility point not found' });
    }
    res.json(utilityPoint);
  } catch (error) {
    console.error('Error fetching utility point by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update utility point

export const updateUtilityPoint = async (req, res) => {
  const { name, type, latitude, longitude, status, description, lastMaintenance, assignedTo } = req.body;

  try {
    let utilityPoint = await UtilityPoint.findById(req.params.id);
    if (!utilityPoint) {
      return res.status(404).json({ message: 'Utility point not found' });
    }

    // Check if status has changed
    const oldStatus = utilityPoint.status;
    const newStatus = status || utilityPoint.status;
    const statusChanged = oldStatus !== newStatus;

    utilityPoint.name = name || utilityPoint.name;
    utilityPoint.type = type || utilityPoint.type;
    utilityPoint.latitude = latitude !== undefined ? latitude : utilityPoint.latitude;
    utilityPoint.longitude = longitude !== undefined ? longitude : utilityPoint.longitude;
    utilityPoint.status = newStatus; // Use newStatus
    utilityPoint.description = description || utilityPoint.description;
    utilityPoint.lastMaintenance = lastMaintenance || utilityPoint.lastMaintenance;
    utilityPoint.assignedTo = assignedTo || utilityPoint.assignedTo;
    utilityPoint.updatedAt = Date.now();

    await utilityPoint.save();

    // Emit WebSocket event if status has changed
    if (statusChanged && io) { // Ensure io instance is available
        io.emit('utilityStatusUpdate', {
            _id: utilityPoint._id,
            status: utilityPoint.status,
            name: utilityPoint.name, // Send minimal data required for frontend update
            type: utilityPoint.type,
            latitude: utilityPoint.latitude,
            longitude: utilityPoint.longitude,
        });
        console.log(`Emitted 'utilityStatusUpdate' for ID: ${utilityPoint._id}, New Status: ${utilityPoint.status}`);
    }

    res.json(utilityPoint);
  } catch (error) {
    console.error('Error updating utility point:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
// @route   PUT /api/utilities/:id
// @access  Private (estate_manager, maintenance_staff)


// @desc    Delete utility point
// @route   DELETE /api/utilities/:id
// @access  Private (estate_manager)
export const deleteUtilityPoint = async (req, res) => {
  try {
    const utilityPoint = await UtilityPoint.findById(req.params.id);
    if (!utilityPoint) {
      return res.status(404).json({ message: 'Utility point not found' });
    }

    await UtilityPoint.deleteOne({ _id: req.params.id }); // Using deleteOne for Mongoose 6+
    res.json({ message: 'Utility point removed' });
  } catch (error) {
    console.error('Error deleting utility point:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


// Helper to sanitize and normalize search inputs
const normalizeSearchQuery = (query) => {
  if (!query) return '';
  return query.toLowerCase().trim();
};