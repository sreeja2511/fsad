import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { appointmentService, doctorService } from '../services/api';
import './DoctorDashboard.css';

const DoctorDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [profileData, setProfileData] = useState({
    specialization: '',
    license: '',
    experience: '',
    hospital: '',
    consultationFee: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    setLoading(true);
    try {
      const res = await appointmentService.getAppointments();
      setAppointments(res.data);
    } catch (err) {
      setError('Failed to fetch appointments');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await doctorService.updateProfile(profileData);
      setShowProfileForm(false);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  const handleCompleteAppointment = async (appointmentId) => {
    try {
      // This would need an endpoint to mark as completed
      fetchAppointments();
    } catch (err) {
      setError('Failed to update appointment');
    }
  };

  if (loading) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>Doctor Dashboard</h1>
        <div>
          <span>{user?.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        {error && <div className="error-message">{error}</div>}

        <section className="section">
          <h2>Your Profile</h2>
          {!showProfileForm ? (
            <button className="btn-primary" onClick={() => setShowProfileForm(true)}>
              Update Profile
            </button>
          ) : (
            <form className="profile-form" onSubmit={handleUpdateProfile}>
              <input
                type="text"
                placeholder="Specialization"
                value={profileData.specialization}
                onChange={(e) => setProfileData({ ...profileData, specialization: e.target.value })}
              />
              <input
                type="text"
                placeholder="License Number"
                value={profileData.license}
                onChange={(e) => setProfileData({ ...profileData, license: e.target.value })}
              />
              <input
                type="number"
                placeholder="Years of Experience"
                value={profileData.experience}
                onChange={(e) => setProfileData({ ...profileData, experience: e.target.value })}
              />
              <input
                type="text"
                placeholder="Hospital"
                value={profileData.hospital}
                onChange={(e) => setProfileData({ ...profileData, hospital: e.target.value })}
              />
              <input
                type="number"
                placeholder="Consultation Fee"
                value={profileData.consultationFee}
                onChange={(e) => setProfileData({ ...profileData, consultationFee: e.target.value })}
              />
              <button type="submit" className="btn-primary">Save</button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowProfileForm(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </section>

        <section className="section">
          <h2>Scheduled Appointments</h2>
          {appointments.filter(a => a.status === 'scheduled').length === 0 ? (
            <p>No scheduled appointments</p>
          ) : (
            <div className="appointments-list">
              {appointments
                .filter(a => a.status === 'scheduled')
                .map((apt) => (
                  <div key={apt._id} className="appointment-card">
                    <h3>Patient: {apt.patientId?.userId?.name || 'Patient'}</h3>
                    <p>Date: {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                    <p>Time: {apt.timeSlot}</p>
                    <p>Type: {apt.consultationType}</p>
                    <p>Reason: {apt.reason}</p>
                    <button
                      className="btn-primary"
                      onClick={() => handleCompleteAppointment(apt._id)}
                    >
                      Mark as Complete
                    </button>
                  </div>
                ))}
            </div>
          )}
        </section>

        <section className="section">
          <h2>Appointment History</h2>
          <div className="appointments-list">
            {appointments
              .filter(a => a.status !== 'scheduled')
              .map((apt) => (
                <div key={apt._id} className="appointment-card">
                  <h3>Patient: {apt.patientId?.userId?.name || 'Patient'}</h3>
                  <p>Date: {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                  <p>Status: <span className={`status ${apt.status}`}>{apt.status}</span></p>
                </div>
              ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default DoctorDashboard;
