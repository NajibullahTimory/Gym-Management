CREATE TABLE owner (
 id smallint PRIMARY KEY CHECK(id=1),
 salt text NOT NULL, digest text NOT NULL
);
CREATE TABLE plans (
 id uuid PRIMARY KEY, name text NOT NULL, duration integer NOT NULL CHECK(duration>0),
 price integer NOT NULL CHECK(price>0), status text NOT NULL, description text
);
CREATE TABLE members (
 id uuid PRIMARY KEY, name text NOT NULL, phone text NOT NULL, age smallint CHECK(age BETWEEN 1 AND 120),
 date date NOT NULL, "planId" uuid REFERENCES plans(id), "end" date, status text NOT NULL,
 CHECK ("end" >= date)
);
CREATE TABLE attendance (
 id uuid PRIMARY KEY, "memberId" uuid NOT NULL REFERENCES members(id), date date NOT NULL,
 "checkIn" time, "checkOut" time, status text NOT NULL,
 UNIQUE ("memberId",date), CHECK ("checkOut" IS NULL OR "checkIn" <= "checkOut" AND "checkIn" IS NOT NULL)
);
CREATE TABLE payments (
 id uuid PRIMARY KEY, "memberId" uuid NOT NULL REFERENCES members(id), amount integer NOT NULL CHECK(amount>0),
 date date NOT NULL, method text NOT NULL, description text
);
CREATE TABLE expenses (
 id uuid PRIMARY KEY, title text NOT NULL, amount integer NOT NULL CHECK(amount>0),
 date date NOT NULL, category text, description text
);
CREATE TABLE trainers (
 id uuid PRIMARY KEY, name text NOT NULL, phone text NOT NULL, specialty text,
 salary integer CHECK(salary>=0), "startDate" date NOT NULL, status text NOT NULL
);
CREATE TABLE workouts (
 id uuid PRIMARY KEY, "memberId" uuid NOT NULL REFERENCES members(id), "planName" text NOT NULL,
 goal text, duration integer NOT NULL CHECK(duration>0), days text, exercises text NOT NULL,
 sets text, reps text, rest text, notes text
);
CREATE TABLE settings (
 id text PRIMARY KEY CHECK(id='gym'), "gymName" text NOT NULL, phone text, address text, email text
);
DO $$
DECLARE relation text;
BEGIN
 FOREACH relation IN ARRAY ARRAY['members','payments','attendance','expenses','workouts','plans','settings','trainers']
 LOOP
  EXECUTE format('ALTER TABLE %I ADD COLUMN version integer NOT NULL DEFAULT 1, ADD COLUMN position bigint GENERATED ALWAYS AS IDENTITY',relation);
 END LOOP;
END $$;
CREATE INDEX members_plan ON members("planId");
CREATE INDEX members_end ON members("end");
CREATE INDEX payments_member_date ON payments("memberId",date);
CREATE INDEX workouts_member ON workouts("memberId");
CREATE INDEX expenses_date ON expenses(date);
CREATE INDEX attendance_date ON attendance(date);
