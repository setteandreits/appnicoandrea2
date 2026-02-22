// SAMPLE EVENTS - CONCERTI E SERATE
const eventImages = [
    'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop',  // Concert stage
    'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=250&fit=crop',  // DJ booth
    'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=250&fit=crop',  // Concert lights
    'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=250&fit=crop',  // Band performance
    'https://images.unsplash.com/photo-1519671482677-c869b1f63cbe?w=400&h=250&fit=crop',  // Karaoke setup
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=250&fit=crop',  // Club atmosphere
    'https://images.unsplash.com/photo-1533900298318-6b8da08a523e?w=400&h=250&fit=crop',  // Live music
    'https://images.unsplash.com/photo-1498038432885-19a007acd3ca?w=400&h=250&fit=crop',  // Microphone
    'https://images.unsplash.com/photo-1452272935182-08e93b25bf1d?w=400&h=250&fit=crop',  // Sound system
    'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=250&fit=crop',  // Crowd
    'https://images.unsplash.com/photo-1496439773649-c6727038e1cf?w=400&h=250&fit=crop',  // Stage lights
    'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?w=400&h=250&fit=crop',  // Guitar performance
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=400&h=250&fit=crop',  // Violin
    'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=250&fit=crop',  // Live band
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=250&fit=crop',    // Sound mixer
];

const events = [
    {
        id: 1,
        name: 'Marco Mengoni - Tour Serata Speciale',
        date: '2026-03-15',
        location: 'Milano, Italia',
        price: '€65',
        category: 'Concerto',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop',
        lat: 45.4642,
        lng: 9.1900,
        bookings: 2850
    },
    {
        id: 2,
        name: 'DJ Premier Live Serata',
        date: '2026-03-22',
        location: 'Roma, Italia',
        price: '€45',
        category: 'Serata DJ',
        image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=250&fit=crop',
        lat: 41.9028,
        lng: 12.4964,
        bookings: 3100
    },
    {
        id: 3,
        name: 'Karaoke Night - Canta con Noi',
        date: '2026-04-01',
        location: 'Napoli, Italia',
        price: '€25',
        category: 'Karaoke',
        image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=250&fit=crop',
        lat: 40.8518,
        lng: 14.2681,
        bookings: 1450
    },
    {
        id: 4,
        name: 'Jazz Live - Serata Swing',
        date: '2026-04-10',
        location: 'Torino, Italia',
        price: '€50',
        category: 'Live Music',
        image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=250&fit=crop',
        lat: 45.0703,
        lng: 7.6869,
        bookings: 890
    },
    {
        id: 5,
        name: 'Jam Session - Rock Lovers',
        date: '2026-03-28',
        location: 'Bologna, Italia',
        price: '€30',
        category: 'Jam Session',
        image: 'https://images.unsplash.com/photo-1519671482677-c869b1f63cbe?w=400&h=250&fit=crop',
        lat: 44.4939,
        lng: 11.3387,
        bookings: 1650
    },
    {
        id: 6,
        name: 'Open Mic Night - Show Your Talent',
        date: '2026-04-05',
        location: 'Firenze, Italia',
        price: '€15',
        category: 'Open Mic',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=250&fit=crop',
        lat: 43.7696,
        lng: 11.2558,
        bookings: 2230
    }
];

/* ============================================
   GENERATE 10000 FICTIONAL EVENTS WORLDWIDE
   ============================================ */
