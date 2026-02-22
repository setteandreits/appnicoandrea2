export default function EventDetail({ event, onBack, onBookingOpen }) {
  return (
    <div className="event-detail">
      <button className="btn-back" onClick={onBack}>← Torna agli eventi</button>
      
      <img src={event.image} alt={event.title} className="detail-image" />
      
      <div className="detail-header">
        <span className="event-type">{event.type}</span>
        <h1 className="detail-title">{event.title}</h1>
      </div>

      <div className="detail-info">
        <div className="info-item">
          <div className="info-label">📅 DATA</div>
          <div className="info-value">{new Date(event.date).toLocaleDateString('it-IT')}</div>
        </div>
        <div className="info-item">
          <div className="info-label">⏰ ORA</div>
          <div className="info-value">{event.time}</div>
        </div>
        <div className="info-item">
          <div className="info-label">📍 LUOGO</div>
          <div className="info-value">{event.location}</div>
        </div>
        <div className="info-item">
          <div className="info-label">💰 PREZZO</div>
          <div className="info-value">€{event.price.toFixed(2)}</div>
        </div>
        <div className="info-item">
          <div className="info-label">👥 POSTI</div>
          <div className="info-value">{event.capacity - event.booked} disponibili</div>
        </div>
        <div className="info-item">
          <div className="info-label">📊 DISPONIBILITÀ</div>
          <div className="info-value">
            {Math.round((1 - (event.booked / event.capacity)) * 100)}% liberi
          </div>
        </div>
      </div>

      <div style={{marginBottom: '2rem'}}>
        <h3>Descrizione</h3>
        <p style={{marginTop: '1rem', lineHeight: '1.6', color: '#666'}}>
          {event.description}
        </p>
      </div>

      <button 
        className="btn btn-book" 
        style={{width: '100%', padding: '1rem', fontSize: '1.1rem'}}
        onClick={onBookingOpen}
        disabled={event.capacity - event.booked <= 0}
      >
        {event.capacity - event.booked > 0 ? 'Prenota Biglietto' : 'Esaurito'}
      </button>
    </div>
  );
}
