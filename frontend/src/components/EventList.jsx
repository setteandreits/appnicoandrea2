export default function EventList({ events, onSelectEvent, onBookNow }) {
  return (
    <div className="events-grid">
      {events.map(event => (
        <div key={event.id} className="event-card">
          <img src={event.image} alt={event.title} className="event-image" />
          <div className="event-content">
            <span className="event-type">{event.type}</span>
            <h3 className="event-title">{event.title}</h3>
            <div className="event-meta">
              📅 {new Date(event.date).toLocaleDateString('it-IT')} - {event.time}
            </div>
            <div className="event-meta">
              📍 {event.location}
            </div>
            <div className="event-price">€{event.price.toFixed(2)}</div>
            <div className="event-capacity">
              {event.capacity - event.booked} posti disponibili su {event.capacity}
            </div>
            <div className="btn-group">
              <button 
                className="btn btn-details"
                onClick={() => onSelectEvent(event)}
              >
                Dettagli
              </button>
              <button 
                className="btn btn-book"
                onClick={() => onBookNow(event)}
                disabled={event.capacity - event.booked <= 0}
              >
                Prenota
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