function generateEvents() {
    const eventNames = [
        'Concerto dal Vivo', 'Karaoke Night', 'Serata DJ', 'Jazz Live', 'Jam Session', 'Open Mic',
        'Rock Show', 'Blues Evening', 'Acoustic Session', 'Electronic Night', 'Hip Hop Live', 'Indie Band',
        'Soul Music', 'Reggae Party', 'Funk Night', 'Pop Stars Concert', 'Opera Evening', 'Classical Night',
        'Tribute Band', 'Live Band', 'Music Festival', 'Concert Experience', 'Serata Musicale', 'Sound Experience',
        'Music Party', 'Concert Special', 'Night Show', 'Live Performance', 'Band Experience', 'Music Celebration'
    ];

    const cities = [
        // ITALIA (più eventi)
        { name: 'Milano', country: 'Italia', lat: 45.4642, lng: 9.1900, region: 'Lombardia' },
        { name: 'Roma', country: 'Italia', lat: 41.9028, lng: 12.4964, region: 'Lazio' },
        { name: 'Napoli', country: 'Italia', lat: 40.8518, lng: 14.2681, region: 'Campania' },
        { name: 'Torino', country: 'Italia', lat: 45.0703, lng: 7.6869, region: 'Piemonte' },
        { name: 'Bologna', country: 'Italia', lat: 44.4939, lng: 11.3387, region: 'Emilia-Romagna' },
        { name: 'Firenze', country: 'Italia', lat: 43.7696, lng: 11.2558, region: 'Toscana' },
        { name: 'Palermo', country: 'Italia', lat: 38.1157, lng: 13.3615, region: 'Sicilia' },
        { name: 'Genova', country: 'Italia', lat: 44.4056, lng: 8.9463, region: 'Liguria' },
        { name: 'Venezia', country: 'Italia', lat: 45.4408, lng: 12.3155, region: 'Veneto' },
        { name: 'Verona', country: 'Italia', lat: 45.4384, lng: 10.9916, region: 'Veneto' },
        { name: 'Pisa', country: 'Italia', lat: 43.7228, lng: 10.3964, region: 'Toscana' },
        { name: 'Bari', country: 'Italia', lat: 41.1171, lng: 16.8719, region: 'Puglia' },
        { name: 'Messina', country: 'Italia', lat: 38.1938, lng: 15.5540, region: 'Sicilia' },
        { name: 'Catania', country: 'Italia', lat: 37.4979, lng: 15.0873, region: 'Sicilia' },
        { name: 'Brescia', country: 'Italia', lat: 45.5384, lng: 10.2226, region: 'Lombardia' },
        { name: 'Modena', country: 'Italia', lat: 44.6472, lng: 10.9252, region: 'Emilia-Romagna' },
        { name: 'Reggio Calabria', country: 'Italia', lat: 38.1156, lng: 15.6469, region: 'Calabria' },
        { name: 'Perugia', country: 'Italia', lat: 43.1122, lng: 12.3888, region: 'Umbria' },
        { name: 'Trieste', country: 'Italia', lat: 45.6583, lng: 13.7789, region: 'Friuli-Venezia Giulia' },
        { name: 'Lecce', country: 'Italia', lat: 40.3569, lng: 18.1750, region: 'Puglia' },
        
        // EUROPA
        { name: 'Barcellona', country: 'Spagna', lat: 41.3874, lng: 2.1686, region: 'Catalogna' },
        { name: 'Madrid', country: 'Spagna', lat: 40.4168, lng: -3.7038, region: 'Madrid' },
        { name: 'Parigi', country: 'Francia', lat: 48.8566, lng: 2.3522, region: 'Île-de-France' },
        { name: 'Lione', country: 'Francia', lat: 45.7640, lng: 4.8357, region: 'Auvergne-Rhône-Alpes' },
        { name: 'Berlino', country: 'Germania', lat: 52.5200, lng: 13.4050, region: 'Berlino' },
        { name: 'Monaco', country: 'Germania', lat: 48.1351, lng: 11.5820, region: 'Baviera' },
        { name: 'Amsterdam', country: 'Paesi Bassi', lat: 52.3676, lng: 4.9041, region: 'Nord-Olanda' },
        { name: 'Londra', country: 'Regno Unito', lat: 51.5074, lng: -0.1278, region: 'Londra' },
        { name: 'Lisbona', country: 'Portogallo', lat: 38.7223, lng: -9.1393, region: 'Lisbona' },
        { name: 'Praga', country: 'Repubblica Ceca', lat: 50.0755, lng: 14.4378, region: 'Boemia Centrale' },
        { name: 'Budapest', country: 'Ungheria', lat: 47.4979, lng: 19.0402, region: 'Budapest' },
        { name: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738, region: 'Vienna' },
        { name: 'Zurigo', country: 'Svizzera', lat: 47.3769, lng: 8.5472, region: 'Zurigo' },
        { name: 'Stoccolma', country: 'Svezia', lat: 59.3293, lng: 18.0686, region: 'Stoccolma' },
        { name: 'Copenaghen', country: 'Danimarca', lat: 55.6761, lng: 12.5683, region: 'Regione della Capitale' },
        
        // MONDO
        { name: 'New York', country: 'USA', lat: 40.7128, lng: -74.0060, region: 'New York' },
        { name: 'Los Angeles', country: 'USA', lat: 34.0522, lng: -118.2437, region: 'California' },
        { name: 'Chicago', country: 'USA', lat: 41.8781, lng: -87.6298, region: 'Illinois' },
        { name: 'Miami', country: 'USA', lat: 25.7617, lng: -80.1918, region: 'Florida' },
        { name: 'Las Vegas', country: 'USA', lat: 36.1699, lng: -115.1398, region: 'Nevada' },
        { name: 'Parigi', country: 'Francia', lat: 48.8566, lng: 2.3522, region: 'Île-de-France' },
        { name: 'Tokyo', country: 'Giappone', lat: 35.6762, lng: 139.6503, region: 'Tokyo' },
        { name: 'Hong Kong', country: 'Hong Kong', lat: 22.3193, lng: 114.1694, region: 'Hong Kong' },
        { name: 'Bangkok', country: 'Tailandia', lat: 13.7563, lng: 100.5018, region: 'Bangkok' },
        { name: 'Singapore', country: 'Singapore', lat: 1.3521, lng: 103.8198, region: 'Singapore' },
        { name: 'Dubai', country: 'Emirati Arabi Uniti', lat: 25.2048, lng: 55.2708, region: 'Dubai' },
        { name: 'Rio de Janeiro', country: 'Brasile', lat: -22.9068, lng: -43.1729, region: 'Rio de Janeiro' },
        { name: 'São Paulo', country: 'Brasile', lat: -23.5505, lng: -46.6333, region: 'São Paulo' },
        { name: 'Buenos Aires', country: 'Argentina', lat: -34.6037, lng: -58.3816, region: 'Buenos Aires' },
        { name: 'Città del Messico', country: 'Messico', lat: 19.4326, lng: -99.1332, region: 'Messico' },
        { name: 'Toronto', country: 'Canada', lat: 43.6532, lng: -79.3832, region: 'Ontario' },
        { name: 'Sydney', country: 'Australia', lat: -33.8688, lng: 151.2093, region: 'New South Wales' },
        { name: 'Melbourne', country: 'Australia', lat: -37.8136, lng: 144.9631, region: 'Victoria' },
        { name: 'Bangkok', country: 'Tailandia', lat: 13.7563, lng: 100.5018, region: 'Bangkok' },
        { name: 'Seoul', country: 'Corea del Sud', lat: 37.5665, lng: 126.9780, region: 'Seoul' },
        { name: 'Istanbul', country: 'Turchia', lat: 41.0082, lng: 28.9784, region: 'Istanbul' },
        { name: 'Ibiza', country: 'Spagna', lat: 38.9018, lng: 1.4206, region: 'Isole Baleari' }
    ];

    const categories = ['Concerto', 'Karaoke', 'Serata DJ', 'Live Music', 'Jam Session', 'Open Mic', 'Rock', 'Jazz', 'Blues', 'Soul'];
    const prices = ['€15', '€20', '€25', '€30', '€35', '€40', '€45', '€50', '€55', '€60', '€65', '€70', '€80', '€90', '€100'];

    let eventId = 7;
    
    // Genera 10000 eventi
    for (let i = 0; i < 10000; i++) {
        const city = cities[Math.floor(Math.random() * cities.length)];
        const name = eventNames[Math.floor(Math.random() * eventNames.length)];
        const category = categories[Math.floor(Math.random() * categories.length)];
        const price = prices[Math.floor(Math.random() * prices.length)];
        
        // Varia leggermente le coordinate per distribuire gli eventi in tutta la città
        const lat = city.lat + (Math.random() - 0.5) * 0.1;
        const lng = city.lng + (Math.random() - 0.5) * 0.1;
        
        // Data casuale nei prossimi 6 mesi
        const date = new Date(2026, Math.floor(Math.random() * 6), Math.floor(Math.random() * 28) + 1);
        
        const event = {
            id: eventId++,
            name: `${name} ${Math.floor(Math.random() * 1000)}`,
            date: date.toISOString().split('T')[0],
            location: `${city.name}, ${city.country}`,
            price: price,
            category: category,
            image: eventImages[Math.floor(Math.random() * eventImages.length)],
            lat: lat,
            lng: lng,
            bookings: Math.floor(Math.random() * 5000) + 100
        };
        
        events.push(event);
    }
    
    console.log(`✨ Generati ${events.length} eventi in totale!`);
    
    // Ritorna SOLO i primi 2-3 eventi di esempio per la home (quelli originali)
    return events.slice(0, 3);
}

