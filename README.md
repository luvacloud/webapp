# Luva - Web App für lokale Geschäfte

Eine moderne Next.js Webanwendung für lokale Geschäfte, um Deals und Gutscheine zu erstellen und zu verwalten.

## Features

- 🏪 **Geschäfte verwalten**: Erstellen, bearbeiten und löschen von Geschäften
- 🎫 **Deals erstellen**: Verschiedene Rabattarten (Prozent, fester Betrag, Preisreduktion)
- 📱 **Responsive Design**: Optimiert für Desktop und Mobile
- 🎨 **Modern UI**: Schöne Benutzeroberfläche mit TailwindCSS
- 🗄️ **Supabase Integration**: Backend-as-a-Service für Datenbank und API

## Tech Stack

- **Frontend**: Next.js 14, TypeScript, TailwindCSS
- **Backend**: Supabase (PostgreSQL, Auth, API)
- **Styling**: TailwindCSS
- **Icons**: Heroicons (SVG)

## Installation

1. **Repository klonen**
   ```bash
   git clone <repository-url>
   cd luva-web-app
   ```

2. **Dependencies installieren**
   ```bash
   npm install
   ```

3. **Supabase Projekt einrichten**
   - Erstellen Sie ein neues Projekt auf [supabase.com](https://supabase.com)
   - Führen Sie das SQL-Schema aus (`supabase-schema.sql`) im SQL Editor aus
   - Kopieren Sie die Projekt-URL und den anon key

4. **Umgebungsvariablen konfigurieren**
   ```bash
   cp .env.example .env.local
   ```
   
   Bearbeiten Sie `.env.local` und fügen Sie Ihre Supabase-Credentials hinzu:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Entwicklungsserver starten**
   ```bash
   npm run dev
   ```

   Die Anwendung ist dann unter [http://localhost:3000](http://localhost:3000) verfügbar.

## Projektstruktur

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes
│   │   ├── stores/        # Geschäfte API
│   │   └── deals/         # Deals API
│   ├── stores/            # Geschäfte Seiten
│   ├── deals/             # Deals Seiten
│   └── page.tsx           # Startseite
├── components/            # React Komponenten
│   ├── StoreCard.tsx      # Geschäft Karte
│   ├── DealCard.tsx       # Deal Karte
│   ├── StoreForm.tsx      # Geschäft Formular
│   └── DealForm.tsx       # Deal Formular
├── lib/
│   └── supabase.ts        # Supabase Client
└── types/
    └── index.ts           # TypeScript Typen
```

## Datenbank Schema

### Stores (Geschäfte)
- `id`: UUID (Primary Key)
- `name`: Geschäftsname
- `description`: Beschreibung
- `address`: Adresse
- `phone`: Telefonnummer
- `email`: E-Mail
- `website`: Website (optional)
- `logo_url`: Logo URL (optional)
- `created_at`, `updated_at`: Zeitstempel

### Deals (Gutscheine)
- `id`: UUID (Primary Key)
- `store_id`: Foreign Key zu Stores
- `title`: Deal Titel
- `description`: Beschreibung
- `discount_percentage`: Rabatt in Prozent (optional)
- `discount_amount`: Rabatt als fester Betrag (optional)
- `original_price`: Ursprünglicher Preis (optional)
- `deal_price`: Deal Preis (optional)
- `valid_from`, `valid_until`: Gültigkeitszeitraum
- `is_active`: Aktiv/Inaktiv Status
- `image_url`: Bild URL (optional)
- `terms_conditions`: AGB (optional)
- `created_at`, `updated_at`: Zeitstempel

## API Endpoints

### Stores
- `GET /api/stores` - Alle Geschäfte abrufen
- `POST /api/stores` - Neues Geschäft erstellen
- `GET /api/stores/[id]` - Geschäft mit Deals abrufen
- `PUT /api/stores/[id]` - Geschäft aktualisieren
- `DELETE /api/stores/[id]` - Geschäft löschen

### Deals
- `GET /api/deals` - Alle Deals abrufen
- `POST /api/deals` - Neuen Deal erstellen
- `GET /api/deals/[id]` - Deal abrufen
- `PUT /api/deals/[id]` - Deal aktualisieren
- `DELETE /api/deals/[id]` - Deal löschen

## Verwendung

1. **Geschäfte hinzufügen**: Navigieren Sie zu "Geschäfte verwalten" und fügen Sie lokale Geschäfte hinzu
2. **Deals erstellen**: Gehen Sie zu "Deals verwalten" und erstellen Sie Rabatte für Ihre Geschäfte
3. **Übersicht**: Die Startseite zeigt alle aktuellen Deals und Geschäfte

## Deployment

### Vercel (Empfohlen)
1. Verbinden Sie Ihr GitHub Repository mit Vercel
2. Fügen Sie die Umgebungsvariablen in Vercel hinzu
3. Deploy automatisch bei jedem Push

### Andere Plattformen
Die App kann auf jeder Plattform deployed werden, die Next.js unterstützt (Netlify, Railway, etc.).

## Lizenz

MIT License

## Support

Bei Fragen oder Problemen erstellen Sie bitte ein Issue im Repository.