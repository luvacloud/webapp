-- Supabase Database Schema für Luva Web App
-- Führen Sie diese SQL-Befehle in Ihrem Supabase SQL Editor aus

-- Tabelle für Geschäfte
CREATE TABLE stores (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  address TEXT NOT NULL,
  phone VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  website VARCHAR(255),
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabelle für Deals/Gutscheine
CREATE TABLE deals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  store_id UUID NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  discount_percentage DECIMAL(5,2),
  discount_amount DECIMAL(10,2),
  original_price DECIMAL(10,2),
  deal_price DECIMAL(10,2),
  valid_from TIMESTAMP WITH TIME ZONE NOT NULL,
  valid_until TIMESTAMP WITH TIME ZONE NOT NULL,
  is_active BOOLEAN DEFAULT true,
  image_url TEXT,
  terms_conditions TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index für bessere Performance
CREATE INDEX idx_deals_store_id ON deals(store_id);
CREATE INDEX idx_deals_valid_until ON deals(valid_until);
CREATE INDEX idx_deals_is_active ON deals(is_active);

-- Trigger für updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_stores_updated_at BEFORE UPDATE ON stores
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_deals_updated_at BEFORE UPDATE ON deals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) aktivieren
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;

-- Policies für öffentlichen Zugriff (für Demo-Zwecke)
-- In einer Produktionsumgebung sollten Sie diese anpassen
CREATE POLICY "Enable read access for all users" ON stores
    FOR SELECT USING (true);

CREATE POLICY "Enable read access for all users" ON deals
    FOR SELECT USING (true);

CREATE POLICY "Enable insert for all users" ON stores
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable insert for all users" ON deals
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update for all users" ON stores
    FOR UPDATE USING (true);

CREATE POLICY "Enable update for all users" ON deals
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete for all users" ON stores
    FOR DELETE USING (true);

CREATE POLICY "Enable delete for all users" ON deals
    FOR DELETE USING (true);

-- Beispiel-Daten einfügen (optional)
INSERT INTO stores (name, description, address, phone, email, website) VALUES
('Bäckerei Müller', 'Frische Backwaren und Kaffee', 'Hauptstraße 15, 12345 Musterstadt', '+49 123 456789', 'info@baeckerei-mueller.de', 'https://www.baeckerei-mueller.de'),
('Café Sonnenschein', 'Gemütliches Café mit hausgemachten Kuchen', 'Marktplatz 3, 12345 Musterstadt', '+49 123 456790', 'kontakt@cafe-sonnenschein.de', 'https://www.cafe-sonnenschein.de'),
('Buchhandlung Leselust', 'Bücher, Zeitschriften und Schreibwaren', 'Bahnhofstraße 22, 12345 Musterstadt', '+49 123 456791', 'info@buchhandlung-leselust.de', NULL);

INSERT INTO deals (store_id, title, description, discount_percentage, valid_from, valid_until, is_active) VALUES
((SELECT id FROM stores WHERE name = 'Bäckerei Müller'), 'Frühstücks-Special', 'Kaffee und Croissant für nur 3,50€', 20, NOW(), NOW() + INTERVAL '30 days', true),
((SELECT id FROM stores WHERE name = 'Café Sonnenschein'), 'Kuchen & Kaffee', 'Jeder Kuchen mit 15% Rabatt', 15, NOW(), NOW() + INTERVAL '14 days', true),
((SELECT id FROM stores WHERE name = 'Buchhandlung Leselust'), 'Bücher-Sale', 'Alle Romane 25% günstiger', 25, NOW(), NOW() + INTERVAL '7 days', true);