// Genera gli eventi al caricamento e prendi solo i primi 3 per la home
let displayEvents = generateEvents();


// POPULATE EVENTS SLIDER
function populateEvents() {
    const slider = document.getElementById('eventsSlider');
    slider.innerHTML = '';

    displayEvents.forEach(event => {
        const eventSlide = document.createElement('div');
        eventSlide.classList.add('event-slide');
        eventSlide.innerHTML = `
            <div class="event-image">
                <img src="${event.image}" alt="${event.name}">
            </div>
            <div class="event-details">
                <div class="event-date">📅 ${new Date(event.date).toLocaleDateString('it-IT')}</div>
                <h3 class="event-title">${event.name}</h3>
                <div class="event-price">${event.price}</div>
                <button class="btn-book" onclick="bookEvent(${event.id})">🎟️ Prenota Ora</button>
            </div>
        `;
        slider.appendChild(eventSlide);
    });
}

// INIT MAP
let map;
function initMap() {
    map = L.map('map').setView([20, 0], 2);

    // Use CartoDB Dark Matter (free, open source)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Add event markers
    events.forEach(event => {
        const marker = L.circleMarker([event.lat, event.lng], {
            radius: 12,
            fillColor: '#d29922',
            color: '#58a6ff',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.9
        }).addTo(map);

        marker.on('mouseover', function() {
            this.setRadius(18);
            this.setStyle({ color: '#79c0ff', weight: 4 });
        });
        marker.on('mouseout', function() {
            this.setRadius(12);
            this.setStyle({ color: '#58a6ff', weight: 3 });
        });

        marker.bindPopup(`
            <div style="color: #0d1117; text-align: center; font-family: 'Poppins', sans-serif; padding: 10px;">
                <strong style="color: #58a6ff; font-size: 1.1rem;">${event.name}</strong><br>
                <div style="margin: 8px 0; font-size: 0.9rem; color: #8b949e;">
                    📅 ${new Date(event.date).toLocaleDateString('it-IT')}<br>
                    📍 ${event.location}<br>
                    💰 <strong style="color: #d29922;">${event.price}</strong>
                </div>
                <button onclick="bookEvent(${event.id})" style="margin-top: 10px; padding: 8px 16px; background: linear-gradient(135deg, #58a6ff, #79c0ff); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: all 0.3s; width: 100%;">🎟️ Prenota Ora</button>
            </div>
        `, { maxWidth: 280 });
    });
}

