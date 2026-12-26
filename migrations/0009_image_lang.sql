ALTER TABLE items ADD COLUMN lang TEXT;
CREATE TABLE item_images (item_id TEXT NOT NULL REFERENCES items(id), lang TEXT NOT NULL, source_url TEXT NOT NULL, content_type TEXT NOT NULL, created_at TEXT NOT NULL, PRIMARY KEY (item_id, lang));
