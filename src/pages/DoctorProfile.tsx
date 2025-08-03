import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import doctorsData from '../data/doctors.json';
import { Doctor } from '../types/Doctor';
import '../styles/DoctorProfile.css';

const DoctorProfile: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const doctor: Doctor | undefined = doctorsData.find(
    (doc) => doc.id === Number(id)
  );

  if (!doctor) {
    return <p>Doctor not found.</p>;
  }

  return (
    <div className="profile-container">
      <img src={doctor.image} alt={doctor.name} className="profile-image" />
      <div className="profile-details">
        <h2>{doctor.name}</h2>
        <p><strong>Specialization:</strong> {doctor.specialization}</p>
        <p><strong>Status:</strong> <span style={{ color: doctor.available ? 'green' : 'red' }}>{doctor.available ? 'Available' : 'Unavailable'}</span></p>
        <p><strong>Bio:</strong> {doctor.bio}</p>
        <button className="book-btn" onClick={() => navigate(`/book/${doctor.id}`)}>
          Book Appointment
        </button>
      </div>
    </div>
  );
};

export default DoctorProfile;
