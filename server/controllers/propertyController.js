// server/controllers/propertyController.js
import Property from'../models/Property.js';
import geocoding from '@googlemaps/google-maps-services-js'; // Assuming this is set up or you have a geocoding service

// Helper to sanitize and normalize search inputs
const normalizeSearchQuery = (query) => {
  if (!query) return '';
  return query.toLowerCase().trim();
};

// @desc    Get all properties (public access)
// @route   GET /api/properties/public
// @access  Public
export const getAllProperties = async (req, res, next) => {}

export const getAllPropertiesPublic = async (req, res, next) => {}

export const getPublicProperties = async (req, res, next) => {
  try {
    const {
      search,
      type,
      status, // New: Property status filter
      minRentalPrice, // New: Min rental price
      maxRentalPrice, // New: Max rental price
      minBedrooms,    // New: Min bedrooms
      maxBedrooms,    // New: Max bedrooms
      sortBy,         // New: Field to sort by
      sortOrder       // New: Sort order (asc/desc)
    } = req.query;

    let query = {};

    // Existing search logic for address or type
    if (search) {
      const normalizedSearch = normalizeSearchQuery(search);
      query.$or = [
        { address: { $regex: normalizedSearch, $options: 'i' } },
        { type: { $regex: normalizedSearch, $options: 'i' } },
      ];
    }

    // Existing type filter
    if (type && type !== 'all') {
      query.type = type;
    }

    // New: Property status filter
    if (status && status !== 'all') {
      query.status = status;
    }

    // New: Rental Price Range
    if (minRentalPrice || maxRentalPrice) {
      query.rentalPrice = {};
      if (minRentalPrice) {
        query.rentalPrice.$gte = parseFloat(minRentalPrice);
      }
      if (maxRentalPrice) {
        query.rentalPrice.$lte = parseFloat(maxRentalPrice);
      }
    }

    // New: Bedrooms Range
    if (minBedrooms || maxBedrooms) {
      query.bedrooms = {};
      if (minBedrooms) {
        query.bedrooms.$gte = parseInt(minBedrooms);
      }
      if (maxBedrooms) {
        query.bedrooms.$lte = parseInt(maxBedrooms);
      }
    }

    let sort = {};
    if (sortBy) {
      sort[sortBy] = sortOrder === 'desc' ? -1 : 1;
    } else {
      // Default sort (e.g., by creation date or a common field)
      sort.createdAt = -1; // Newest first by default
    }

    const properties = await Property.find(query).sort(sort);

    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
};


// @desc    Get all properties for admin/estate manager
// @route   GET /api/properties
// @access  Private (estate_manager)
export const getProperties = async (req, res, next) => {
  try {
    const properties = await Property.find();
    res.status(200).json(properties);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single property
// @route   GET /api/properties/:id
// @access  Public
export const getProperty = async (req, res, next) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Add new property
// @route   POST /api/properties
// @access  Private (estate_manager)
export const addProperty = async (req, res, next) => {
  try {
    const { address, type, bedrooms, bathrooms, squareFootage, rentalPrice, purchasePrice, status } = req.body;

    // Optional: Geocode the address if latitude and longitude are not provided
    let latitude = req.body.latitude;
    let longitude = req.body.longitude;

    if (!latitude || !longitude) {
      if (address) {
        // Assuming you have a geocoding service/utility set up.
        // If not, this part needs to be implemented.
        try {
          // Replace with your actual geocoding call
          // For example, if you use @googlemaps/google-maps-services-js:
          const geoRes = await geocoding.geocode({ address: address, key: process.env.Maps_API_KEY });
           if (geoRes.data.results.length > 0) {
             latitude = geoRes.data.results[0].geometry.location.lat;
            longitude = geoRes.data.results[0].geometry.location.lng;
          } else {
            return res.status(400).json({ message: 'Could not geocode address.' });
          }
          // For now, let's simulate if no external geocoding is set up
          console.warn("No latitude/longitude provided and no geocoding service set up. Property might be saved without coordinates.");
          latitude = 0; // Placeholder
          longitude = 0; // Placeholder
        } catch (geoError) {
          console.error("Geocoding failed:", geoError);
          return res.status(400).json({ message: 'Failed to geocode address provided.' });
        }
      } else {
        return res.status(400).json({ message: 'Address or Latitude/Longitude is required.' });
      }
    }


    const newProperty = new Property({
      address,
      type,
      bedrooms: bedrooms ? parseInt(bedrooms) : undefined,
      bathrooms: bathrooms ? parseInt(bathrooms) : undefined,
      squareFootage: squareFootage ? parseInt(squareFootage) : undefined,
      rentalPrice: rentalPrice ? parseFloat(rentalPrice) : undefined,
      purchasePrice: purchasePrice ? parseFloat(purchasePrice) : undefined,
      latitude,
      longitude,
      status: status || 'vacant', // Default status
    });

    const property = await newProperty.save();
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
};

// @desc    Update property
// @route   PUT /api/properties/:id
// @access  Private (estate_manager)
export const updateProperty = async (req, res, next) => {
  try {
    const { address, type, bedrooms, bathrooms, squareFootage, rentalPrice, purchasePrice, latitude, longitude, status } = req.body;

    const updatedProperty = await Property.findByIdAndUpdate(
      req.params.id,
      { address, type, bedrooms, bathrooms, squareFootage, rentalPrice, purchasePrice, latitude, longitude, status },
      { new: true, runValidators: true }
    );

    if (!updatedProperty) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json(updatedProperty);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete property
// @route   DELETE /api/properties/:id
// @access  Private (estate_manager)
export const deleteProperty = async (req, res, next) => {
  try {
    const property = await Property.findByIdAndDelete(req.params.id);
    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }
    res.status(200).json({ message: 'Property removed' });
  } catch (error) {
    next(error);
  }
};