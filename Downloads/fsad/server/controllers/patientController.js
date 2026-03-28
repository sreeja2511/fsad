const Patient = require('../models/Patient');

exports.getPatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.userId })
      .populate('userId', 'name email phone');
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }
    
    res.json(patient);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updatePatientProfile = async (req, res) => {
  try {
    const patient = await Patient.findOne({ userId: req.userId });
    
    if (!patient) {
      return res.status(404).json({ message: 'Patient profile not found' });
    }
    
    const { dateOfBirth, gender, address, medicalHistory, emergencyContact, bloodType, allergies } = req.body;
    
    if (dateOfBirth) patient.dateOfBirth = dateOfBirth;
    if (gender) patient.gender = gender;
    if (address) patient.address = address;
    if (medicalHistory) patient.medicalHistory = medicalHistory;
    if (emergencyContact) patient.emergencyContact = emergencyContact;
    if (bloodType) patient.bloodType = bloodType;
    if (allergies) patient.allergies = allergies;
    
    await patient.save();
    
    res.json({
      message: 'Patient profile updated successfully',
      patient
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
