import { useEffect, useState } from 'react';
import axios from 'axios';

export default function BookingsList({ userEmail }) {
  const [bookings, setBookings] = useState([]);
  const [email, setEmail] = useState(userEmail);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  async function searchBookings() {
    if (!email) return;
    
    setLoading(true);
    try {
      const response = await axios.get(`/api/bookings?email=${email}`);
      setBookings(response.data);
      setSearched(true);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
    setLoading(false);
  }

  return (
    <div className="bookings-list">
      <h2>Le Mie Prenotazioni</h2>
      
      <div style={{marginBottom: '2rem', display: 'flex', gap: '1rem'}}>
        <input
          type="email"
          placeholder="Inserisci la tua email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            flex: 1,
            padding: '0.75rem',
            border: '2px solid #e0e0e0',
            borderRadius: '6px',
            fontSize: '1rem'
          }}
        />
        <button 
          onClick={searchBookings}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          Cerca
        </button>
      </div>

      {loading && <p className="loading">Caricamento prenotazioni...</p>}

      {searched && bookings.length === 0 && !loading && (
        <p className="no-events">Nessuna prenotazione trovata</p>
      )}

      {bookings.map(booking => (
        <div key={booking.id} className="booking-item">
          <div className="booking-title">{booking.title}</div>
          <div className="booking-date">📅 {new Date(booking.date).toLocaleDateString('it-IT')} alle {booking.time}</div>
          <div style={{marginTop: '0.5rem', fontSize: '0.9rem', color: '#666'}}>
            🎟️ Biglietti: {booking.tickets}
            {booking.skip_queue && ' | 🚀 Skip queue attivato'}
          </div>
          <div style={{marginTop: '0.5rem', fontSize: '0.85rem', color: '#999'}}>
            Prenotato il: {new Date(booking.created_at).toLocaleDateString('it-IT')}
          </div>
        </div>
      ))}
    </div>
  );
}
