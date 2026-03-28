const Doctor = require('../models/Doctor');

exports.getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find()
      .populate('userId', 'name email phone');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.doctorId)
      .populate('userId', 'name email phone');
    
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor not found' });
    }
    
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDoctorsBySpecialization = async (req, res) => {
  try {
    const { specialization } = req.params;
    const doctors = await Doctor.find({ specialization })
      .populate('userId', 'name email phone');
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ userId: req.userId });
    
    if (!doctor) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }
    
    const { specialization, license, experience, hospital, availability, consultationFee } = req.body;
    
    if (specialization) doctor.specialization = specialization;
    if (license) doctor.license = license;
    if (experience) doctor.experience = experience;
    if (hospital) doctor.hospital = hospital;
    if (availability) doctor.availability = availability;
    if (consultationFee) doctor.consultationFee = consultationFee;
    
    await doctor.save();
    
    res.json({
      message: 'Doctor profile updated successfully',
      doctor
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
