import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Doctor } from '../types/Doctor';
import doctorsData from '../data/doctors.json';
import '../styles/LandingPage.css';

const LandingPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    setDoctors(doctorsData);
    setFilteredDoctors(doctorsData);
  }, []);

  useEffect(() => {
    const filtered = doctors.filter((doc) =>
      doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredDoctors(filtered);
  }, [searchTerm, doctors]);

  return (
    <div className="landing-container">
      <h1>Available Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or specialization..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      <div className="doctor-list">
        {filteredDoctors.map((doctor) => (
          <div className="doctor-card" key={doctor.id}>
            <img src={doctor.image} alt={doctor.name} className="doctor-image" />
            <div className="doctor-details">
              <h3>{doctor.name}</h3>
              <p><strong>Specialization:</strong> {doctor.specialization}</p>
              <p>Status: <span style={{ color: doctor.available ? 'green' : 'red' }}>{doctor.available ? 'Available' : 'Unavailable'}</span></p>
              <Link to={`/doctor/${doctor.id}`} className="view-button">View Profile</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
