const express = require('express');
const {
  getAppointments,
  bookAppointment,
  rescheduleAppointment,
  cancelAppointment,
  getAppointmentById
} = require('../controllers/appointmentController');
const { auth, isPatient, isDoctor } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getAppointments);
router.post('/', auth, isPatient, bookAppointment);
router.get('/:appointmentId', auth, getAppointmentById);
router.put('/:appointmentId', auth, rescheduleAppointment);
router.delete('/:appointmentId', auth, cancelAppointment);

module.exports = router;
