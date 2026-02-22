# 🎉 Event Manager - Istruzioni di Avvio

## ✅ Struttura Creata

La tua app event manager è pronta! Ecco cosa è stato creato:

```
appvscode/
├── backend/                 # API Node.js + Database SQLite
│   ├── server.js           # Express server completo
│   ├── package.json        # Dipendenze (express, cors, sqlite3)
│   └── (events.db viene creato al primo start)
│
├── frontend/               # React + Vite
│   ├── src/
│   │   ├── App.jsx         # App principale
│   │   ├── App.css         # Styling completo & responsive
│   │   └── components/     # 5 componenti React
│   ├── index.html
│   ├── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .vscode/tasks.json      # Task VS Code
├── setup.bat / setup.sh    # Script setup automatico
├── README.md               # Documentazione
└── .gitignore
```

## 🚀 Quick Start (Scelta Rapida)

### Opzione 1: Script Automatico (CONSIGLIATO)
```bash
# Windows
setup.bat

# Mac/Linux
bash setup.sh
```

### Opzione 2: Manuale

**Terminal 1 - Backend (Porta 5000):**
```bash
cd backend
npm install
npm start
```

**Terminal 2 - Frontend (Porta 3000):**
```bash
cd frontend
npm install
npm run dev
```

Poi apri: **http://localhost:3000**

## 📋 Features Implementate

✅ **Listing Eventi** con filtri (tipo, data)
✅ **Dettagli Evento** - tutte le info
✅ **Booking Sistema** - prenota biglietti
✅ **Skip Queue** - +€5 per saltare la fila
✅ **Le Mie Prenotazioni** - traccia booking
✅ **Admin Panel** - crea nuovi eventi
✅ **6 Eventi Sample** pronti nel database

## 🎯 Test Rapido

1. **Naviga** gli eventi (filtri tipo/data)
2. **Clicca Prenota** su un evento
3. **Inserisci email** e numero biglietti
4. **Opzione Skip Queue** per pagare di più
5. **Vedi prenotazioni** cercando con la tua email
6. **Crea evento** nel Admin Panel

## 🏗️ Tech Stack

- React 18 + Vite (ultra-fast)
- Express.js (API REST)
- SQLite3 (no setup needed)
- CSS3 (responsive mobile-first)

## 📱 Design

- ✅ Responsive (mobile/tablet/desktop)
- ✅ Gradient moderno (viola)
- ✅ Loading states
- ✅ Error handling
- ✅ Smooth animations

## 🔧 Troubleshooting

### "npm not found"
Installa Node.js: https://nodejs.org/

### Porta 5000/3000 già in uso?
Modifica vite.config.js e server.js:
```js
// server.js
const PORT = 5001; // cambia porta

// vite.config.js
port: 3001, // cambia porta
```

### Database corrotto?
Cancella `backend/events.db` e riavvia - si ricrea automaticamente

## 📚 API Reference

```
GET  /api/events           # Lista eventi (filtri: city, type, date)
GET  /api/events/:id       # Dettagli evento
GET  /api/types            # Tipi di evento
POST /api/bookings         # Crea prenotazione
GET  /api/bookings?email=  # Le tue prenotazioni
POST /api/admin/events     # Crea evento (admin)
```

## 🚀 Prossimi Step Consigliati

**Phase 2:**
1. Autenticazione (JWT per admin)
2. Geolocalizzazione (GPS)
3. Pagamenti reali (Stripe)

**Phase 3:**
1. Reviews e rating
2. Notifiche email
3. Multi-città

**Phase 4:**
1. Mobile app (React Native)
2. Chat in-app
3. Sistema referral

---

**Buon divertimento! 🎊**

Se hai domande sul codice, chiedi pure!
