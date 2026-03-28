import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { appointmentService, doctorService } from '../services/api';
import './PatientDashboard.css';

const PatientDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    doctorId: '',
    appointmentDate: '',
    timeSlot: '',
    reason: '',
    consultationType: 'in-person'
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [appointmentsRes, doctorsRes] = await Promise.all([
        appointmentService.getAppointments(),
        doctorService.getAllDoctors()
      ]);
      setAppointments(appointmentsRes.data);
      setDoctors(doctorsRes.data);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    try {
      await appointmentService.bookAppointment(formData);
      setShowBookingForm(false);
      setFormData({
        doctorId: '',
        appointmentDate: '',
        timeSlot: '',
        reason: '',
        consultationType: 'in-person'
      });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book appointment');
    }
  };

  const handleCancelAppointment = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentService.cancelAppointment(appointmentId);
        fetchData();
      } catch (err) {
        setError('Failed to cancel appointment');
      }
    }
  };

  if (loading) return <div className="dashboard">Loading...</div>;

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>Patient Dashboard</h1>
        <div>
          <span>{user?.name}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-container">
        {error && <div className="error-message">{error}</div>}

        <section className="section">
          <h2>Your Appointments</h2>
          {appointments.length === 0 ? (
            <p>No appointments yet</p>
          ) : (
            <div className="appointments-list">
              {appointments.map((apt) => (
                <div key={apt._id} className="appointment-card">
                  <h3>Dr. {apt.doctorId?.userId?.name || 'Doctor'}</h3>
                  <p>Date: {new Date(apt.appointmentDate).toLocaleDateString()}</p>
                  <p>Time: {apt.timeSlot}</p>
                  <p>Type: {apt.consultationType}</p>
                  <p>Status: <span className={`status ${apt.status}`}>{apt.status}</span></p>
                  {apt.status === 'scheduled' && (
                    <button
                      className="btn-danger"
                      onClick={() => handleCancelAppointment(apt._id)}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="section">
          <h2>Book New Appointment</h2>
          {!showBookingForm ? (
            <button className="btn-primary" onClick={() => setShowBookingForm(true)}>
              Book Appointment
            </button>
          ) : (
            <form className="booking-form" onSubmit={handleBookAppointment}>
              <select
                value={formData.doctorId}
                onChange={(e) => setFormData({ ...formData, doctorId: e.target.value })}
                required
              >
                <option value="">Select Doctor</option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    Dr. {doc.userId?.name || 'Unknown'} - {doc.specialization}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={formData.appointmentDate}
                onChange={(e) => setFormData({ ...formData, appointmentDate: e.target.value })}
                required
              />
              <input
                type="time"
                value={formData.timeSlot}
                onChange={(e) => setFormData({ ...formData, timeSlot: e.target.value })}
                required
              />
              <textarea
                placeholder="Reason for visit"
                value={formData.reason}
                onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
              />
              <select
                value={formData.consultationType}
                onChange={(e) => setFormData({ ...formData, consultationType: e.target.value })}
              >
                <option value="in-person">In-Person</option>
                <option value="online">Online</option>
              </select>
              <button type="submit" className="btn-primary">Book</button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setShowBookingForm(false)}
              >
                Cancel
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

export default PatientDashboard;
