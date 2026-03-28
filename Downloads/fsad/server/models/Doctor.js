const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  specialization: {
    type: String,
    required: true
  },
  license: {
    type: String,
    required: true,
    unique: true
  },
  experience: Number,
  hospital: String,
  availability: {
    monday: { from: String, to: String, available: Boolean },
    tuesday: { from: String, to: String, available: Boolean },
    wednesday: { from: String, to: String, available: Boolean },
    thursday: { from: String, to: String, available: Boolean },
    friday: { from: String, to: String, available: Boolean },
    saturday: { from: String, to: String, available: Boolean },
    sunday: { from: String, to: String, available: Boolean }
  },
  consultationFee: Number,
  rating: {
    type: Number,
    default: 0
  },
  totalPatients: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Doctor', doctorSchema);
