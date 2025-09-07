import mongoose from 'mongoose';

const PropertySchema = new mongoose.Schema({
  address: {
    type: String,
    required: true,
    unique: true, // Assuming each property has a unique address
  },
  type: {
        type: String,
        enum: ['shops', 'duplex', 'flat', 'hotels', 'schools','batcher'],
        required: true,
    },
  bedrooms: {
    type: Number,
    required: function() { return this.type === 'residential'; } // Required only for residential
  },
  bathrooms: {
    type: Number,
    required: function() { return this.type === 'residential'; } // Required only for residential
  },
  squareFootage: {
    type: Number,
    required: true,
  },
  status: {
        type: String,
        enum: ['occupied', 'vacant', 'for_rent', 'for_sale'],
        default: 'vacant',
    },
    levyRates: {
        monthlyService: { type: Number, default: 0 },
        securityLevy: { type: Number, default: 0 },
        annualGroundRent: { type: Number, default: 0 },
    },
  currentTenant: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null, // Null if vacant
  },
   owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false, // Can be vacant
    },
  // Geo-spatial data for map
   geoLocation: {
        type: {
            type: String, // Must be 'Point' or 'Polygon' etc.
            enum: ['Point', 'Polygon'], // 'Point' for simple marker, 'Polygon' for outline
            required: true,
        },
        coordinates: {
            type: Array, // [longitude, latitude] for Point, or array of arrays for Polygon
            required: true,
        },
    },
  // Additional fields as needed for a property
  status: { // E.g., 'occupied', 'vacant', 'under_maintenance'
    type: String,
    enum: ['occupied', 'vacant', 'under_maintenance'],
    default: 'vacant',
  },
  description: String,
  rentalPrice: Number,
  purchasePrice: Number,
  images: [String], // Array of image URLs
  amenities: [String], // e.g., 'swimming_pool', 'gym', 'parking'
  landlord: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  currentTenant: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: false, // Can be vacant
    },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

PropertySchema.index({ geoLocation: '2dsphere' });
PropertySchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});
const Property = mongoose.model('Property', PropertySchema);

export default  Property;


