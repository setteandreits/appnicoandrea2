// ╔════════════════════════════════════════════════════════════════╗
// ║         NEON NIGHTS - PREMIUM EVENT PLATFORM v2.0             ║
// ║     Advanced Features: Geolocation, Audio, Favorites, Search   ║
// ╚════════════════════════════════════════════════════════════════╝

// AUDIO PLAYER (Ambient Club Music)
const audioManager = {
    isPlaying: false,
    volume: 0.3,
    audio: null,
    
    init() {
        // Create audio element (will be added to HTML)
        this.audio = document.getElementById('ambientAudio');
        if (!this.audio) {
            this.audio = document.createElement('audio');
            this.audio.id = 'ambientAudio';
            this.audio.loop = true;
            this.audio.volume = this.volume;
            // Using a free ambient club music from CDN
            this.audio.src = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3';
            document.body.appendChild(this.audio);
        }
        
        // Setup toggle button
        const toggleBtn = document.getElementById('audioToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.toggle());
        }
    },
    
    toggle() {
        if (this.isPlaying) {
            this.audio.pause();
            this.isPlaying = false;
            const btn = document.getElementById('audioToggle');
            if (btn) btn.innerHTML = '🔊';
        } else {
            this.audio.play().catch(() => {
                console.log('Audio autoplay blocked - user must interact first');
            });
            this.isPlaying = true;
            const btn = document.getElementById('audioToggle');
            if (btn) btn.innerHTML = '🔇';
        }
    },
    
    setVolume(vol) {
        this.volume = vol / 100;
        this.audio.volume = this.volume;
    }
};

// GEOLOCATION MANAGER
const geoManager = {
    userLocation: null,
    
    async init() {
        if ('geolocation' in navigator) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    this.userLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude,
                        accuracy: position.coords.accuracy
                    };
                    console.log('User location:', this.userLocation);
                    this.showNearbyEvents();
                },
                (error) => {
                    console.log('Geolocation denied or unavailable:', error);
                    this.useDefaultLocation();
                }
            );
        } else {
            this.useDefaultLocation();
        }
    },
    
    useDefaultLocation() {
        // Default to Milan, Italy if geolocation unavailable
        this.userLocation = {
            lat: 45.4642,
            lng: 9.1900,
            city: 'Milano, Italia'
        };
        this.showNearbyEvents();
    },
    
    calculateDistance(lat1, lng1, lat2, lng2) {
        const R = 6371; // Earth's radius in km
        const dLat = (lat2 - lat1) * Math.PI / 180;
        const dLng = (lng2 - lng1) * Math.PI / 180;
        const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                  Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                  Math.sin(dLng/2) * Math.sin(dLng/2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    },
    
    getNearbyEvents(radiusKm = 50) {
        return events.map(event => ({
            ...event,
            distance: this.calculateDistance(
                this.userLocation.lat,
                this.userLocation.lng,
                event.lat,
                event.lng
            )
        }))
        .filter(event => event.distance <= radiusKm)
        .sort((a, b) => a.distance - b.distance);
    },
    
    showNearbyEvents() {
        const nearbyEvents = this.getNearbyEvents();
        const section = document.getElementById('nearbyEventsSection');
        if (section) {
            section.innerHTML = `
                <div class="section-title">
                    <i class="fas fa-map-marker-alt"></i> Eventi Vicino a Te
                </div>
                <div class="divider"></div>
                <div class="nearby-events-grid">
                    ${nearbyEvents.slice(0, 3).map(event => `
                        <div class="nearby-event-card">
                            <div class="nearby-event-image" style="background-image: url('${event.image}')"></div>
                            <div class="nearby-event-info">
                                <h3>${event.name}</h3>
                                <p class="distance"><i class="fas fa-compass"></i> ${event.distance.toFixed(1)} km da te</p>
                                <p class="date"><i class="fas fa-calendar"></i> ${new Date(event.date).toLocaleDateString('it-IT')}</p>
                                <p class="price">€${event.price.replace('€', '')}</p>
                                <button class="btn-book-small" onclick="bookEvent(${event.id})">
                                    <i class="fas fa-ticket-alt"></i> Prenota
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }
};

// FAVORITES MANAGER (usando localStorage)
const favoritesManager = {
    storageKey: 'neon-nights-favorites',
    favorites: [],
    
    init() {
        this.favorites = JSON.parse(localStorage.getItem(this.storageKey)) || [];
        this.renderFavorites();
    },
    
    toggleFavorite(eventId) {
        if (this.favorites.includes(eventId)) {
            this.favorites = this.favorites.filter(id => id !== eventId);
        } else {
            this.favorites.push(eventId);
        }
        localStorage.setItem(this.storageKey, JSON.stringify(this.favorites));
        this.updateFavoriteButtons();
        this.renderFavorites();
    },
    
    isFavorite(eventId) {
        return this.favorites.includes(eventId);
    },
    
    updateFavoriteButtons() {
        document.querySelectorAll('.favorite-btn').forEach(btn => {
            const eventId = parseInt(btn.dataset.eventId);
            if (this.isFavorite(eventId)) {
                btn.classList.add('active');
                btn.innerHTML = '<i class="fas fa-heart"></i>';
            } else {
                btn.classList.remove('active');
                btn.innerHTML = '<i class="far fa-heart"></i>';
            }
        });
    },
    
    renderFavorites() {
        const section = document.getElementById('favoritesSection');
        if (!section) return;
        
        const favEvents = events.filter(e => this.favorites.includes(e.id));
        
        if (favEvents.length === 0) {
            section.innerHTML = `
                <div class="section-title">
                    <i class="fas fa-heart"></i> I Miei Preferiti
                </div>
                <div class="divider"></div>
                <p class="empty-state">Nessun evento salvato. Aggiungi i tuoi preferiti!</p>
            `;
            return;
        }
        
        section.innerHTML = `
            <div class="section-title">
                <i class="fas fa-heart"></i> I Miei Preferiti (${favEvents.length})
            </div>
            <div class="divider"></div>
            <div class="favorites-grid">
                ${favEvents.map(event => `
                    <div class="favorite-card">
                        <div class="favorite-image" style="background-image: url('${event.image}')">
                            <button class="favorite-btn-overlay" onclick="favoritesManager.toggleFavorite(${event.id})">
                                <i class="fas fa-times"></i> Rimuovi
                            </button>
                        </div>
                        <div class="favorite-info">
                            <h3>${event.name}</h3>
                            <p>${event.location}</p>
                            <p class="price">€${event.price.replace('€', '')}</p>
                            <button class="btn-book-small" onclick="bookEvent(${event.id})">Prenota</button>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
};

// SEARCH MANAGER
const searchManager = {
    init() {
        const searchInput = document.getElementById('eventSearch');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => this.search(e.target.value));
        }
    },
    
    search(query) {
        if (!query) {
            document.getElementById('searchResults').innerHTML = '';
            return;
        }
        
        const results = events.filter(event => 
            event.name.toLowerCase().includes(query.toLowerCase()) ||
            event.location.toLowerCase().includes(query.toLowerCase()) ||
            event.category.toLowerCase().includes(query.toLowerCase())
        );
        
        const resultHtml = results.map(event => `
            <div class="search-result">
                <div class="search-result-image" style="background-image: url('${event.image}')"></div>
                <div class="search-result-info">
                    <h4>${event.name}</h4>
                    <p>${event.location}</p>
                    <span class="category-badge">${event.category}</span>
                    <button class="btn-search-book" onclick="bookEvent(${event.id})">Prenota - €${event.price.replace('€', '')}</button>
                </div>
            </div>
        `).join('');
        
        document.getElementById('searchResults').innerHTML = `
            <div class="search-results-container">
                <h3>Risultati della ricerca (${results.length})</h3>
                ${resultHtml}
            </div>
        `;
    }
};

