import { useState } from 'react';
import axios from 'axios';

export default function BookingForm({ event, onSuccess, onCancel, userEmail, setUserEmail }) {
  const [formData, setFormData] = useState({
    name: '',
    email: userEmail,
    tickets: 1,
    skip_queue: false,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const availableTickets = event.capacity - event.booked;
  const ticketOptions = Array.from({ length: Math.min(availableTickets, 10) }, (_, i) => i + 1);

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.tickets) {
      setError('Compila tutti i campi');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/bookings', {
        event_id: event.id,
        name: formData.name,
        email: formData.email,
        tickets: formData.tickets,
        skip_queue: formData.skip_queue,
      });

      setUserEmail(formData.email);
      setSuccess(true);
      
      setTimeout(() => {
        onSuccess();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Errore nella prenotazione');
    }

    setLoading(false);
  }

  if (success) {
    return (
      <div className="booking-form">
        <div className="success-message">
          <h2>✅ Prenotazione Confermata!</h2>
          <p>Un email di conferma è stato inviato a {formData.email}</p>
          <p style={{marginTop: '1rem', fontSize: '0.95rem'}}>
            {formData.skip_queue && '🚀 Skip queue attivato!'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="booking-form">
      <h2>Prenota per: {event.title}</h2>
      
      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nome Completo *</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Es: Mario Rossi"
          />
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="tuo@email.com"
          />
        </div>

        <div className="form-group">
          <label>Numero Biglietti *</label>
          <select
            value={formData.tickets}
            onChange={(e) => setFormData({...formData, tickets: parseInt(e.target.value)})}
          >
            {ticketOptions.map(num => (
              <option key={num} value={num}>{num} {num === 1 ? 'biglietto' : 'biglietti'}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <div className="skip-queue-info">
            <strong>💎 Skip Queue</strong>
            <p>Aggiungi +€5 per saltare la fila all'ingresso</p>
          </div>
          <div className="checkbox-group">
            <input
              type="checkbox"
              id="skip_queue"
              checked={formData.skip_queue}
              onChange={(e) => setFormData({...formData, skip_queue: e.target.checked})}
            />
            <label htmlFor="skip_queue">Attiva Skip Queue (+€5)</label>
          </div>
        </div>

        <div style={{background: '#f9f9f9', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
            <span>Biglietti ({formData.tickets}x)</span>
            <strong>€{(event.price * formData.tickets).toFixed(2)}</strong>
          </div>
          {formData.skip_queue && (
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem'}}>
              <span>Skip Queue</span>
              <strong>€{(5 * formData.tickets).toFixed(2)}</strong>
            </div>
          )}
          <div style={{borderTop: '1px solid #ddd', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between'}}>
            <span style={{fontWeight: '600'}}>Totale</span>
            <strong style={{fontSize: '1.2rem', color: '#667eea'}}>
              €{(event.price * formData.tickets + (formData.skip_queue ? 5 * formData.tickets : 0)).toFixed(2)}
            </strong>
          </div>
        </div>

        <div className="form-buttons">
          <button type="submit" className="btn-submit" disabled={loading}>
            {loading ? 'Elaborazione...' : 'Conferma Prenotazione'}
          </button>
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Annulla
          </button>
        </div>
      </form>
    </div>
  );
}
