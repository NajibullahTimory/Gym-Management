ALTER TABLE members ADD COLUMN photo text CHECK (length(photo) <= 32768);
