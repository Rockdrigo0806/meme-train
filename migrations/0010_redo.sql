-- Link a request for a new visual to its original meme.
ALTER TABLE batch_requests ADD COLUMN item_id TEXT;
