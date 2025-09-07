import mongoose from 'mongoose';

const UtilityPointSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  type: { // e.g., 'water_pump', 'transformer', 'security_camera', 'waste_disposal'
    type: String,
    required: true,
  },
  latitude: {
    type: Number,
    required: true,
  },
  longitude: {
    type: Number,
    required: true,
  },
  status: { // e.g., 'operational', 'under_maintenance', 'faulty'
    type: String,
    enum: ['operational', 'under_maintenance', 'faulty'],
    default: 'operational',
  },
  description: String,
  lastMaintenance: Date,
  assignedTo: { // e.g., maintenance staff
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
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

const UtilityPoint = mongoose.model('UtilityPoint', UtilityPointSchema);

export default UtilityPoint;