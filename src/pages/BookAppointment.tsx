import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import doctorsData from '../data/doctors.json';
import { Doctor } from '../types/Doctor';
import '../styles/BookAppointment.css';

const BookAppointment: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const doctor: Doctor | undefined = doctorsData.find((doc) => doc.id === Number(id));

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [datetime, setDatetime] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);

    // Optional: Send appointment to backend or console log
    console.log({ name, email, datetime, doctor });
  };

  if (!doctor) return <p>Doctor not found.</p>;

  return (
    <div className="book-container">
      <h2>Book Appointment with {doctor.name}</h2>

      {confirmed ? (
        <div className="confirmation">
          <h3>Appointment Confirmed!</h3>
          <p>Thank you, {name}. Your appointment is booked for:</p>
          <p><strong>{new Date(datetime).toLocaleString()}</strong></p>
          <p>Confirmation sent to: {email}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="book-form">
          <label>
            Patient Name:
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
          </label>

          <label>
            Email:
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Appointment Date & Time:
            <input type="datetime-local" value={datetime} onChange={(e) => setDatetime(e.target.value)} required />
          </label>

          <button type="submit">Confirm Appointment</button>
        </form>
      )}
    </div>
  );
};

export default BookAppointment;
