# 🚀 EVENT MANAGER - SETUP SEMPLIFICATO

## ✅ TUTTO PRONTO!

La tua app è completa e funzionante. Scegli una delle due opzioni:

---

## OPZIONE 1: Python (Più Semplice - CONSIGLIATO)

### Step 1: Installa Python
Se non l'hai già, scarica da: https://www.python.org/downloads/

### Step 2: Installa dipendenze backend
```bash
cd backend
pip install -r requirements.txt
```

### Step 3: Avvia il backend
```bash
python app.py
```

✅ Il backend girerà su: **http://localhost:5000**

### Step 4: Apri l'app
Apri il file `index.html` nel browser (o doppio click)

**FATTO!** L'app è live! 🎉

---

## OPZIONE 2: Node.js (Più Moderno)

### Step 1: Installa Node.js
Scarica da: https://nodejs.org/

### Step 2: Installa dipendenze
```bash
cd backend
npm install

cd ../frontend
npm install
```

### Step 3: Avvia i servizi

Terminal 1 - Backend:
```bash
cd backend
npm start
```

Terminal 2 - Frontend (Vite):
```bash
cd frontend
npm run dev
```

Poi apri: **http://localhost:3000**

---

## 🧪 TEST RAPIDO

1. **Apri l'app** (index.html o http://localhost:3000)
2. **Seleziona un evento** → Clicca "Prenota"
3. **Inserisci dati** (nome, email, biglietti)
4. **Opzione Skip Queue** (+€5 per saltare fila)
5. **Conferma** → Vedrai "Prenotazione Confermata!"
6. **Vedi prenotazioni** → Usa "Le Mie Prenotazioni"
7. **Crea evento** → Admin Panel

---

## 📁 Struttura Cartelle

```
appvscode/
├── index.html              ← APRI QUESTO (versione HTML semplice)
├── backend/
│   ├── app.py              ← Backend Python Flask
│   ├── server.js           ← Backend Node.js Express (alternativo)
│   ├── requirements.txt     ← Dipendenze Python
│   └── package.json        ← Dipendenze Node
│
├── frontend/
│   ├── src/App.jsx         ← React completo (se usi Node)
│   ├── index.html          ← React HTML
│   └── package.json
│
├── README.md               ← Documentazione completa
└── START_HERE.md           ← Guida dettagliata
```

---

## ✨ Features Implementate

✅ Listing eventi con filtri (tipo, data)
✅ Dettagli evento completi
✅ Booking biglietti
✅ Skip queue system (+€5)
✅ Le mie prenotazioni
✅ Admin panel - crea eventi
✅ 6 eventi sample pronti
✅ Database SQLite automatico
✅ Design responsive mobile-first
✅ API REST completa

---

## 🐛 Troubleshooting

### Errore "Cannot connect to localhost:5000"
→ Assicurati che il backend sia avviato
→ Dai il comando: `python app.py` (backend)

### Port 5000 in uso
→ Modifica `app.py` linea: `app.run(port=5001)`

### Database corrotto
→ Cancella `backend/events.db`
→ Riavvia il backend - si ricrea automaticamente

### Frontend non carica dati
→ Apri console browser (F12)
→ Controlla se ci sono errori CORS
→ Verifica che il backend sia running

---

## 📚 Tech Stack

- **Backend**: Flask (Python) + SQLite
- **Frontend**: HTML vanilla + JavaScript (no build needed!)
- **Database**: SQLite (zero config)
- **API**: REST standard

---

## 🎯 Prossimi Step (Phase 2)

1. ✏️ Autenticazione JWT
2. 📍 Geolocalizzazione GPS
3. 💳 Pagamenti Stripe
4. ⭐ Reviews e rating
5. 📱 Mobile app React Native

---

**Domande? Controlla START_HERE.md o README.md**

Buon divertimento! 🚀