// SAMPLE EVENTS (Enhanced with premium data)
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
        bookings: 1250,
        venue: 'Pacha Ibiza',
        description: 'La migliore notte techno dell\'anno. Ospiti internazionali.'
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
        bookings: 2100,
        venue: 'Berghain',
        description: 'Underground puro. Sound system leggendario.'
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
        bookings: 3450,
        venue: 'Madison Square Garden',
        description: 'Il più grande festival EDM di New York.'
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
        bookings: 890,
        venue: 'Roppongi Club',
        description: 'Neon lights e futurismo nel cuore di Tokyo.'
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
        bookings: 1650,
        venue: 'Praia de Copacabana',
        description: 'Party sulla spiaggia con vista sul mare.'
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
        bookings: 2230,
        venue: 'Fabric London',
        description: 'Warehouse party leggendaria nel centro di Londra.'
    }
];

// POPULATE EVENTS SLIDER
function populateEvents() {
    const slider = document.getElementById('eventsSlider');
    slider.innerHTML = '';

    events.forEach(event => {
        const eventSlide = document.createElement('div');
        eventSlide.classList.add('event-slide');
        const isFav = favoritesManager.isFavorite(event.id);
        eventSlide.innerHTML = `
            <div class="event-image">
                <img src="${event.image}" alt="${event.name}">
                <button class="favorite-btn" data-event-id="${event.id}" onclick="event.stopPropagation(); favoritesManager.toggleFavorite(${event.id})">
                    <i class="fa${isFav ? 's' : 'r'} fa-heart"></i>
                </button>
            </div>
            <div class="event-details">
                <div class="event-date"><i class="fas fa-calendar-alt"></i> ${new Date(event.date).toLocaleDateString('it-IT')}</div>
                <h3 class="event-title">${event.name}</h3>
                <p class="event-venue"><i class="fas fa-map-pin"></i> ${event.venue}</p>
                <div class="event-price">€${event.price.replace('€', '')}</div>
                <button class="btn-book" onclick="bookEvent(${event.id})">
                    <i class="fas fa-ticket-alt"></i> Prenota Ora
                </button>
            </div>
        `;
        slider.appendChild(eventSlide);
    });
}