// BOOK EVENT
function bookEvent(eventId) {
    const event = events.find(e => e.id === eventId);
    if (!event) return;

    document.getElementById('ticketNumber').textContent = 'TICKET #' + Math.random().toString(36).substring(2, 11).toUpperCase();
    document.getElementById('ticketEventName').textContent = event.name;
    document.getElementById('ticketEventDate').textContent = new Date(event.date).toLocaleDateString('it-IT');
    document.getElementById('ticketEventLocation').textContent = event.location;
    document.getElementById('ticketEventPrice').textContent = event.price;

    document.getElementById('qrCode').innerHTML = '';
    new QRCode(document.getElementById('qrCode'), {
        text: document.getElementById('ticketNumber').textContent,
        width: 150,
        height: 150,
        colorDark: '#58a6ff',
        colorLight: '#0d1117'
    });

    document.getElementById('ticketModal').classList.add('active');
}

function closeTicketModal() {
    document.getElementById('ticketModal').classList.remove('active');
}

// SMOOTH SCROLL
function smoothScroll(id) {
    const element = document.getElementById(id);
    if (element) {
        // Removed scrollIntoView to prevent unwanted page scrolling
    }
}

// SCROLL FADE ANIMATION
function observeElements() {
    const elements = document.querySelectorAll('.scroll-fade');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    elements.forEach(el => observer.observe(el));
}

