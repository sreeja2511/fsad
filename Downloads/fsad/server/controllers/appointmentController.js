const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const Patient = require('../models/Patient');

exports.getAppointments = async (req, res) => {
  try {
    const { role } = req;
    let appointments;
    
    if (role === 'doctor') {
      const doctor = await Doctor.findOne({ userId: req.userId });
      appointments = await Appointment.find({ doctorId: doctor._id })
        .populate('patientId')
        .sort({ appointmentDate: -1 });
    } else {
      const patient = await Patient.findOne({ userId: req.userId });
      appointments = await Appointment.find({ patientId: patient._id })
        .populate('doctorId')
        .sort({ appointmentDate: -1 });
    }
    
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.bookAppointment = async (req, res) => {
  try {
    const { doctorId, appointmentDate, timeSlot, reason, consultationType } = req.body;
    
    const patient = await Patient.findOne({ userId: req.userId });
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }
    
    // Check if time slot is available
    const existingAppointment = await Appointment.findOne({
      doctorId,
      appointmentDate,
      timeSlot,
      status: { $ne: 'cancelled' }
    });
    
    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }
    
    const appointment = new Appointment({
      patientId: patient._id,
      doctorId,
      appointmentDate,
      timeSlot,
      reason,
      consultationType: consultationType || 'in-person'
    });
    
    await appointment.save();
    
    // Update patient appointments count
    patient.AppointmentsCount += 1;
    await patient.save();
    
    res.status(201).json({
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.rescheduleAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    const { appointmentDate, timeSlot } = req.body;
    
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    // Check if new time slot is available
    const existingAppointment = await Appointment.findOne({
      doctorId: appointment.doctorId,
      appointmentDate,
      timeSlot,
      _id: { $ne: appointmentId },
      status: { $ne: 'cancelled' }
    });
    
    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is already booked' });
    }
    
    appointment.appointmentDate = appointmentDate;
    appointment.timeSlot = timeSlot;
    appointment.status = 'rescheduled';
    appointment.updatedAt = new Date();
    
    await appointment.save();
    
    res.json({
      message: 'Appointment rescheduled successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelAppointment = async (req, res) => {
  try {
    const { appointmentId } = req.params;
    
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    appointment.status = 'cancelled';
    appointment.updatedAt = new Date();
    
    await appointment.save();
    
    res.json({
      message: 'Appointment cancelled successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.appointmentId)
      .populate('patientId')
      .populate('doctorId');
    
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
