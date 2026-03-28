const express = require('express');
const {
  getAllDoctors,
  getDoctorById,
  getDoctorsBySpecialization,
  updateDoctorProfile
} = require('../controllers/doctorController');
const { auth, isDoctor } = require('../middleware/auth');

const router = express.Router();

router.get('/', getAllDoctors);
router.get('/specialization/:specialization', getDoctorsBySpecialization);
router.get('/:doctorId', getDoctorById);
router.put('/profile', auth, isDoctor, updateDoctorProfile);

module.exports = router;
