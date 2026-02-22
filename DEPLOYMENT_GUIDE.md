# 🚀 GUIDA DI DEPLOYMENT - NEON NIGHTS

Questa guida ti mostra come pubblicare il tuo sito **Neon Nights** online gratuitamente su GitHub Pages, Netlify o Vercel in pochi minuti, senza competenze tecniche.

---

## 📋 INDICE

1. [Preparazione Iniziale](#preparazione-iniziale)
2. [GitHub Pages (Consigliato)](#github-pages-consigliato)
3. [Netlify (Alternativa)](#netlify-alternativa)
4. [Vercel (Avanzato)](#vercel-avanzato)
5. [Troubleshooting](#troubleshooting)

---

## Preparazione Iniziale

### ✅ Cosa hai già

- ✓ Cartella `neon-nights` con tutti i file
- ✓ `index.html` (reffattorizzato)
- ✓ Cartella `css/` con `style.css`
- ✓ Cartella `js/` con `script.js`
- ✓ Cartella `images/` (vuota, per future immagini locali)
- ✓ `package.json` (metadati del progetto)
- ✓ `.gitignore` (configurazione Git)

### ⚠️ Cosa NON fare

❌ Non modificare i path di CDN (Google Fonts, Leaflet, Font Awesome)
❌ Non aggiungere path assoluti come `C:\Users\...`
❌ Non creare file `.env` in produzione (usare `.env.example` come template)
❌ Non commitare file sensibili (.env, node_modules)

---

## GITHUB PAGES (Consigliato)

### Perché GitHub Pages?
- ✅ Completamente GRATUITO
- ✅ URL: `https://[yourusername].github.io/neon-nights/`
- ✅ Deploy automatico da Git
- ✅ Supporto HTTPS incluso
- ✅ Aggiornamenti in tempo reale

### Step 1: Creare un Account GitHub (se non hai)

1. Vai su [github.com](https://github.com)
2. Clicca **Sign up**
3. Completa la registrazione con email

### Step 2: Creare un Repository

1. Dopo login, clicca il **+** in alto a destra
2. Seleziona **New repository**
3. Nome del repo: `neon-nights`
4. Descrizione: "Premium Night Events Platform"
5. Seleziona **Public**
6. Clicca **Create repository**

### Step 3: Caricare i File su GitHub

#### Opzione A: Git da Terminale (Consigliato)

```bash
# 1. Installa Git se non ce l'hai
# Windows: https://git-scm.com/download/win
# macOS: brew install git
# Linux: sudo apt-get install git

# 2. Naviga alla cartella del progetto
cd c:\Users\sette\Desktop\appvscode

# 3. Inizializza il repository Git
git init

# 4. Aggiungi i file
git add .

# 5. Crea il primo commit
git commit -m "Initial commit: Neon Nights Event Manager"

# 6. Aggiungi il remote (sostituisci USERNAME)
git remote add origin https://github.com/USERNAME/neon-nights.git

# 7. Carica i file
git branch -M main
git push -u origin main
```

#### Opzione B: Drag & Drop (Più Facile)

1. Vai al tuo repository GitHub: `https://github.com/USERNAME/neon-nights`
2. Clicca **Add file** → **Upload files**
3. Trascina tutti i file da `c:\Users\sette\Desktop\appvscode`:
   - `index.html`
   - Cartelle: `css/`, `js/`, `images/`
   - Files: `.gitignore`, `package.json`, `.env.example`, `README.md`
4. Clicca **Commit changes**

### Step 4: Attivare GitHub Pages

1. Nel tuo repository, vai su **Settings** (in alto)
2. Nel menu sinistra, seleziona **Pages**
3. Sotto "Build and deployment":
   - Source: seleziona **Deploy from a branch**
   - Branch: seleziona **main**
   - Folder: **/ (root)**
4. Clicca **Save**
5. Aspetta 1-2 minuti...

### ✅ Il tuo sito è online!

**URL**: `https://USERNAME.github.io/neon-nights/`

Esempio: `https://marco123.github.io/neon-nights/`

---

## NETLIFY (Alternativa)

### Perché Netlify?
- ✅ Interfaccia molto intuitiva
- ✅ URL: `https://neon-nights.netlify.app/`
- ✅ Deploy con drag & drop
- ✅ Preview automatici
- ✅ Supporto HTTPS + Form

### Step 1: Registrati su Netlify

1. Vai su [netlify.com](https://www.netlify.com)
2. Clicca **Sign up** (usa GitHub per login rapido)
3. Completa la registrazione

### Step 2: Deploy con Drag & Drop

1. Dopo login, vai a dashboard
2. Clicca **Add new site** → **Deploy manually**
3. Trascina la cartella `c:\Users\sette\Desktop\appvscode` nel box
4. Aspetta il deploy (circa 1 minuto)

### ✅ Il tuo sito è online!

**URL**: `https://[random-name].netlify.app/`

Puoi personalizzare il nome:
1. Vai a **Site settings** → **General**
2. Clicca **Change site name**
3. Inserisci il nuovo nome (es: `neon-nights`)
4. **URL**: `https://neon-nights.netlify.app/`

---

## VERCEL (Avanzato)

### Perché Vercel?
- ✅ Ottimizzato per web app
- ✅ URL: `https://neon-nights.vercel.app/`
- ✅ Deploy in 1 click
- ✅ Performance ottimale

### Step 1: Registrati su Vercel

1. Vai su [vercel.com](https://vercel.com)
2. Clicca **Sign Up** (usa GitHub per login rapido)
3. Seleziona **Hobby** (piano gratuito)

### Step 2: Importare il Repository

1. Clicca **Add New...** → **Project**
2. Seleziona **Import Git Repository**
3. Incolla: `https://github.com/USERNAME/neon-nights`
4. Clicca **Import**

### Step 3: Configurazione

1. **Project Name**: `neon-nights`
2. **Framework**: Seleziona **Other** (Static Site)
3. Clicca **Deploy**

### ✅ Il tuo sito è online!

**URL**: `https://neon-nights.vercel.app/`

---

## 🔗 COME CONDIVIDERE IL TUO SITO

### Condividi via WhatsApp/Social

```
Scopri gli eventi più esclusivi della notte! 🎵
Visita: https://[tuo-sito].netlify.app/

#NeonNights #EventManager #Techno #Rave
```

### Condividi via Email

```
Ciao!

Ho creato una piattaforma per scoprire gli eventi notturni più cool!
Dai un'occhiata: https://[tuo-sito].netlify.app/

Puoi:
✨ Scoprire eventi nei tuoi pressi
🎟️ Prenotare biglietti digitali
🌍 Esplorare la mappa interattiva
🎉 Creare i tuoi eventi

A presto!
```

---

## 🔄 COME AGGIORNARE IL SITO

### Aggiornamenti su GitHub Pages

```bash
# 1. Modifica i file locali
# Esempio: modifica css/style.css

# 2. Salva e committa
git add .
git commit -m "Aggiunto nuovo stile"

# 3. Carica su GitHub
git push origin main

# 4. Il sito si aggiorna automaticamente in 2-3 minuti
```

### Aggiornamenti su Netlify

1. Carica i file modificati su GitHub
2. Netlify si aggiorna automaticamente
3. Oppure: Dashboard → **Deploys** → **Trigger deploy**

### Aggiornamenti su Vercel

1. Carica i file su GitHub
2. Vercel si aggiorna automaticamente
3. Oppure: **Deployments** → **Redeploy**

---

## 🛠️ TROUBLESHOOTING

### ❌ Problema: Il sito non si carica

**Soluzione 1**: Controlla il browser cache
- Premi **Ctrl + Shift + Delete** (Windows)
- Seleziona **All time** e **Clear data**

**Soluzione 2**: Verifica i percorsi
- Accertati che i file CSS/JS siano nella cartella corretta
- Controlla in DevTools (F12) la console per errori

**Soluzione 3**: Attendi il deploy
- GitHub Pages impiega 2-5 minuti
- Netlify/Vercel impiega 1-2 minuti

### ❌ Problema: La mappa non si carica

**Soluzione**: La mappa ha bisogno di Internet
- Verifica la connessione
- Assicurati che Leaflet CDN sia accessibile
- Controlla la console (F12) per errori

### ❌ Problema: I pulsanti non funzionano

**Soluzione**: Verifica che `js/script.js` si carichi
1. Apri DevTools (F12)
2. Vai su **Network**
3. Ricarica la pagina
4. Verifica che `script.js` sia caricato (status 200)

### ❌ Problema: Le immagini non si vedono

**Soluzione**: Le immagini vengono da Unsplash CDN
- Verifica la connessione Internet
- Se usi adblock, disabilitalo
- Controlla se Unsplash.com è raggiungibile

---

## 📱 TESTARE SU MOBILE

Dopo il deploy, testa il sito su mobile:

### iPhone/iPad
1. Apri Safari
2. Scrivi l'URL del tuo sito
3. Tocca **Condividi** → **Aggiungi alla schermata iniziale**

### Android
1. Apri Chrome
2. Scrivi l'URL del tuo sito
3. Tocca **Menu** (⋮) → **Installa app**

---

## 🎓 STEP SUCCESSIVI

Dopo il deployment, puoi:

1. **Aggiungere Dominio Personale**
   - Comprare dominio: Namecheap, GoDaddy
   - Connettere a GitHub Pages/Netlify (Settings → Domain)

2. **Configurare Email**
   - Creare email: Zoho Mail, ForwardEmail
   - Configurare SMTP per modulo contatti

3. **Aggiungere Database**
   - Firebase/Supabase per prenotazioni
   - Permettere agli utenti di creare eventi davvero

4. **Integrazione Social**
   - Login con Google/GitHub
   - Share su Instagram/TikTok

5. **Analytics**
   - Google Analytics
   - Hotjar (heatmaps)

---

## 💬 DOMANDE FREQUENTI

**D: Quanto costa?**
R: Zero euro! Tutti i piani sono gratuiti.

**D: Il mio sito sarà online 24/7?**
R: Sì, GitHub Pages/Netlify/Vercel sono sempre online.

**D: Posso usare il mio dominio?**
R: Sì, ma devi comprarlo separatamente (5-15€ all'anno).

**D: Quanti visitatori posso avere?**
R: Illimitati! Nessun limite di banda.

**D: Posso aggiornare il sito in tempo reale?**
R: Sì, gli aggiornamenti su GitHub si sincronizzano automaticamente.

---

## 🎉 CONGRATULAZIONI!

Il tuo sito **Neon Nights Event Manager** è online e accessibile dal mondo intero! 🌍

Goditi il tuo progetto! 🚀✨

---

**Supporto**: Se hai domande, visita:
- GitHub: https://github.com
- Netlify Docs: https://docs.netlify.com
- Vercel Docs: https://vercel.com/docs

**Versione**: 1.0 | Data: 2026