// INIT MAP
let map;
function initMap() {
    map = L.map('map').setView([20, 0], 2);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
        subdomains: 'abcd',
        maxZoom: 20
    }).addTo(map);

    // Add user location marker if available
    if (geoManager.userLocation) {
        L.circleMarker([geoManager.userLocation.lat, geoManager.userLocation.lng], {
            radius: 15,
            fillColor: '#3fb950',
            color: '#79c0ff',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.8
        }).addTo(map).bindPopup('<strong>La tua posizione</strong>', {maxWidth: 200});
    }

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
            <div style="color: #0d1117; text-align: center; font-family: 'Poppins', sans-serif; padding: 10px; min-width: 250px;">
                <strong style="color: #58a6ff; font-size: 1.1rem;">${event.name}</strong><br>
                <div style="margin: 8px 0; font-size: 0.9rem; color: #8b949e;">
                    <i class="fas fa-building"></i> ${event.venue}<br>
                    <i class="fas fa-calendar-alt"></i> ${new Date(event.date).toLocaleDateString('it-IT')}<br>
                    <i class="fas fa-map-pin"></i> ${event.location}<br>
                    <strong style="color: #d29922;">€${event.price.replace('€', '')}</strong>
                </div>
                <button onclick="bookEvent(${event.id})" style="margin-top: 10px; padding: 8px 16px; background: linear-gradient(135deg, #58a6ff, #79c0ff); color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; transition: all 0.3s; width: 100%;">
                    <i class="fas fa-ticket-alt"></i> Prenota Ora
                </button>
            </div>
        `, { maxWidth: 300 });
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
    document.getElementById('ticketEventPrice').textContent = '€' + event.price.replace('€', '');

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
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (navLinks && navLinks.classList.contains('active')) {
        if (event.target.classList.contains('nav-link')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
        }
    }
});

// MODALS
function openAuthModal(type) {
    const title = type === 'login' ? 'Accedi' : 'Registrati';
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
        animation: fadeIn 0.3s ease-out;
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
        animation: fadeIn 0.3s ease-out;
    `;
    
    modal.innerHTML = `
        <div style="background: linear-gradient(135deg, #0d1117, #161b22); border: 2px solid #d29922; border-radius: 20px; padding: 2rem; max-width: 500px; width: 90%; box-shadow: 0 0 50px rgba(210, 153, 34, 0.3);">
            <h2 style="color: #d29922; margin-bottom: 1.5rem; font-size: 1.8rem;">Crea il Tuo Evento</h2>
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
        animation: fadeIn 0.3s ease-out;
    `;
    
    const bookingsList = events.map(e => `
        <div style="background: rgba(88, 166, 255, 0.1); border-left: 3px solid #58a6ff; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
            <div style="color: #58a6ff; font-weight: 600;">${e.name}</div>
            <div style="color: #8b949e; font-size: 0.9rem;">📅 ${new Date(e.date).toLocaleDateString('it-IT')} • ${e.location}</div>
        </div>
    `).join('');
    
    modal.innerHTML = `
        <div style="background: linear-gradient(135deg, #0d1117, #161b22); border: 2px solid #79c0ff; border-radius: 20px; padding: 2rem; max-width: 500px; width: 90%; max-height: 80vh; overflow-y: auto; box-shadow: 0 0 50px rgba(88, 166, 255, 0.3);">
            <h2 style="color: #79c0ff; margin-bottom: 1.5rem; font-size: 1.8rem;">Le Tue Prenotazioni</h2>
            <div>${bookingsList}</div>
            <button onclick="this.closest('.modal').remove()" style="width: 100%; background: linear-gradient(135deg, #58a6ff, #79c0ff); color: white; border: none; padding: 12px; border-radius: 8px; cursor: pointer; font-weight: 600; margin-top: 1rem;">Chiudi</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    modal.onclick = (e) => e.target === modal && modal.remove();
}

function filterByCategory(category) {
    const filtered = events.filter(e => e.category === category);
    alert(`${category}: ${filtered.length} eventi trovati`);
}

// PAGE TRANSITIONS
function transitionToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.style.animation = 'fadeInUp 0.6s ease-out';
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// INITIALIZATION
document.addEventListener('DOMContentLoaded', () => {
    // Initialize managers
    audioManager.init();
    favoritesManager.init();
    geoManager.init();
    searchManager.init();
    
    // Populate content
    populateEvents();
    initMap();
    observeElements();

    // Animate stats on scroll
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                }
            });
        }).observe(statsSection);
    }

    // Hamburger menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    // Ticket modal close
    const ticketModal = document.getElementById('ticketModal');
    if (ticketModal) {
        ticketModal.addEventListener('click', (e) => {
            if (e.target.id === 'ticketModal') closeTicketModal();
        });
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

// Export for global use
window.audioManager = audioManager;
window.favoritesManager = favoritesManager;
window.geoManager = geoManager;
window.searchManager = searchManager;
