-- ============================================================
-- NASES PORTAL — DATABASE SETUP
-- Run this whole file once in Supabase: SQL Editor → New Query → paste → Run
-- ============================================================

-- 1. STUDENTS (registrations from the public site)
create table students (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  matric_number text not null unique,
  level int not null check (level in (100,200,300,400)),
  dob_day int not null check (dob_day between 1 and 31),
  dob_month int not null check (dob_month between 1 and 12),
  email text not null,
  registered_at timestamptz not null default now()
);

-- 2. EXECUTIVES (shown on the public Executives page)
create table executives (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  role text not null,
  contact text,
  sort_order int not null default 0,
  session text not null default '2025/2026'
);

-- 3. EVENTS (the calendar)
create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  event_date date not null,
  session text not null default '2026/2027'
);

-- 4. COURSES (course allocation per level/semester)
create table courses (
  id uuid primary key default gen_random_uuid(),
  course_code text not null,
  course_title text not null,
  units int not null,
  status text not null check (status in ('C','E','R')), -- Core / Elective / Required(GNS)
  level int not null check (level in (100,200,300,400)),
  semester text not null default 'Rain',
  session text not null default '2025/2026'
);

-- 5. LIBRARY MATERIALS (admin-uploaded only)
create table library_materials (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  course_code text not null,
  level int not null check (level in (100,200,300,400)),
  material_type text not null check (material_type in ('Lecture Material','Past Question')),
  file_url text not null,
  uploaded_at timestamptz not null default now()
);

-- 6. REPORTS (suggestions / misconduct reports)
create table reports (
  id uuid primary key default gen_random_uuid(),
  reporter_name text,              -- null = anonymous
  message text not null,
  report_type text not null check (report_type in ('Suggestion','Misconduct')),
  submitted_at timestamptz not null default now()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- This is what actually protects the data. By default, once RLS is
-- enabled, NOBODY can read or write a table until a policy allows it.
-- ============================================================

alter table students enable row level security;
alter table executives enable row level security;
alter table events enable row level security;
alter table courses enable row level security;
alter table library_materials enable row level security;
alter table reports enable row level security;

-- Public website can READ executives, events, courses, library (these are public info)
create policy "public can read executives" on executives for select using (true);
create policy "public can read events" on events for select using (true);
create policy "public can read courses" on courses for select using (true);
create policy "public can read library" on library_materials for select using (true);

-- Public website can INSERT into students (registration) and reports (suggestions)
-- but cannot read them back — only the admin panel can, using a separate
-- elevated connection (see note in admin code).
create policy "anyone can register" on students for insert with check (true);
create policy "anyone can submit a report" on reports for insert with check (true);

-- No public select policy exists for `students` or `reports` — meaning the
-- public site genuinely cannot read this data. Only the admin panel,
-- which authenticates differently (see ADMIN SETUP below), can see it.

-- ============================================================
-- SEED DATA — your real exec list, events, and course allocation
-- ============================================================

insert into executives (full_name, role, sort_order) values
('Hon. Comr. Egbeniyi Mayowa', 'President-Elect', 1),
('Comr. Oyekola Prevail', 'Vice President-Elect', 2),
('Comr. Adesiyan Idera Omolola', 'General Secretary-Elect', 3),
('Comr. Akintan Omotolani', 'Assistant General Secretary-Elect', 4),
('Comr. Oluwabiyi Samuel', 'Academic Director-Elect', 5),
('Comr. Raji Fauyizah', 'Financial Secretary-Elect', 6),
('Comr. Hammed Jamiu Ayodeji', 'Sports Director-Elect', 7),
('Comr. Oladipupo Oluwanifesimi Lois', 'Public Relations Officer (PRO)-Elect', 8),
('Comr. Lawal Ikmot', 'Welfare Director-Elect', 9),
('Comr. Rabiu James Adeniji', 'Social Director-Elect', 10);

insert into events (title, description, event_date) values
('Orientation for Freshers', 'Welcoming new 100L SEN students into the department and association.', '2027-01-10'),
('Software Summit', 'Departmental tech summit featuring talks, workshops and networking.', '2027-02-23'),
('NASES Sport Day', 'Inter-level sporting events and department bonding day.', '2027-04-06');

insert into courses (course_code, course_title, units, status, level) values
('CHM 102','General Chemistry II',3,'C',100),
('CHM 108','Experimental Chemistry II',1,'C',100),
('MTH 102','General Mathematics II',3,'C',100),
('MTH 104','General Mathematics III',3,'C',100),
('PHY 102','General Physics II',3,'C',100),
('PHY 108','Experimental Physics II',1,'C',100),
('SEN 102','Principles of Programming I',3,'C',100),
('GNS 102','Use of English II',2,'R',100),
('GNS 104','Nigerian People and Culture',2,'R',100),
('GNS 204','Logic and Philosophy',2,'R',100),
('CSC 202','Low Level Language',3,'C',200),
('CSC 204','Compiler Construction I',3,'C',200),
('CSC 212','Foundation of Sequential Program (System Programming)',2,'C',200),
('SEN 202 / UNIOSUN-SEN 216','Software Requirements and Design',3,'C',200),
('SEN 204','Logic and Its Application in Computer Science',2,'C',200),
('SEN 206/CSC 206','Principles of Operating System and Workshop Practice',2,'C',200),
('SEN 208/CSC 208','Data Structures and Algorithms',3,'C',200),
('SEN 210','Software Construction',2,'C',200),
('SEN 212','Software Engineering Process',2,'C',200),
('SEN 402','Software Engineering Economics',2,'C',400),
('SEN 404/CSC 404','Human Computer Interaction',2,'C',400),
('SEN 406','Software Engineering Profession Practice',2,'C',400),
('SEN 408','Software Architecture and Design',2,'C',400),
('SEN 410','Software Engineering Project Management',2,'C',400),
('SEN 420/CSC 420','Modelling and Simulation',2,'C',400),
('SEN 499','Research Project',6,'C',400),
('SEN 414/CYB 402','Fault-Tolerant Computing',2,'E',400),
('SEN 416','Game Design and Development',2,'E',400);

insert into library_materials (title, course_code, level, material_type, file_url) values
('Data Structures and Algorithms — Past Question (2024/2025)', 'SEN 208', 200, 'Past Question', 'https://placeholder-replace-with-real-file-link.com'),
('Logic and Its Application in Computer Science — Lecture Note', 'SEN 204', 200, 'Lecture Material', 'https://placeholder-replace-with-real-file-link.com'),
('Principles of Programming I — Lecture Slides', 'SEN 102', 100, 'Lecture Material', 'https://placeholder-replace-with-real-file-link.com');

-- ============================================================
-- DONE. After running this, check the "Table Editor" tab in Supabase
-- to confirm all 6 tables exist and the seed data appears.
-- ============================================================
