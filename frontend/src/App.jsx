import { useEffect, useState } from 'react';
import axios from 'axios';
import EventList from './components/EventList';
import EventDetail from './components/EventDetail';
import BookingForm from './components/BookingForm';
import BookingsList from './components/BookingsList';
import AdminPanel from './components/AdminPanel';
import './App.css';

export default function App() {
  const [events, setEvents] = useState([]);
  const [eventTypes, setEventTypes] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showBooking, setShowBooking] = useState(false);
  const [showBookings, setShowBookings] = useState(false);
  const [showAdmin, setShowAdmin] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [loading, setLoading] = useState(false);

  // Filters
  const [filters, setFilters] = useState({
    city: 'Roma',
    type: '',
    date: '',
  });

  useEffect(() => {
    fetchEvents();
    fetchTypes();
  }, [filters]);

  async function fetchEvents() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.city) params.append('city', filters.city);
      if (filters.type) params.append('type', filters.type);
      if (filters.date) params.append('date', filters.date);

      const response = await axios.get(`/api/events?${params}`);
      setEvents(response.data);
    } catch (error) {
      console.error('Error fetching events:', error);
    }
    setLoading(false);
  }

  async function fetchTypes() {
    try {
      const response = await axios.get('/api/types');
      setEventTypes(response.data);
    } catch (error) {
      console.error('Error fetching types:', error);
    }
  }

  function handleSelectEvent(event) {
    setSelectedEvent(event);
    setShowBooking(false);
  }

  function handleBookNow(event) {
    setSelectedEvent(event);
    setShowBooking(true);
  }

  function handleBookingSuccess() {
    setShowBooking(false);
    setSelectedEvent(null);
    fetchEvents();
  }

  return (
    <div className="app">
      <header className="header">
        <h1>🎉 Event Manager</h1>
        <p>Scopri gli eventi più vicini a te</p>
      </header>

      <nav className="nav">
        <button 
          className={!showAdmin ? 'active' : ''} 
          onClick={() => setShowAdmin(false)}
        >
          Cerca Eventi
        </button>
        <button 
          onClick={() => {
            setShowBookings(!showBookings);
            setShowAdmin(false);
          }}
        >
          Le Mie Prenotazioni
        </button>
        <button 
          className={showAdmin ? 'active' : ''} 
          onClick={() => setShowAdmin(true)}
        >
          Admin Panel
        </button>
      </nav>

      <main className="main">
        {showAdmin ? (
          <AdminPanel onEventCreated={fetchEvents} />
        ) : showBookings ? (
          <BookingsList userEmail={userEmail} />
        ) : selectedEvent ? (
          <EventDetail 
            event={selectedEvent} 
            onBack={() => setSelectedEvent(null)}
            onBook={() => handleBookNow(selectedEvent)}
            onBookingOpen={() => setShowBooking(true)}
          />
        ) : (
          <div className="container">
            <div className="filters">
              <div className="filter-group">
                <label>Tipo di Evento</label>
                <select 
                  value={filters.type}
                  onChange={(e) => setFilters({...filters, type: e.target.value})}
                >
                  <option value="">Tutti i tipi</option>
                  {eventTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div className="filter-group">
                <label>Data</label>
                <input 
                  type="date"
                  value={filters.date}
                  onChange={(e) => setFilters({...filters, date: e.target.value})}
                />
              </div>

              <button 
                className="btn-search"
                onClick={() => {
                  setFilters({...filters, date: ''});
                  setFilters({...filters, type: ''});
                }}
              >
                Resetta Filtri
              </button>
            </div>

            {showBooking && selectedEvent ? (
              <BookingForm 
                event={selectedEvent}
                onSuccess={handleBookingSuccess}
                onCancel={() => setShowBooking(false)}
                userEmail={userEmail}
                setUserEmail={setUserEmail}
              />
            ) : (
              <>
                {loading ? (
                  <p className="loading">Caricamento eventi...</p>
                ) : events.length === 0 ? (
                  <p className="no-events">Nessun evento trovato</p>
                ) : (
                  <EventList 
                    events={events}
                    onSelectEvent={handleSelectEvent}
                    onBookNow={handleBookNow}
                  />
                )}
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