// HAMBURGER MENU TOGGLE
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const hamburger = document.querySelector('.hamburger');
    
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
    if (hamburger) {
        hamburger.classList.toggle('active');
    }
}

// Close mobile menu when clicking on a link
document.addEventListener('click', function(event) {
    const nav = document.querySelector('nav');
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (navLinks && navLinks.classList.contains('active')) {
        if (event.target.classList.contains('nav-link')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// PLACEHOLDER FUNCTIONS
function openAuthModal(type) {
    const title = type === 'login' ? '🔐 Accedi' : '✏️ Registrati';
    const message = type === 'login' 
        ? 'Email: demo@example.com\nPassword: demo123' 
        : 'Completa il form di registrazione';
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    modal.innerHTML = `
        <div style="background: linear-gradient(135deg, #0d1117, #161b22); border: 2px solid #58a6ff; border-radius: 20px; padding: 2rem; max-width: 400px; width: 90%; text-align: center; box-shadow: 0 0 50px rgba(88, 166, 255, 0.3);">
            <h2 style="color: #58a6ff; margin-bottom: 1rem; font-size: 1.8rem;">${title}</h2>
            <p style="color: #e6edf3; margin-bottom: 1.5rem; font-size: 0.95rem; white-space: pre-line;">${message}</p>
            <button onclick="this.closest('.modal').remove()" style="background: linear-gradient(135deg, #58a6ff, #79c0ff); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600; font-size: 1rem;">Chiudi</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.onclick = (e) => e.target === modal && modal.remove();
}

function createEvent() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
    `;
    
    modal.innerHTML = `
        <div style="background: linear-gradient(135deg, #0d1117, #161b22); border: 2px solid #d29922; border-radius: 20px; padding: 2rem; max-width: 500px; width: 90%; box-shadow: 0 0 50px rgba(210, 153, 34, 0.3);">
            <h2 style="color: #d29922; margin-bottom: 1.5rem; font-size: 1.8rem;">🎉 Crea il Tuo Evento</h2>
            <form style="display: grid; gap: 1rem;">
                <input type="text" placeholder="Nome evento" style="padding: 10px; border: 1px solid #58a6ff; border-radius: 8px; background: rgba(88, 166, 255, 0.1); color: #e6edf3;">
                <input type="date" style="padding: 10px; border: 1px solid #58a6ff; border-radius: 8px; background: rgba(88, 166, 255, 0.1); color: #e6edf3;">
                <input type="text" placeholder="Localizzazione" style="padding: 10px; border: 1px solid #58a6ff; border-radius: 8px; background: rgba(88, 166, 255, 0.1); color: #e6edf3;">
                <select style="padding: 10px; border: 1px solid #58a6ff; border-radius: 8px; background: rgba(88, 166, 255, 0.1); color: #e6edf3;">
                    <option>Seleziona genere</option>
                    <option>Techno</option>
                    <option>EDM</option>
                    <option>Hip Hop</option>
                    <option>Festival</option>
                </select>
                <button type="button" onclick="alert('✅ Evento creato con successo!'); this.closest('.modal').remove()" style="background: linear-gradient(135deg, #d29922, #ffa657); color: white; border: none; padding: 12px 24px; border-radius: 8px; cursor: pointer; font-weight: 600;">Crea Evento</button>
                <button type="button" onclick="this.closest('.modal').remove()" style="background: transparent; color: #8b949e; border: 1px solid #8b949e; padding: 10px; border-radius: 8px; cursor: pointer;">Annulla</button>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.onclick = (e) => e.target === modal && modal.remove();
}

function viewBookings() {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        backdrop-filter: blur(5px);
        overflow-y: auto;
    `;
    
    const bookingsList = events.map(e => `
        <div style="background: rgba(88, 166, 255, 0.1); border-left: 3px solid #58a6ff; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <div style="color: #58a6ff; font-weight: 600;">${e.name}</div>
            <div style="color: #8b949e; font-size: 0.9rem;">📅 ${new Date(e.date).toLocaleDateString('it-IT')} • 📍 ${e.location}</div>
        </div>
    `).join('');
    
    modal.innerHTML = `
        <div style="background: linear-gradient(135deg, #0d1117, #161b22); border: 2px solid #79c0ff; border-radius: 20px; padding: 2rem; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto; box-shadow: 0 0 50px rgba(88, 166, 255, 0.3);">
            <h2 style="color: #79c0ff; margin-bottom: 1.5rem; font-size: 1.8rem;">📋 Le Tue Prenotazioni</h2>
            <div>${bookingsList}</div>
            <button onclick="this.closest('.modal').remove()" style="width: 100%; background: linear-gradient(135deg, #58a6ff, #79c0ff); color: white; border: none; padding: 12px; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 1rem;">Chiudi</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.onclick = (e) => e.target === modal && modal.remove();
}

function filterByCategory(category) {
    alert('🎭 Filtro categoria: ' + category + '\n\n✨ Mostrando: ' + category + ' events');
}

// INIT
document.addEventListener('DOMContentLoaded', () => {
    populateEvents();
    initMap();
    observeElements();

    // Animate stats on scroll
    const statsSection = document.getElementById('stats');
    new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateStats();
            }
        });
    }).observe(statsSection);

    // Hamburger menu event listener
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
});

function animateStats() {
    const counter = (el, target, duration = 2000) => {
        let current = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                el.textContent = target.toLocaleString('it-IT');
                clearInterval(timer);
            } else {
                el.textContent = Math.floor(current).toLocaleString('it-IT') + '+';
            }
        }, 16);
    };

    const statsElements = document.querySelectorAll('.stat-number');
    statsElements.forEach(el => {
        if (el.id === 'statEvents') counter(el, 10000);
        if (el.id === 'statBookings') counter(el, 50000);
    });
}

// Close ticket modal on outside click
document.addEventListener('DOMContentLoaded', () => {
    const ticketModal = document.getElementById('ticketModal');
    if (ticketModal) {
        ticketModal.addEventListener('click', (e) => {
            if (e.target.id === 'ticketModal') closeTicketModal();
        });
    }
});

/* ============================================
   AUDIO MANAGER - Gestisce la riproduzione audio
   ============================================ */
const audioManager = {
    audio: null,
    isPlaying: false,
    
    init() {
        this.audio = document.getElementById('ambientAudio');
        if (!this.audio) return;
        
        // Audio URL - suono ambientale
        this.audio.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
        this.audio.volume = 0.3;
        
        // Toggle button
        const btn = document.getElementById('audioToggle');
        if (btn) {
            btn.addEventListener('click', () => this.toggle());
        }
        
        // Salva lo stato nel localStorage
        const saved = localStorage.getItem('audioPlaying');
        if (saved === 'true') this.play();
    },
    
    toggle() {
        if (this.isPlaying) this.pause();
        else this.play();
    },
    
    play() {
        if (this.audio && !this.isPlaying) {
            this.audio.play().catch(e => console.log('Audio play error:', e));
            this.isPlaying = true;
            localStorage.setItem('audioPlaying', 'true');
            this.updateButton();
        }
    },
    
    pause() {
        if (this.audio && this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
            localStorage.setItem('audioPlaying', 'false');
            this.updateButton();
        }
    },
    
    updateButton() {
        const btn = document.getElementById('audioToggle');
        if (btn) {
            btn.innerHTML = this.isPlaying 
                ? '<i class="fas fa-volume-up"></i>' 
                : '<i class="fas fa-volume-mute"></i>';
        }
    }
};

/* ============================================
   GEOLOCATION MANAGER - Trova eventi vicini
   ============================================ */
const geoManager = {
    userLat: null,
    userLng: null,
    
    init() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => {
                    this.userLat = pos.coords.latitude;
                    this.userLng = pos.coords.longitude;
                    this.displayNearbyEvents();
                },
                (err) => {
                    console.log('Geolocation error:', err);
                    // Default position (Italia centrale)
                    this.userLat = 41.9028;
                    this.userLng = 12.4964;
                    this.displayNearbyEvents();
                }
            );
        }
    },
    
    getNearbyEvents(radiusKm = 1000) {
        const nearby = events.filter(event => {
            const distance = this.calculateDistance(
                this.userLat, this.userLng,
                event.lat, event.lng
            );
            return distance <= radiusKm;
        });
        return nearby.sort((a, b) => 
            this.calculateDistance(this.userLat, this.userLng, a.lat, a.lng) -
            this.calculateDistance(this.userLat, this.userLng, b.lat, b.lng)
        );
    },
    
    calculateDistance(lat1, lon1, lat2, lon2) {
        const R = 6371; // Earth radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLon = (lon2 - lon1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLon/2) * Math.sin(dLon/2);
        return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)));
    },
    
    displayNearbyEvents() {
        const container = document.getElementById('nearbyEventsGrid');
        if (!container) return;
        
        const nearby = this.getNearbyEvents(5000).slice(0, 3); // Mostra solo 3 eventi
        container.innerHTML = nearby.map(event => `
            <div class="nearby-event-card">
                <div class="nearby-event-image" style="background-image: url('${event.image}')"></div>
                <div class="nearby-event-info">
                    <h3>${event.name}</h3>
                    <div class="distance">
                        <i class="fas fa-map-marker-alt"></i>
                        ${this.calculateDistance(this.userLat, this.userLng, event.lat, event.lng).toFixed(0)} km
                    </div>
                    <div class="date">
                        <i class="fas fa-calendar"></i>
                        ${new Date(event.date).toLocaleDateString('it-IT')}
                    </div>
                    <div class="price">${event.price}</div>
                    <button class="btn-book" onclick="bookEvent(${event.id})">Prenota</button>
                </div>
            </div>
        `).join('');
    }
};

/* ============================================
   FAVORITES MANAGER - Gestisce i preferiti
   ============================================ */
const favoritesManager = {
    init() {
        this.loadFavorites();
        this.displayFavorites();
        this.setupEventListeners();
    },
    
    loadFavorites() {
        const saved = localStorage.getItem('favorites');
        window.favorites = saved ? JSON.parse(saved) : [];
    },
    
    saveFavorites() {
        localStorage.setItem('favorites', JSON.stringify(window.favorites));
    },
    
    addFavorite(eventId) {
        if (!window.favorites.includes(eventId)) {
            window.favorites.push(eventId);
            this.saveFavorites();
            this.displayFavorites();
            this.showNotification('Aggiunto ai preferiti!');
        }
    },
    
    removeFavorite(eventId) {
        window.favorites = window.favorites.filter(id => id !== eventId);
        this.saveFavorites();
        this.displayFavorites();
        this.showNotification('Rimosso dai preferiti');
    },
    
    displayFavorites() {
        const container = document.getElementById('favoritesList');
        if (!container) return;
        
        const favoriteEvents = events.filter(e => window.favorites.includes(e.id));
        
        if (favoriteEvents.length === 0) {
            container.innerHTML = '<div class="empty-state">Nessun evento preferito. Aggiungi eventi alla lista!</div>';
            return;
        }
        
        container.innerHTML = favoriteEvents.map(event => `
            <div class="favorite-card">
                <div class="favorite-image" style="background-image: url('${event.image}')">
                    <button class="favorite-btn-overlay" onclick="favoritesManager.removeFavorite(${event.id})">
                        <i class="fas fa-heart"></i> Rimuovi
                    </button>
                </div>
                <div class="favorite-info">
                    <h3>${event.name}</h3>
                    <p>${event.location}</p>
                    <p class="date"><i class="fas fa-calendar"></i> ${new Date(event.date).toLocaleDateString('it-IT')}</p>
                    <div class="price">${event.price}</div>
                    <button class="btn-book" onclick="bookEvent(${event.id})">Prenota</button>
                </div>
            </div>
        `).join('');
    },
    
    setupEventListeners() {
        // Aggiungi bottone preferito a ogni evento
        document.querySelectorAll('.event-slide').forEach(slide => {
            const eventId = parseInt(slide.dataset.eventId) || events[0].id;
            const btn = document.createElement('button');
            btn.className = 'favorite-btn';
            btn.innerHTML = window.favorites.includes(eventId) 
                ? '<i class="fas fa-heart"></i>' 
                : '<i class="far fa-heart"></i>';
            btn.onclick = () => {
                if (window.favorites.includes(eventId)) {
                    this.removeFavorite(eventId);
                } else {
                    this.addFavorite(eventId);
                }
            };
            slide.querySelector('.event-details')?.appendChild(btn);
        });
    },
    
    showNotification(message) {
        const notif = document.createElement('div');
        notif.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #d29922;
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            z-index: 9999;
            animation: slideIn 0.3s ease-out;
        `;
        notif.textContent = message;
        document.body.appendChild(notif);
        setTimeout(() => notif.remove(), 2000);
    }
};

/* ============================================
   SEARCH MANAGER - Ricerca eventi
   ============================================ */
const searchManager = {
    init() {
        const input = document.getElementById('eventSearch');
        if (input) {
            input.addEventListener('input', (e) => this.search(e.target.value));
        }
    },
    
    search(query) {
        const resultsContainer = document.getElementById('searchResults');
        if (!resultsContainer) return;
        
        if (!query.trim()) {
            resultsContainer.innerHTML = '';
            return;
        }
        
        const q = query.toLowerCase();
        const results = events.filter(e => 
            e.name.toLowerCase().includes(q) ||
            e.location.toLowerCase().includes(q) ||
            e.category.toLowerCase().includes(q)
        );
        
        if (results.length === 0) {
            resultsContainer.innerHTML = '<p style="color: #666; padding: 1rem;">Nessun evento trovato</p>';
            return;
        }
        
        resultsContainer.innerHTML = results.map(event => `
            <div class="search-result">
                <div class="search-result-image" style="background-image: url('${event.image}')"></div>
                <div class="search-result-info">
                    <h4>${event.name}</h4>
                    <p><i class="fas fa-map-marker-alt"></i> ${event.location}</p>
                    <p><i class="fas fa-calendar"></i> ${new Date(event.date).toLocaleDateString('it-IT')}</p>
                    <span class="category-badge">${event.category}</span>
                    <div style="margin-top: 0.5rem;">
                        <button class="btn-book" style="width: auto; padding: 0.5rem 1rem;" onclick="bookEvent(${event.id})">
                            ${event.price}
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
};

/* ============================================
   INITIALIZATION
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
    // Inizializza tutti i manager
    audioManager.init();
    geoManager.init();
    favoritesManager.init();
    searchManager.init();
});
