# Ajay Kumar Yadav & Nikhila — Wedding Invitation Website

A bilingual (**English & Telugu**) traditional Telugu wedding invitation (*Shubhalekha*) built with **React**, **Vite**, and **Tailwind CSS**, preserving the details, blessings, and venue QR destination from the official wedding invitation card.

## Wedding Highlights

- **Groom:** Chi. Ajay Kumar Yadav (చి॥ అజయ్ కుమార్ యాదవ్) — Youngest Son of Danaveni Ailavva – Rajaiah Yadav
- **Bride:** Chi.la.sow. Nikhila (చి॥ల॥సౌ॥ నిఖిల) — Youngest Daughter of Sri. Pilli Ravi Yadav – Nagamani
- **Sumuhurtham:** Sunday, 20 December 2026 at **03:45 AM IST** (Ashwini Nakshatra, Thula Lagnam)
- **Hospitality:** Lunch Follows (*విందు : వివాహానంతరం.*)
- **Venue:** Venkateshwara Garden Function Hall, Main Road, Beside IOC Petrol Pump, Keshavapatnam, Dist. Karimnagar
- **Invited by:** Danaveni Ailavva – Rajaiah Yadav (Vill: Peechupally, Mdl: Chigurumamidi, Dist. Karimnagar)

## Features

- **Traditional Opening Invitation:** Ceremonial Shubhalekha overlay with smooth reveal and replay support
- **Bilingual Toggle (English / తెలుగు):** Instant switching with persisted preference and full Telugu typography (`Noto Serif Telugu` & `Noto Sans Telugu`)
- **Live IST Countdown:** Real-time countdown anchored to `2026-12-20T03:45:00+05:30` (Asia/Kolkata)
- **Calendar Integration:** One-click **Add to Google Calendar** and **Download `.ics`** (using `Asia/Kolkata` timezone without fabricated end times)
- **Venue Navigation:** Direct Google Maps link extracted from the invitation QR code (`https://share.google/MAJzg5LP3NIwO4v3a`) plus copy-address support
- **WhatsApp & Link Sharing:** Pre-formatted invitation sharing in the active language and copy-link button
- **SEO & Social Previews:** Open Graph & Twitter Card metadata with a custom preview card (`public/og-card.png`)

## Project Structure

```text
ajay-nikhila-wedding/
├── public/
│   ├── favicon.svg
│   └── og-card.png
├── src/
│   ├── components/
│   │   ├── ornaments/SacredOrnaments.jsx
│   │   ├── CoupleSection.jsx
│   │   ├── FamilySection.jsx
│   │   ├── Footer.jsx
│   │   ├── Header.jsx
│   │   ├── HeroSection.jsx
│   │   ├── OpeningInvitation.jsx
│   │   ├── VenueSection.jsx
│   │   └── WeddingDetailsSection.jsx
│   ├── context/
│   │   ├── LanguageContext.jsx
│   │   └── languageStore.js
│   ├── data/
│   │   └── weddingData.js
│   ├── hooks/
│   │   ├── useCountdown.js
│   │   └── useLanguage.js
│   ├── i18n/
│   │   ├── en.js
│   │   ├── index.js
│   │   └── te.js
│   ├── utils/
│   │   ├── calendar.js
│   │   └── share.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

## Local Development

### Prerequisites

- Node.js 20+
- pnpm (`npm install -g pnpm`)

### Commands

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Run linter
pnpm lint

# Create production build
pnpm build

# Preview production build locally
pnpm preview
```

## GitHub Setup

1. Create a new empty repository on GitHub (for example, `ajay-nikhila-wedding`).
2. Add the remote and push the `main` branch:

```bash
git remote add origin https://github.com/<your-username>/ajay-nikhila-wedding.git
git branch -M main
git push -u origin main
```

## Deploying to Vercel

### Option 1: Vercel Dashboard (Recommended)

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel automatically detects Vite and `vercel.json`:
   - **Framework Preset:** Vite
   - **Install Command:** `pnpm install`
   - **Build Command:** `pnpm build`
   - **Output Directory:** `dist`
4. Click **Deploy**.

### Option 2: Vercel CLI

```bash
pnpm dlx vercel --prod
```
