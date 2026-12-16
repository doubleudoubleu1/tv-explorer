-- Einmalige Migration: Watchlist pro Nutzer (Tag 22 / Aufgabe 3).
-- Ausführen in der Neon-Konsole (SQL-Editor) oder per Skript; idempotent.
ALTER TABLE watchlist ADD COLUMN IF NOT EXISTS user_id TEXT;

-- Globale UNIQUE-Annahme auf name ablösen: Duplikate sind nur noch
-- pro Nutzer verboten, nicht über Nutzer hinweg.
ALTER TABLE watchlist DROP CONSTRAINT IF EXISTS watchlist_name_key;
ALTER TABLE watchlist DROP CONSTRAINT IF EXISTS watchlist_user_id_name_key;
ALTER TABLE watchlist ADD CONSTRAINT watchlist_user_id_name_key UNIQUE (user_id, name);