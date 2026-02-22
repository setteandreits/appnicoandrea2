import { useState } from 'react';
import axios from 'axios';

export default function AdminPanel({ onEventCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    type: 'Discoteca',
    date: '',
    time: '21:00',
    location: '',
    city: 'Roma',
    description: '',
    price: '',
    capacity: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const eventTypes = ['Discoteca', 'Concerto', 'Karaoke', 'Cover Band', 'Festival', 'Teatro', 'Spettacolo', 'Sport'];

  async function handleSubmit(e) {
    e.preventDefault();
    
    if (!formData.title || !formData.date || !formData.location || !formData.price || !formData.capacity) {
      setError('Compila tutti i campi obbligatori');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await axios.post('/api/admin/events', {
        ...formData,
        price: parseFloat(formData.price),
        capacity: parseInt(formData.capacity),
      });

      setSuccess(true);
      setFormData({
        title: '',
        type: 'Discoteca',
        date: '',
        time: '21:00',
        location: '',
        city: 'Roma',
        description: '',
        price: '',
        capacity: '',
      });

      setTimeout(() => {
        setSuccess(false);
        onEventCreated();
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.error || 'Errore nella creazione evento');
    }

    setLoading(false);
  }

  return (
    <div className="admin-panel">
      <h2>➕ Aggiungi Nuovo Evento</h2>
      
      {error && <div className="error">{error}</div>}
      {success && <div className="success-message">✅ Evento creato con successo!</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Titolo Evento *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            placeholder="Es: Notte in Discoteca"
          />
        </div>

        <div className="form-group">
          <label>Tipo di Evento *</label>
          <select
            value={formData.type}
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            {eventTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Data *</label>
          <input
            type="date"
            required
            value={formData.date}
            onChange={(e) => setFormData({...formData, date: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label>Ora *</label>
          <input
            type="time"
            value={formData.time}
            onChange={(e) => setFormData({...formData, time: e.target.value})}
          />
        </div>

        <div className="form-group">
          <label>Luogo *</label>
          <input
            type="text"
            required
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            placeholder="Es: Via Roma 123"
          />
        </div>

        <div className="form-group">
          <label>Città *</label>
          <input
            type="text"
            required
            value={formData.city}
            onChange={(e) => setFormData({...formData, city: e.target.value})}
            placeholder="Es: Roma"
          />
        </div>

        <div className="form-group">
          <label>Descrizione</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            placeholder="Descrivi l'evento..."
            style={{width: '100%', padding: '0.75rem', borderRadius: '6px', border: '2px solid #e0e0e0', fontFamily: 'inherit', minHeight: '100px'}}
          />
        </div>

        <div className="form-group">
          <label>Prezzo (€) *</label>
          <input
            type="number"
            step="0.01"
            required
            value={formData.price}
            onChange={(e) => setFormData({...formData, price: e.target.value})}
            placeholder="Es: 15.00"
          />
        </div>

        <div className="form-group">
          <label>Capacità (posti) *</label>
          <input
            type="number"
            required
            value={formData.capacity}
            onChange={(e) => setFormData({...formData, capacity: e.target.value})}
            placeholder="Es: 500"
          />
        </div>

        <button 
          type="submit" 
          className="btn-submit" 
          style={{width: '100%', padding: '0.75rem'}}
          disabled={loading}
        >
          {loading ? 'Creazione in corso...' : '✨ Crea Evento'}
        </button>
      </form>
    </div>
  );
}
