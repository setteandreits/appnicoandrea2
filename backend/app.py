from flask import Flask, jsonify, request
from flask_cors import CORS
import sqlite3
import json
from datetime import datetime
import os

app = Flask(__name__)
CORS(app)

# Database path
DB_PATH = 'events.db'

def get_db():
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    return db

def init_db():
    """Initialize database with sample data"""
    if os.path.exists(DB_PATH):
        return
    
    db = get_db()
    cursor = db.cursor()
    
    # Create tables
    cursor.execute('''
        CREATE TABLE events (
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
    ''')
    
    cursor.execute('''
        CREATE TABLE bookings (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            event_id INTEGER NOT NULL,
            email TEXT NOT NULL,
            name TEXT NOT NULL,
            tickets INTEGER NOT NULL,
            skip_queue BOOLEAN DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(event_id) REFERENCES events(id)
        )
    ''')
    
    # Insert sample data
    sample_events = [
        ('Notte in Discoteca - Club Empire', 'Discoteca', '2026-02-21', '23:00', 'Via Roma 123', 'Roma', 'Serata danzante con DJ internazionali', 15, 500, 'https://via.placeholder.com/300?text=Discoteca'),
        ('Concerto Live - The Cosmic Waves', 'Concerto', '2026-02-22', '21:00', 'Auditorium Parco della Musica', 'Roma', 'Concerto rock alternative', 35, 2000, 'https://via.placeholder.com/300?text=Concerto'),
        ('Karaoke Night - La Voce Tua', 'Karaoke', '2026-02-23', '20:00', 'Via del Corso 456', 'Roma', 'Serata karaoke con tavoli privati', 10, 150, 'https://via.placeholder.com/300?text=Karaoke'),
        ('Cover Band Night - Beatles Revival', 'Cover Band', '2026-02-24', '22:00', 'Piazza Navona Music Bar', 'Roma', 'Tributo ai Beatles con cena', 25, 300, 'https://via.placeholder.com/300?text=CoverBand'),
        ('Festival Gastronomico', 'Festival', '2026-02-25', '18:00', 'Parco Regionale', 'Roma', 'Festival enogastronomico con live music', 20, 1000, 'https://via.placeholder.com/300?text=Festival'),
        ('Dj Set - Afterhours', 'Discoteca', '2026-02-26', '02:00', 'Via degli Artisti 789', 'Roma', 'Afterhours con DJ tech house', 12, 400, 'https://via.placeholder.com/300?text=Afterhours'),
    ]
    
    for event in sample_events:
        cursor.execute('INSERT INTO events (title, type, date, time, location, city, description, price, capacity, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', event)
    
    db.commit()
    db.close()
    print("Database initialized with sample data")

# Routes

@app.route('/api/events', methods=['GET'])
def get_events():
    city = request.args.get('city', 'Roma')
    event_type = request.args.get('type', '')
    date = request.args.get('date', '')
    
    db = get_db()
    cursor = db.cursor()
    
    query = 'SELECT * FROM events WHERE city = ?'
    params = [city]
    
    if event_type:
        query += ' AND type = ?'
        params.append(event_type)
    
    if date:
        query += ' AND date = ?'
        params.append(date)
    
    cursor.execute(query, params)
    events = [dict(row) for row in cursor.fetchall()]
    db.close()
    
    return jsonify(events)

@app.route('/api/events/<int:event_id>', methods=['GET'])
def get_event(event_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute('SELECT * FROM events WHERE id = ?', [event_id])
    event = cursor.fetchone()
    db.close()
    
    if not event:
        return jsonify({'error': 'Event not found'}), 404
    
    return jsonify(dict(event))

@app.route('/api/types', methods=['GET'])
def get_types():
    db = get_db()
    cursor = db.cursor()
    cursor.execute('SELECT DISTINCT type FROM events ORDER BY type')
    types = [row[0] for row in cursor.fetchall()]
    db.close()
    
    return jsonify(types)

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.get_json()
    
    event_id = data.get('event_id')
    name = data.get('name')
    email = data.get('email')
    tickets = data.get('tickets')
    skip_queue = data.get('skip_queue', False)
    
    if not all([event_id, name, email, tickets]):
        return jsonify({'error': 'Missing required fields'}), 400
    
    db = get_db()
    cursor = db.cursor()
    
    # Check event availability
    cursor.execute('SELECT * FROM events WHERE id = ?', [event_id])
    event = cursor.fetchone()
    
    if not event:
        db.close()
        return jsonify({'error': 'Event not found'}), 404
    
    available = event['capacity'] - event['booked']
    if available < tickets:
        db.close()
        return jsonify({'error': f'Only {available} tickets available'}), 400
    
    # Create booking
    cursor.execute(
        'INSERT INTO bookings (event_id, name, email, tickets, skip_queue) VALUES (?, ?, ?, ?, ?)',
        [event_id, name, email, tickets, skip_queue]
    )
    
    # Update event booked count
    cursor.execute('UPDATE events SET booked = booked + ? WHERE id = ?', [tickets, event_id])
    
    db.commit()
    booking_id = cursor.lastrowid
    db.close()
    
    return jsonify({
        'success': True,
        'booking_id': booking_id,
        'message': f'Prenotazione confermata! {"Skip queue attivato!" if skip_queue else ""}'
    })

@app.route('/api/bookings', methods=['GET'])
def get_bookings():
    email = request.args.get('email')
    
    db = get_db()
    cursor = db.cursor()
    
    if email:
        query = 'SELECT b.*, e.title, e.date, e.time FROM bookings b JOIN events e ON b.event_id = e.id WHERE b.email = ? ORDER BY e.date DESC'
        cursor.execute(query, [email])
    else:
        query = 'SELECT b.*, e.title, e.date, e.time FROM bookings b JOIN events e ON b.event_id = e.id ORDER BY e.date DESC LIMIT 50'
        cursor.execute(query)
    
    bookings = [dict(row) for row in cursor.fetchall()]
    db.close()
    
    return jsonify(bookings)

@app.route('/api/admin/events', methods=['POST'])
def create_event():
    data = request.get_json()
    
    required_fields = ['title', 'type', 'date', 'time', 'location', 'city', 'price', 'capacity']
    if not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    db = get_db()
    cursor = db.cursor()
    
    cursor.execute(
        'INSERT INTO events (title, type, date, time, location, city, description, price, capacity) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [data['title'], data['type'], data['date'], data['time'], data['location'], data['city'], data.get('description', ''), data['price'], data['capacity']]
    )
    
    db.commit()
    event_id = cursor.lastrowid
    db.close()
    
    return jsonify({'success': True, 'id': event_id})

@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'OK', 'message': 'Event Manager Backend is running!'})

if __name__ == '__main__':
    init_db()
    print("Starting Event Manager Backend on http://localhost:5000")
    app.run(debug=True, port=5000)
