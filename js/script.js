// SAMPLE EVENTS
const events = [
    {
        id: 1,
        name: 'Ibiza Techno Night',
        date: '2026-03-15',
        location: 'Ibiza, Spagna',
        price: '€45',
        category: 'Techno',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=250&fit=crop',
        lat: 38.9018,
        lng: 1.4206,
        bookings: 1250
    },
    {
        id: 2,
        name: 'Berlin Underground Rave',
        date: '2026-03-22',
        location: 'Berlino, Germania',
        price: '€35',
        category: 'Underground',
        image: 'https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=400&h=250&fit=crop',
        lat: 52.5200,
        lng: 13.4050,
        bookings: 2100
    },
    {
        id: 3,
        name: 'New York EDM Festival',
        date: '2026-04-01',
        location: 'New York, USA',
        price: '€65',
        category: 'EDM',
        image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=250&fit=crop',
        lat: 40.7128,
        lng: -74.0060,
        bookings: 3450
    },
    {
        id: 4,
        name: 'Tokyo Neon Party',
        date: '2026-04-10',
        location: 'Tokyo, Giappone',
        price: '€50',
        category: 'EDM',
        image: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?w=400&h=250&fit=crop',
        lat: 35.6762,
        lng: 139.6503,
        bookings: 890
    },
    {
        id: 5,
        name: 'Rio Beach Electro',
        date: '2026-03-28',
        location: 'Rio de Janeiro, Brasile',
        price: '€30',
        category: 'Beach Party',
        image: 'https://images.unsplash.com/photo-1519671482677-c869b1f63cbe?w=400&h=250&fit=crop',
        lat: -22.9068,
        lng: -43.1729,
        bookings: 1650
    },
    {
        id: 6,
        name: 'London Warehouse',
        date: '2026-04-05',
        location: 'Londra, UK',
        price: '€55',
        category: 'Underground',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&h=250&fit=crop',
        lat: 51.5074,
        lng: -0.1278,
        bookings: 2230
    }
];

// POPULATE EVENTS SLIDER
function populateEvents() {
    const slider = document.getElementById('eventsSlider');
    slider.innerHTML = '';

    events.forEach(event => {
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
