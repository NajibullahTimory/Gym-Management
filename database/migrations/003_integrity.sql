ALTER TABLE members ADD CONSTRAINT member_status CHECK (status IN ('فعال','غیرفعال'));
ALTER TABLE plans ADD CONSTRAINT plan_status CHECK (status IN ('فعال','غیرفعال'));
ALTER TABLE trainers ADD CONSTRAINT trainer_status CHECK (status IN ('فعال','غیرفعال'));
ALTER TABLE attendance ADD CONSTRAINT attendance_status CHECK (status IN ('حاضر','غایب','ناوقت','رخصت'));
ALTER TABLE payments ADD CONSTRAINT payment_method CHECK (method IN ('نقدی','انتقال بانکی','دیگر'));
CREATE INDEX attendance_recent ON attendance(position DESC);
CREATE INDEX payments_recent ON payments(position DESC);
