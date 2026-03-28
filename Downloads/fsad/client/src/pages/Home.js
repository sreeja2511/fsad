import React from 'react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <header className="hero">
        <div className="hero-content">
          <h1>Doctor Appointment Booking System</h1>
          <p>Simplify Your Healthcare Experience</p>
          <div className="hero-buttons">
            <a href="/login" className="btn btn-primary">Login</a>
            <a href="/register" className="btn btn-secondary">Register</a>
          </div>
        </div>
      </header>

      <section className="features">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Easy Booking</h3>
            <p>Book appointments with just a few clicks</p>
          </div>
          <div className="feature-card">
            <h3>Secure Authentication</h3>
            <p>Your data is protected with JWT encryption</p>
          </div>
          <div className="feature-card">
            <h3>Flexible Scheduling</h3>
            <p>Reschedule or cancel appointments anytime</p>
          </div>
          <div className="feature-card">
            <h3>Doctor Profiles</h3>
            <p>Browse doctor details and specializations</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
