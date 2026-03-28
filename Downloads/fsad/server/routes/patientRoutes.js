const express = require('express');
const {
  getPatientProfile,
  updatePatientProfile
} = require('../controllers/patientController');
const { auth, isPatient } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', auth, getPatientProfile);
router.put('/profile', auth, isPatient, updatePatientProfile);

module.exports = router;
