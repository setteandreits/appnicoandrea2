const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database setup
const dbPath = path.join(__dirname, 'events.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error opening database:', err);
  } else {
    console.log('Connected to SQLite database');
    initDB();
  }
});

// Initialize database
function initDB() {
  db.serialize(() => {
    // Events table
    db.run(`
      CREATE TABLE IF NOT EXISTS events (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        type TEXT NOT NULL,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        location TEXT NOT NULL,
        city TEXT NOT NULL,
        description TEXT,
        price REAL NOT NULL,
        capacity INTEGER NOT NULL,
        booked INTEGER DEFAULT 0,
        image TEXT
      )
    `);

    // Bookings table
    db.run(`
      CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_id INTEGER NOT NULL,
        email TEXT NOT NULL,
        name TEXT NOT NULL,
        tickets INTEGER NOT NULL,
        skip_queue BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(event_id) REFERENCES events(id)
      )
    `);

    // Insert sample data
    db.run(`SELECT COUNT(*) as count FROM events`, (err, row) => {
      if (row.count === 0) {
        const sampleEvents = [
          {
            title: "Notte in Discoteca - Club Empire",
            type: "Discoteca",
            date: "2026-02-21",
            time: "23:00",
            location: "Via Roma 123",
            city: "Roma",
            description: "Serata danzante con DJ internazionali",
            price: 15,
            capacity: 500,
            image: "https://via.placeholder.com/300?text=Discoteca"
          },
          {
            title: "Concerto Live - The Cosmic Waves",
            type: "Concerto",
            date: "2026-02-22",
            time: "21:00",
            location: "Auditorium Parco della Musica",
            city: "Roma",
            description: "Concerto rock alternative",
            price: 35,
            capacity: 2000,
            image: "https://via.placeholder.com/300?text=Concerto"
          },
          {
            title: "Karaoke Night - La Voce Tua",
            type: "Karaoke",
            date: "2026-02-23",
            time: "20:00",
            location: "Via del Corso 456",
            city: "Roma",
            description: "Serata karaoke con tavoli privati",
            price: 10,
            capacity: 150,
            image: "https://via.placeholder.com/300?text=Karaoke"
          },
          {
            title: "Cover Band Night - Beatles Revival",
            type: "Cover Band",
            date: "2026-02-24",
            time: "22:00",
            location: "Piazza Navona Music Bar",
            city: "Roma",
            description: "Tributo ai Beatles con cena",
            price: 25,
            capacity: 300,
            image: "https://via.placeholder.com/300?text=CoverBand"
          },
          {
            title: "Festival Gastronomico",
            type: "Festival",
            date: "2026-02-25",
            time: "18:00",
            location: "Parco Regionale",
            city: "Roma",
            description: "Festival enogastronomico con live music",
            price: 20,
            capacity: 1000,
            image: "https://via.placeholder.com/300?text=Festival"
          },
          {
            title: "Dj Set - Afterhours",
            type: "Discoteca",
            date: "2026-02-26",
            time: "02:00",
            location: "Via degli Artisti 789",
            city: "Roma",
            description: "Afterhours con DJ tech house",
            price: 12,
            capacity: 400,
            image: "https://via.placeholder.com/300?text=Afterhours"
          }
        ];

        sampleEvents.forEach(event => {
          db.run(
            `INSERT INTO events (title, type, date, time, location, city, description, price, capacity, image)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [event.title, event.type, event.date, event.time, event.location, event.city, event.description, event.price, event.capacity, event.image]
          );
        });
        console.log('Sample data inserted');
      }
    });
  });
}

// Routes

// Get all events with filters
app.get('/api/events', (req, res) => {
  const { city = 'Roma', type, date } = req.query;
  let query = 'SELECT * FROM events WHERE city = ?';
  const params = [city];

  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  if (date) {
    query += ' AND date = ?';
    params.push(date);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Get single event
app.get('/api/events/:id', (req, res) => {
  const { id } = req.params;
  db.get('SELECT * FROM events WHERE id = ?', [id], (err, row) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else if (!row) {
      res.status(404).json({ error: 'Event not found' });
    } else {
      res.json(row);
    }
  });
});

// Get event types
app.get('/api/types', (req, res) => {
  db.all('SELECT DISTINCT type FROM events ORDER BY type', (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows.map(r => r.type));
    }
  });
});

// Book event
app.post('/api/bookings', (req, res) => {
  const { event_id, name, email, tickets, skip_queue } = req.body;

  if (!event_id || !name || !email || !tickets) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.get('SELECT * FROM events WHERE id = ?', [event_id], (err, event) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (!event) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const available = event.capacity - event.booked;
    if (available < tickets) {
      return res.status(400).json({ error: `Only ${available} tickets available` });
    }

    db.run(
      'INSERT INTO bookings (event_id, name, email, tickets, skip_queue) VALUES (?, ?, ?, ?, ?)',
      [event_id, name, email, tickets, skip_queue ? 1 : 0],
      function(err) {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        db.run(
          'UPDATE events SET booked = booked + ? WHERE id = ?',
          [tickets, event_id],
          (err) => {
            if (err) {
              return res.status(500).json({ error: err.message });
            }
            res.json({
              success: true,
              booking_id: this.lastID,
              message: `Prenotazione confermata! ${skip_queue ? 'Skip queue attivato!' : ''}`
            });
          }
        );
      }
    );
  });
});

// Get bookings
app.get('/api/bookings', (req, res) => {
  const { email } = req.query;
  const query = email 
    ? 'SELECT b.*, e.title, e.date, e.time FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.email = ? ORDER BY e.date DESC'
    : 'SELECT b.*, e.title, e.date, e.time FROM bookings b JOIN events e ON b.event_id = e.id ORDER BY e.date DESC LIMIT 50';
  
  const params = email ? [email] : [];

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
    } else {
      res.json(rows);
    }
  });
});

// Admin: Create event
app.post('/api/admin/events', (req, res) => {
  const { title, type, date, time, location, city, description, price, capacity } = req.body;

  if (!title || !type || !date || !time || !location || !city || !price || !capacity) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  db.run(
    'INSERT INTO events (title, type, date, time, location, city, description, price, capacity) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [title, type, date, time, location, city, description, price, capacity],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true, id: this.lastID });
    }
  );
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) console.error('Error closing database:', err);
    else console.log('Database closed');
    process.exit(0);
  });
});
